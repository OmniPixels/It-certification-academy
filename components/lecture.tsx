"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { LectureBlock } from "@/lib/types";
import type { Question } from "@/lib/schema";
import type { SpeechSettings } from "@/lib/progress";
import { useProgress } from "./progress-provider";

const normalize = (text: string) => text.replace(/\bCIA\b/g, "C I A").replace(/\bISC2\b/g, "I S C squared");
type SpeechStatus = "idle" | "playing" | "paused";

function Diagram({ source, description }: { source: string; description: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [svg, setSvg] = useState("");
  useEffect(() => {
    let mounted = true;
    void import("mermaid").then(async ({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, securityLevel: "strict", htmlLabels: false });
      const result = await mermaid.render("diagram" + id, source);
      if (mounted) setSvg(result.svg);
    }).catch(() => {});
    return () => { mounted = false; };
  }, [id, source]);
  return <figure>{svg && <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />}<figcaption>{description}</figcaption></figure>;
}

function Quiz({ questions, href }: { questions: Question[]; href: string }) {
  const { save } = useProgress();
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [checked, setChecked] = useState<string[]>([]);
  const correct = (q: Question, picks: string[] = []) => picks.length === q.correctIds.length && picks.every(id => q.correctIds.includes(id));
  if (!questions.length) return null;
  return <section className="assessment">
    <h2>Knowledge check</h2>
    {questions.map(q => <fieldset key={q.id}>
      <legend>{q.prompt}</legend>
      {q.choices.map(choice => <label key={choice.id}>
        <input type={q.type === "multiple" ? "checkbox" : "radio"} name={q.id} checked={answers[q.id]?.includes(choice.id) ?? false}
          disabled={checked.includes(q.id)} onChange={event => {
            const picked = event.target.checked;
            setAnswers(old => ({ ...old, [q.id]: q.type === "multiple"
              ? picked ? [...(old[q.id] ?? []), choice.id] : old[q.id].filter(id => id !== choice.id)
              : [choice.id] }));
          }} /> {choice.text}
      </label>)}
      {checked.includes(q.id) ? <div className="feedback" role="status">
        <strong>{correct(q, answers[q.id]) ? "Correct" : "Review the explanation"}</strong>
        <ul>{q.choices.map(choice => <li key={choice.id}>{q.correctIds.includes(choice.id) && <strong>Correct choice. </strong>}{choice.rationale}</li>)}</ul>
      </div> : <button className="button" disabled={!answers[q.id]?.length} onClick={() => {
        const next = [...checked, q.id];
        setChecked(next);
        if (next.length === questions.length) {
          const score = questions.filter(item => correct(item, answers[item.id])).length;
          save(old => ({ ...old, quiz: { ...old.quiz, [href]: { score, total: questions.length, at: new Date().toISOString() } } }));
        }
      }}>Check answer</button>}
    </fieldset>)}
    {checked.length === questions.length && <p role="status">{questions.filter(q => correct(q, answers[q.id])).length} of {questions.length} correct. <button className="text-action" onClick={() => { setAnswers({}); setChecked([]); }}>Try again</button></p>}
  </section>;
}

export function Lecture({ blocks, href }: { blocks: LectureBlock[]; href: string }) {
  const { progress, ready, save } = useProgress();
  const segments = blocks.flatMap(block => block.segments.filter(part => part.speech.trim()));
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [supported, setSupported] = useState(false);
  const [status, setStatus] = useState<SpeechStatus>("idle");
  const [index, setIndex] = useState<number>();
  const [message, setMessage] = useState("");
  const epoch = useRef(0);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  const settings = useRef(progress.speech);
  useEffect(() => { settings.current = progress.speech; }, [progress.speech]);
  const savedIndex = segments.findIndex(part => part.id === progress.positions[href]);
  const current = index ?? Math.max(0, savedIndex);
  const currentId = segments[current]?.id;
  const complete = blocks.every(block => progress.completed[block.id] === block.version);
  const firstNew = blocks.findIndex(block => progress.completed[block.id] !== block.version);
  const newSegment = firstNew > 0 ? segments.findIndex(part => part.id === blocks[firstNew].segments.find(item => item.speech.trim())?.id) : -1;
  const visited = useRef(false);
  useEffect(() => {
    if (!ready || visited.current) return;
    visited.current = true;
    save(state => ({ ...state, last: { href, segment: state.positions[href] ?? "" } }));
  }, [href, ready, save]);

  const cancel = useCallback(() => {
    epoch.current += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    utterance.current = null;
  }, []);

  useEffect(() => {
    const api = window.speechSynthesis;
    if (!api || !window.SpeechSynthesisUtterance) return;
    function discover() { setVoices(api.getVoices()); }
    const timer = window.setTimeout(() => { setSupported(true); discover(); }, 0);
    api.addEventListener("voiceschanged", discover);
    return () => {
      window.clearTimeout(timer);
      api.removeEventListener("voiceschanged", discover);
      cancel();
    };
  }, [cancel]);

  function remember(segment: string) {
    save(state => ({ ...state, last: { href, segment }, positions: { ...state.positions, [href]: segment } }));
  }

  function speak(from: number) {
    if (!supported) return;
    cancel();
    setMessage("");
    const run = epoch.current;
    const api = window.speechSynthesis;
    function advance(next: number) {
      if (epoch.current !== run) return;
      if (next >= segments.length) {
        utterance.current = null;
        setStatus("idle");
        setMessage("End of lecture.");
        return;
      }
      const part = segments[next];
      const line = new SpeechSynthesisUtterance(normalize(part.speech));
      const options = settings.current;
      const available = api.getVoices();
      line.lang = "en";
      line.voice = available.find(voice => voice.voiceURI === options.voice)
        ?? available.find(voice => voice.localService && /^en\b/i.test(voice.lang)) ?? null;
      line.rate = options.rate;
      line.onstart = () => {
        if (epoch.current !== run) return;
        setIndex(next);
        remember(part.id);
      };
      line.onend = () => advance(next + 1);
      line.onerror = () => {
        if (epoch.current !== run) return;
        utterance.current = null;
        setStatus("idle");
        setMessage("Narration stopped. Select an available voice and try again.");
      };
      utterance.current = line;
      setStatus("playing");
      api.speak(line);
    }
    advance(from);
  }

  function select(next: number) {
    setIndex(next);
    if (status === "playing") speak(next);
    else {
      cancel();
      setStatus("idle");
      remember(segments[next].id);
    }
  }

  function changeSettings(update: Partial<SpeechSettings>) {
    settings.current = { ...settings.current, ...update };
    save(old => ({ ...old, speech: { ...old.speech, ...update } }));
  }

  const follow = progress.speech.follow;
  useEffect(() => {
    if (status === "playing" && follow && currentId) {
      document.getElementById(currentId)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "center",
      });
    }
  }, [currentId, follow, status]);

  return <>
    <div className="player" aria-label="Lecture narration">
      <div className="player-row">
        <button className="button primary" disabled={!supported || !ready} onClick={() => {
          const api = window.speechSynthesis;
          if (status === "playing") { api.pause(); setStatus("paused"); }
          else if (status === "paused") { api.resume(); setStatus("playing"); }
          else speak(current);
        }}>{status === "playing" ? "Pause" : status === "paused" ? "Resume" : "▶ Listen"}</button>
        <button className="button" aria-label="Previous paragraph" disabled={!ready || current === 0} onClick={() => select(current - 1)}>←</button>
        <button className="button" aria-label="Next paragraph" disabled={!ready || current >= segments.length - 1} onClick={() => select(current + 1)}>→</button>
        <button className="button" disabled={status === "idle"} onClick={() => { cancel(); setStatus("idle"); }}>Stop</button>
        <span className="muted">{current + 1} / {segments.length} blocks</span>
      </div>
      <details><summary>Playback settings</summary>
        <div className="player-options">
          <label>Voice <select value={voices.some(v => v.voiceURI === progress.speech.voice) ? progress.speech.voice : ""} onChange={e => changeSettings({ voice: e.target.value })}>
            <option value="">Automatic</option>{voices.map(v => <option value={v.voiceURI} key={v.voiceURI}>{v.name} ({v.lang})</option>)}
          </select></label>
          <label>Speed <select value={progress.speech.rate} onChange={e => changeSettings({ rate: Number(e.target.value) })}>
            {[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(rate => <option key={rate} value={rate}>{rate}×</option>)}
          </select></label>
          <label><input type="checkbox" checked={progress.speech.follow} onChange={e => changeSettings({ follow: e.target.checked })} /> Auto-scroll</label>
          <label><input type="checkbox" checked={progress.speech.highlight} onChange={e => changeSettings({ highlight: e.target.checked })} /> Highlight</label>
        </div>
      </details>
      {message && <p role="status">{message}</p>}
      {!supported && ready && <p className="muted">Narration requires a browser with speech synthesis and an available voice.</p>}
    </div>
    <div className="lesson-actions">
      <button className="button" aria-pressed={Boolean(progress.bookmarks[href])} disabled={!ready} onClick={() => save(old => ({
        ...old, bookmarks: { ...old.bookmarks, [href]: !old.bookmarks[href] },
      }))}>{progress.bookmarks[href] ? "Bookmarked" : "Bookmark"}</button>
      <button className="button" aria-pressed={complete} disabled={!ready} onClick={() => save(old => {
          const completed = { ...old.completed };
        for (const block of blocks) {
          if (complete) delete completed[block.id];
          else completed[block.id] = block.version;
        }
        return { ...old, completed, last: { href, segment: currentId } };
      })}>{complete ? "✓ Complete" : "Mark complete"}</button>
      {newSegment >= 0 && <button className="button" onClick={() => {
        select(newSegment);
        const target = document.getElementById(segments[newSegment].id);
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: "center" });
      }}>Skip to new material</button>}
    </div>
    <article className="lecture-copy">
      {blocks.flatMap(block => block.segments.map(part => {
        const active = status !== "idle" && part.id === currentId;
        return <div key={part.id} id={part.id} tabIndex={-1} className={active && progress.speech.highlight ? "lecture-block active" : "lecture-block"} data-speaking={active || undefined}>
          {part.mermaid ? <Diagram source={part.mermaid} description={part.speech} /> : <div dangerouslySetInnerHTML={{ __html: part.html }} />}
          {supported && part.speech.trim() && <button type="button" className="paragraph-play" aria-label={`Play from block ${segments.indexOf(part) + 1}`}
            onClick={() => speak(segments.indexOf(part))}>▶</button>}
        </div>;
      }))}
    </article>
    <Quiz questions={blocks.flatMap(block => block.questions)} href={href} />
    {blocks.some(block => block.flashcards.length > 0) && <section className="assessment">
      <h2>Flashcards</h2>
      {blocks.flatMap(block => block.flashcards.map(card => <details key={`${block.id}.${card.id}`}><summary>{card.prompt}</summary><p>{card.answer}</p></details>))}
    </section>}
  </>;
}
