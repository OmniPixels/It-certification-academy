import { z } from "zod";

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.iso.date();
const source = z.object({ url: z.url({ protocol: /^https$/ }), accessed: date });
const range = z.tuple([z.number().min(0).max(100), z.number().min(0).max(100)]);
export const objective = z.object({ id: z.string().min(1), description: z.string().min(1) });
const topic = z.object({
  id: slug, title: z.string().min(1), objectiveIds: z.array(z.string()).min(1),
  blocks: z.array(z.string().regex(/^(shared|[a-z0-9-]+)\.[a-z0-9-]+$/)).min(1),
});
export const syllabus = z.object({
  id: slug, title: z.string().min(1), shortTitle: z.string().min(1), examCode: z.string().min(1),
  description: z.string().min(1), outline: z.object({
    url: source.shape.url, effectiveDate: date.nullable(), retrievedAt: date,
    verified: z.boolean(), note: z.string().optional(),
  }),
  domains: z.array(z.object({
    id: slug, title: z.string().min(1), weight: z.union([range, z.number().min(0).max(100)]).nullable(),
    objectives: z.array(objective), topics: z.array(topic),
  })),
});
export const metadata = z.object({
  title: z.string().min(1), conceptId: slug, prerequisites: z.array(slug),
  objectives: z.array(z.string().min(1)).min(1), minutes: z.number().int().positive(),
  version: z.number().int().positive(), status: z.enum(["drafted", "reviewed"]),
  sources: z.array(source).min(1),
});
export const questions = z.array(z.object({
  id: slug, objectiveIds: z.array(z.string()).min(1),
  type: z.enum(["single", "multiple", "boolean"]), prompt: z.string().min(1),
  choices: z.array(z.object({ id: slug, text: z.string().min(1), rationale: z.string().min(1) })).min(2),
  correctIds: z.array(slug).min(1), difficulty: z.enum(["foundational", "applied"]),
  sources: z.array(source).min(1),
}));
export const flashcards = z.array(z.object({ id: slug, conceptId: slug, prompt: z.string().min(1), answer: z.string().min(1) }));
export const catalog = z.object({ courses: z.array(slug).min(1) });
export const pronunciations = z.record(z.string().regex(/^[A-Za-z0-9+]+$/), z.string().min(1));
export type Course = z.infer<typeof syllabus>;
export type Topic = z.infer<typeof topic>;
export type Metadata = z.infer<typeof metadata>;
export type Question = z.infer<typeof questions>[number];
export type Flashcard = z.infer<typeof flashcards>[number];
