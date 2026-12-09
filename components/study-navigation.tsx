"use client";

import Link from "next/link";
import type { TopicRef } from "@/lib/types";
import { useProgress } from "./progress-provider";

export function ContinueLearning({ topics }: { topics: TopicRef[] }) {
  const { progress } = useProgress();
  const topic = topics.find(item => item.href === progress.last?.href) ?? topics[0];
  return topic && <Link className="button primary" href={topic.href}>Continue learning <span aria-hidden="true">→</span></Link>;
}

export function CourseProgress({ topics }: { topics: TopicRef[] }) {
  const { progress } = useProgress();
  if (!topics.length) return <p className="muted">Lectures pending</p>;
  const blocks = new Map(topics.flatMap(topic => topic.blocks.map(block => [block.id, block.version] as const)));
  const completed = [...blocks].filter(([id, version]) => progress.completed[id] === version).length;
  return <div className="course-progress">
    <progress value={completed} max={blocks.size} aria-label="Published lecture progress" />
    <span>{completed} of {blocks.size} published blocks complete</span>
  </div>;
}

export function TopicLink({ topic }: { topic: TopicRef }) {
  const { progress } = useProgress();
  const complete = topic.blocks.every(block => progress.completed[block.id] === block.version);
  const review = topic.blocks.some(block => progress.completed[block.id] !== undefined && progress.completed[block.id] !== block.version);
  return <Link className="topic-link" href={topic.href}>
    <span>{topic.title}</span><small>{complete ? "Complete" : review ? "Updated · review" : "Open lesson"} →</small>
  </Link>;
}

export function ReviewList({ topics }: { topics: TopicRef[] }) {
  const { progress, ready } = useProgress();
  if (!ready) return <p>Loading saved topics…</p>;
  const bookmarks = topics.filter(topic => progress.bookmarks[topic.href]);
  const retry = topics
    .map(topic => ({ topic, last: progress.attempts?.[topic.href]?.at(-1) }))
    .filter((item): item is { topic: TopicRef; last: NonNullable<typeof item.last> } => Boolean(item.last && item.last.score < item.last.total))
    .sort((a, b) => a.last.score / a.last.total - b.last.score / b.last.total);
  return <>
    <h2>Retry missed questions</h2>
    {retry.length ? retry.map(({ topic, last }) => <div key={topic.href} className="review-item">
      <TopicLink topic={topic} />
      <p className="muted">Last check {last.score} of {last.total} on {new Date(last.at).toLocaleDateString()}</p>
    </div>) : <p>No missed knowledge-check questions. Finish a lesson quiz to see results here.</p>}
    <h2>Bookmarks</h2>
    {bookmarks.length ? bookmarks.map(topic => <TopicLink key={topic.href} topic={topic} />) : <p>No bookmarked lessons yet.</p>}
  </>;
}
