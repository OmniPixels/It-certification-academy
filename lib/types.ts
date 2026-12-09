import type { Flashcard, Metadata, Question } from "./schema";
export type BlockRef = { id: string; version: number };
export type LectureSegment = { id: string; html: string; text: string; speech: string; mermaid?: string };
export type LectureBlock = BlockRef & {
  metadata: Metadata;
  segments: LectureSegment[];
  questions: Question[];
  flashcards: Flashcard[];
  kind: "lecture" | "extension";
  source: string;
};
export type TopicRef = { href: string; title: string; course: string; blocks: BlockRef[] };
