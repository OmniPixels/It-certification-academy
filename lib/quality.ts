import type { Question } from "./schema";
import type { LectureBlock } from "./types";

/**
 * Editorial checks that keep thin or template-generated lessons from being published.
 * They run in `npm run validate`, not during page rendering, so a failing lesson is
 * reported with every other problem instead of stopping the build at the first one.
 */
export const limits = {
  lectureWords: 900,
  extensionWords: 250,
  topicQuestions: 5,
  topicFlashcards: 4,
  wordsPerMinute: 200,
  longestCorrectShare: 0.5,
};

const requiredHeadings = ["learning objectives", "key takeaways", "references"];
const templatePhrases = [
  /Explain the principles behind/i,
  /This does not (?:meet the requirement|address the evidence) in the scenario/i,
  /\bPending official mapping\b/i,
  /\bTODO\b|\bTBD\b|lorem ipsum/i,
];

export const wordCount = (text: string) => text.split(/\s+/).filter(word => /[A-Za-z0-9]/.test(word)).length;

const headings = (source: string) => [...source.matchAll(/^#{1,6}\s+(.+)$/gm)].map(match => match[1].trim().toLowerCase());
const hasGraphic = (block: LectureBlock) => block.segments.some(part => part.mermaid || /<img\b/.test(part.html));

/** True when the correct choice is the single longest option, a pattern test-takers learn to exploit. */
export function correctIsLongest(question: Question) {
  if (question.type !== "single") return false;
  const lengths = question.choices.map(choice => choice.text.length);
  const correct = lengths[question.choices.findIndex(choice => choice.id === question.correctIds[0])];
  return lengths.filter(length => length >= correct).length === 1;
}

export function blockIssues(block: LectureBlock): string[] {
  const issues: string[] = [];
  const words = wordCount(block.source);
  const minimum = block.kind === "lecture" ? limits.lectureWords : limits.extensionWords;
  if (words < minimum) issues.push(`${block.id}: ${words} words, needs at least ${minimum}`);
  if (block.kind === "lecture") {
    const found = headings(block.source);
    for (const heading of requiredHeadings) {
      if (!found.some(text => text.startsWith(heading))) issues.push(`${block.id}: missing "${heading}" section`);
    }
  }
  for (const phrase of templatePhrases) if (phrase.test(block.source)) issues.push(`${block.id}: template text ${phrase}`);
  for (const question of block.questions) {
    for (const choice of question.choices) {
      for (const phrase of templatePhrases) if (phrase.test(choice.rationale)) issues.push(`${question.id}: template rationale`);
    }
  }
  const estimate = Math.ceil(words / limits.wordsPerMinute);
  if (block.metadata.minutes < estimate) issues.push(`${block.id}: minutes is ${block.metadata.minutes}, reading time is about ${estimate}`);
  return issues;
}

export function topicIssues(id: string, blocks: LectureBlock[]): string[] {
  const issues: string[] = [];
  const questions = blocks.flatMap(block => block.questions);
  const cards = blocks.flatMap(block => block.flashcards);
  if (!blocks.some(hasGraphic)) issues.push(`${id}: no diagram or graphic`);
  if (questions.length < limits.topicQuestions) issues.push(`${id}: ${questions.length} questions, needs at least ${limits.topicQuestions}`);
  if (cards.length < limits.topicFlashcards) issues.push(`${id}: ${cards.length} flashcards, needs at least ${limits.topicFlashcards}`);
  const single = questions.filter(question => question.type === "single");
  const tells = single.filter(correctIsLongest).length;
  if (single.length >= 3 && tells / single.length > limits.longestCorrectShare) {
    issues.push(`${id}: correct answer is the longest choice in ${tells} of ${single.length} single-answer questions`);
  }
  return issues;
}
