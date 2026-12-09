import { existsSync, readFileSync } from "node:fs";
import { resolve, sep } from "node:path";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import { toString } from "mdast-util-to-string";
import { visit } from "unist-util-visit";
import type { Root } from "mdast";
import { catalog as catalogSchema, flashcards, metadata, pronunciations as pronunciationSchema, questions, syllabus } from "./schema";
import type { Course, Topic } from "./schema";
import type { LectureBlock, LectureSegment, TopicRef } from "./types";

const root = resolve(process.cwd(), "content");
const publicRoot = resolve(process.cwd(), "public");
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const read = (path: string) => readFileSync(resolve(root, path), "utf8");
const json = (path: string): unknown => JSON.parse(read(path));
const catalog = catalogSchema.parse(json("catalog.json"));
export const courses = catalog.courses.map(id => syllabus.parse(json(`courses/${id}/syllabus.json`)));
const pronunciations = Object.entries(pronunciationSchema.parse(json("shared/pronunciations.json")))
  .sort(([a], [b]) => b.length - a.length)
  .map(([term, spoken]) => [new RegExp(`(?<![\\w-])${term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`, "g"), spoken] as const);

/** Rewrites acronyms for speech only; the visible lecture text is unchanged. */
export function toSpeech(text: string) {
  return pronunciations.reduce((spoken, [pattern, replacement]) => spoken.replace(pattern, replacement), text);
}
export const getCourse = (id: string) => courses.find(course => course.id === id);
const markdown = unified().use(remarkParse).use(remarkGfm);
const html = unified().use(remarkRehype).use(rehypeStringify);

export function assertUnique(ids: string[], context: string) {
  if (new Set(ids).size !== ids.length) throw new Error(`Duplicate identifier in ${context}`);
}

function checkUrl(url: string, image: boolean) {
  if (/^https:\/\//i.test(url) && !image) {
    new URL(url);
    return url;
  }
  if (url.startsWith("/graphics/")) {
    const file = resolve(publicRoot, url.slice(1));
    if (!file.startsWith(resolve(publicRoot, "graphics") + sep) || !/\.(svg|png|webp)$/i.test(file)) {
      throw new Error(`Invalid graphic path: ${url}`);
    }
    const graphic = readFileSync(file);
    if (file.endsWith(".svg") && /<!|<(?:script|style|foreignObject|image|use|a)\b|\b(?:href|style|on\w+)\s*=/i.test(graphic.toString())) {
      throw new Error(`Unsupported SVG markup in ${url}`);
    }
    return basePath + url;
  }
  throw new Error(`Unsupported Markdown URL: ${url}`);
}

export function compileLecture(text: string, id: string): LectureSegment[] {
  const tree = markdown.parse(text);
  visit(tree, "image", node => {
    if (!node.alt?.trim()) throw new Error(`Image without alternative text in ${id}`);
    node.url = checkUrl(node.url, true);
  });
  visit(tree, "link", node => { node.url = checkUrl(node.url, false); });
  visit(tree, "definition", node => { throw new Error(`Use inline URLs in ${id}: ${node.identifier}`); });
  visit(tree, "html", () => { throw new Error(`Raw HTML in ${id}`); });

  return tree.children.flatMap((node, index) => {
    if (node.type === "thematicBreak") return [];
    const segmentId = `${id}-${index + 1}`;
    if (node.type === "code" && node.lang === "mermaid") {
      const description = node.value.match(/^\s*accDescr:\s*(.+)$/m)?.[1];
      if (!description) throw new Error(`Mermaid diagram needs accDescr in ${id}`);
      return [{ id: segmentId, html: "", text: description, speech: toSpeech(description), mermaid: node.value }];
    }
    if (node.type === "heading" && node.depth < 6) node.depth += 1;
    const fragment: Root = { type: "root", children: [node] };
    const text = node.type === "table"
      ? node.children.map(row => row.children.map(cell => toString(cell)).join(". ")).join(". ")
      : node.type === "list"
        ? node.children.map(item => toString(item)).join(". ")
        : node.type === "paragraph"
          ? node.children.map(child => toString(child)).join("")
          : toString(node);
    if (node.type === "paragraph" && node.children.length === 1 && node.children[0].type === "image") {
      // Diagrams shrink to phone width; give readers a way to open them full size and zoom.
      const { url } = node.children[0];
      node.children.push({ type: "break" }, { type: "link", url, children: [{ type: "text", value: "Open diagram full size" }] });
    }
    return [{ id: segmentId, html: html.stringify(html.runSync(fragment)), text, speech: toSpeech(text) }];
  });
}

const blocks = new Map<string, LectureBlock>();
export function getBlock(id: string): LectureBlock {
  const cached = blocks.get(id);
  if (cached) return cached;
  const [owner, concept] = id.split(".");
  const dir = owner === "shared" ? `shared/${concept}` : `courses/${owner}/topics/${concept}`;
  const info = metadata.parse(json(`${dir}/metadata.json`));
  const quiz = questions.parse(json(`${dir}/quiz.json`));
  const cards = flashcards.parse(json(`${dir}/flashcards.json`));
  assertUnique(quiz.map(q => q.id), id);
  assertUnique(cards.map(card => card.id), id);
  if (info.conceptId !== concept) throw new Error(`Invalid concept identifier for ${id}`);
  for (const card of cards) if (card.conceptId !== info.conceptId) throw new Error(`Invalid flashcard concept for ${card.id}`);
  for (const q of quiz) {
    assertUnique(q.choices.map(choice => choice.id), q.id);
    assertUnique(q.correctIds, q.id);
    if (!q.correctIds.every(key => q.choices.some(choice => choice.id === key)) ||
      (q.type !== "multiple" && q.correctIds.length !== 1) ||
      (q.type === "boolean" && (q.choices.length !== 2 || !q.choices.some(c => c.id === "true") || !q.choices.some(c => c.id === "false")))) {
      throw new Error(`Invalid answer key for ${q.id}`);
    }
  }
  const extension = `${dir}/extension.md`;
  const hasExtension = owner !== "shared" && existsSync(resolve(root, extension));
  const source = read(hasExtension ? extension : `${dir}/lecture.md`);
  const segments = compileLecture(source, `${id}-v${info.version}`);
  if (!segments.length) throw new Error(`Empty lecture ${id}`);
  const block: LectureBlock = {
    id, version: info.version, metadata: info, segments, questions: quiz, flashcards: cards,
    kind: hasExtension ? "extension" : "lecture", source,
  };
  blocks.set(id, block);
  return block;
}

export function courseTopics(course: Course): (TopicRef & { domain: string; topic: Topic })[] {
  return course.domains.flatMap(domain => domain.topics.map(topic => ({
    href: `/courses/${course.id}/${domain.id}/${topic.id}/`, title: topic.title,
    course: course.id, domain: domain.id, topic,
    blocks: topic.blocks.map(id => ({ id, version: getBlock(id).version })),
  })));
}

export function validateCatalog() {
  assertUnique(courses.map(course => course.id), "catalog");
  for (const course of courses) {
    assertUnique(course.domains.map(d => d.id), course.id);
    const allObjectives = course.domains.flatMap(d => d.objectives.map(o => o.id));
    assertUnique(allObjectives, course.id);
    for (const domain of course.domains) {
      assertUnique(domain.topics.map(t => t.id), domain.id);
      for (const topic of domain.topics) {
        if (!course.outline.verified) throw new Error(`Unverified course has published topic: ${topic.id}`);
        assertUnique(topic.blocks, topic.id);
        assertUnique(topic.objectiveIds, topic.id);
        if (topic.objectiveIds.some(id => !domain.objectives.some(o => o.id === id))) {
          throw new Error(`Invalid objective for ${topic.id}`);
        }
        for (const id of topic.blocks) {
          if (!id.startsWith("shared.") && !id.startsWith(course.id + ".")) throw new Error(`Invalid course block: ${id}`);
          const block = getBlock(id);
          const objectiveIds = [...block.metadata.objectives, ...block.questions.flatMap(q => q.objectiveIds)];
          if (objectiveIds.some(key => !courses.some(c => c.domains.some(d => d.objectives.some(o => o.id === key))))) {
            throw new Error(`Unknown objective in ${id}`);
          }
        }
        const topicBlocks = topic.blocks.map(getBlock);
        const practice = topicBlocks.flatMap(block => block.questions);
        if (!practice.length || !topicBlocks.some(block => block.flashcards.length)) {
          throw new Error(`Missing practice materials for ${topic.id}`);
        }
        const taught = new Set(topicBlocks.flatMap(block => block.metadata.objectives));
        for (const id of topic.objectiveIds) {
          if (!taught.has(id)) throw new Error(`Objective ${id} has no lecture material in ${topic.id}`);
        }
        assertUnique(practice.map(q => q.id), topic.id);
      }
    }
  }
}
