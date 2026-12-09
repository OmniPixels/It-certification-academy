# Development checklist

## Initial vertical slice

- [x] Read PROJECT.md and inspect the GitHub checkout.
- [x] Verify current ISC2 and Microsoft objectives before writing their lessons.
- [x] Verify the detailed Cisco exam blueprint before mapping objectives or authoring Cisco lectures.
- [x] Create a static App Router catalog, expandable syllabi, and a reusable topic route.
- [x] Add typed Markdown and JSON contracts, content validation, SVG and Mermaid.
- [x] Write the ISC2 CIA triad lecture and a shared authentication lecture with an ISC2 extension.
- [x] Add voice, playback, paragraph navigation, settings, highlighting and resume.
- [x] Add IndexedDB reading progress, bookmarks, settings and topic quiz history.
- [x] Add original lesson quizzes with explanations and flashcards.
- [x] Pass content validation, ESLint, TypeScript, static export and eight Playwright checks. All 49 lesson routes return their expected headings and practice sections.
- [x] Add draft lecture coverage for every numbered ISC2 CC objective.
- [x] Add draft lecture coverage for every AZ-900 and SC-900 study-guide objective.
- [x] Author one original Cisco CCST lecture, knowledge check, and flashcard for each of the 23 numbered objectives.
- [x] Rewrite every course-owned lesson as a full lecture (at least 900 words) with an original SVG teaching graphic, at least five tagged questions and at least four flashcards.
- [x] Enforce lesson depth and practice quality in `npm run validate`.
- [ ] Independent subject-matter review of the drafted lessons. Every rewritten lesson is versioned with status `drafted`.
- [ ] Add domain assessments, mock exams, missed-objective review and progress transfer.
- [ ] Add installability, explicit offline course downloads and offline tests.
- [ ] Verify real voices and playback on Windows Chrome/Edge, Android Chrome and iOS Safari.
- [ ] Complete the full content and accessibility audit before release.

## Decisions

- Markdown is parsed during the static build. The parser allows GFM and rejects raw HTML. SVG artwork is limited to passive local assets. Mermaid renders on demand in strict mode, with a visible and spoken description available on its own. This avoids requiring a headless browser on every production build.
- Syllabi reference block identifiers in display order. Shared blocks use `shared.<concept>`. Course-owned blocks use `<course>.<concept>`. A course-owned block may use `lecture.md` or `extension.md`.
- Completion is stored by block ID and version. Quiz attempts are keyed by course topic route, so completing shared reading carries between courses and practice scores stay course-specific. In this slice the latest completed attempt is retained.
- Narration uses a browser utterance per document block. The position counter measures blocks. Auto-scroll is off by default so manual reading remains easy.
- Next.js uses Webpack for local development and production builds because the Cloud sandbox blocks the process-to-process port used by Turbopack. The expanded static export is 12 MB.
- The browser test uses controlled speech events for deterministic interaction checks. The actual voice, audio quality, system availability and background behavior vary by device.

## Course coverage

Each syllabus records its official source and retrieval date. “Reviewed” below refers to the published lesson material. Further review is part of the release audit.

| Exam | Official outline version | Current published coverage | Remaining |
| --- | --- | --- | --- |
| ISC2 CC | Effective 2026-09-01 | 21 lessons cover all 19 numbered objectives. Objective 1.1 uses the original reviewed lessons. The other 19 lessons are full drafted lectures, each with a graphic and practice. | Independent content review. |
| AZ-900 | Skills measured 2026-07-20 | 12 full drafted lectures map to all 57 skill bullets. Each has a graphic, six objective-tagged questions and five flashcards. | Independent content review. |
| SC-900 | Skills measured 2026-10-21 | 16 lessons map to all 58 skill bullets. The shared authentication lesson is reviewed. The 15 course-owned lessons are full drafted lectures, each with a graphic, six objective-tagged questions and five flashcards. | Independent content review. |
| Cisco CCST Cybersecurity (100-160) | Cisco Learning Network outline retrieved December 8, 2026 | 23 full drafted lectures map to all numbered objectives across five domains. Each has a graphic, a worked scenario, six questions and five flashcards. | Independent content review. |

The versioned syllabi retain exam dates, official source URLs, published weights where available, and objective mappings. Microsoft Learn does not assign IDs to individual skill bullets. The Academy assigns stable local IDs for those bullets. Run `npm run validate` to check content contracts and see the objective reference counts.

## Authoring rules

`npm run validate` fails a lesson that breaks these rules (see `lib/quality.ts`):

- The lecture has at least 900 words and the headings **Learning objectives**, **Key takeaways** and **References**.
- Each topic has a graphic: a local image under `public/graphics/` or a Mermaid diagram with `accDescr`.
- Each topic has at least five questions and four flashcards.
- The correct choice is the longest choice in no more than half of a topic's single-answer questions, so length is not a giveaway.

Lesson graphics are original SVGs at `public/graphics/<course>/<topic>.svg` (viewBox 720×400, library palette). The sanitizer rejects scripts, styles, `foreignObject`, `image`, `use`, links and any `href`, `style` or event attribute. Always provide full alternative text: it is both the accessible name and the narrated description. Lesson pages show an **Open diagram full size** link under each image so phone readers can zoom.

When you change a lesson, bump `version` in its `metadata.json`. Stored completion is keyed by block version.

## Build and hosting

Use Node.js 24 and run `npm ci`, then `npm run validate` and `npm run build`. The static site is written to `out/`. Run `node scripts/serve-export.mjs` for a local preview on port 3000 or `npm test` to run the browser suite against the static output.

Testing tips: if port 4173 is busy, set `ACADEMY_TEST_PORT`. To use an installed Chrome instead of downloading Playwright's browser, set `ACADEMY_CHROMIUM` to its path, for example `C:/Program Files/Google/Chrome/Application/chrome.exe`.

Windows checkouts: some content paths are long, so run `git config core.longpaths true` before cloning or checking out.

Vercel uses the root `vercel.json` to run the build and serve the exported files, including direct lesson URLs ending in a slash.
