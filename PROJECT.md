# Personal IT Certification Academy
## Codex implementation brief

### 1. Mission
Build a free, reusable, mobile-friendly self-study website that replaces the need to purchase preparation courses with comprehensive original lectures, educational graphics, live narration and practice. The learner should open the site, press Continue Learning and study without planning or searching for resources. This is independent preparation, not official vendor training or a guarantee of passing. Exam fees are separate.

### 2. Initial course catalog
| Course | Official reference | Scope |
|---|---|---|
| ISC2 Certified in Cybersecurity (CC) | https://www.isc2.org/certifications/cc/cc-certification-exam-outline | Security principles, governance, access, networking/cloud and operations |
| Microsoft AZ-900 | https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900 | Cloud concepts, Azure architecture/services, management/governance |
| Microsoft SC-900 | https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900 | Security, compliance, identity, Entra and Microsoft security/compliance solutions |
| Cisco CCST Cybersecurity (100-160) | https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics | Security principles, network and endpoint security, vulnerability/risk and incident handling |

Cisco CCST Cybersecurity is the selected Cisco counterpart, not an identical exam. Before authoring, retrieve current official outlines, record effective dates, retrieval dates, exam codes and objective weights where published. Do not rely on the illustrative scopes above as authoritative. If access fails, flag the course as unverified and request the official outline. Preserve versioned objective mappings; never invent missing weights.

Initial planning targets: CC 40 topics, AZ-900 45, SC-900 40, CCST 50; 500 original practice questions per course eventually. These are estimates, not quotas or proof of coverage. Split or merge topics according to actual objectives and learning needs.

### 3. Architecture and constraints
- Next.js App Router, TypeScript, Tailwind CSS; optional shadcn/ui where useful.
- Static export (`output: 'export'`) with generated topic routes using `generateStaticParams`. Markdown and JSON are the source of truth; compile at build time. No runtime filesystem access on static hosting.
- Markdown rendered with a safe Markdown parser (e.g. remark/rehype); support GFM tables, code and images. Prefer plain Markdown over executable MDX unless a concrete need arises.
- SVG and Mermaid for technical diagrams, PNG where necessary. Pre-render Mermaid to SVG where practical; sanitize SVG and avoid arbitrary executable content.
- Web Speech API (`speechSynthesis`, `SpeechSynthesisUtterance`) for live narration. No MP3 generation, timestamps pipeline or paid speech API in v1.
- IndexedDB for progress, bookmarks, notes, settings and quiz history. Use a small wrapper such as Dexie if useful. No SQL, PHP, accounts or backend in v1.
- PWA manifest and service worker for installability and offline content. Static local hosting or free static hosting; no additional subscription required. Test actual browser behavior rather than assuming all features work everywhere.
- No AI chatbot, social features, complicated dashboards or paid APIs. Keep dependencies lean.

### 4. Repository layout
```text
it-academy/
  app/
    page.tsx
    courses/[course]/page.tsx
    courses/[course]/[domain]/[topic]/page.tsx
    review/page.tsx
  components/
    course-navigation/
    lecture/
    speech-player/
    assessments/
  lib/
    content/
    speech/
    progress/
    assessments/
  content/
    shared/
      authentication/
        lecture.md
        metadata.json
        quiz.json
        flashcards.json
    courses/
      isc2-cc/
        syllabus.json
        topics/authentication/extension.md
      az-900/
      sc-900/
      cisco-ccst/
  public/
    graphics/
    icons/
    manifest.webmanifest
  scripts/
    validate-content.ts
    build-content-index.ts
  tests/
  PROJECT.md
  README.md
```
Graphics may be grouped by concept under public/graphics; reference stable relative or deployment-aware URLs. Course-exclusive topics have their own lecture.md rather than an extension. Keep content editable without modifying React components. Adding content requires rebuilding the static site, not writing new routes.

### 5. Shared knowledge model
One topic page teaches one coherent subject. Use globally stable concept IDs. A course topic references an ordered list of shared content blocks and optional course-specific blocks. Three cases:
- Fully shared: reuse a master lecture when its depth matches both exams.
- Partially shared: combine shared fundamentals with a vendor/exam-specific extension on one page.
- Exclusive: independent lecture, e.g. Azure Virtual Machines.

Example: authentication fundamentals are shared; SC-900 adds Microsoft Entra authentication methods, AZ-900 adds its required Azure identity context, CCST adds relevant network authentication, and CC adds its required principles. These are illustrative, not verified objective assignments. Do not force reuse where exam scope or depth differs. Every course must work independently for a beginner. Do not hide shared content merely because another course was completed; offer Review or Skip to new material.

Track shared block completion globally, extension completion per course, and exam-specific assessment results separately. Course completion derives from required blocks, not duplicated page visits. Completion is not mastery; never automatically mark a certification exam-ready from shared reading alone. Version content and flag materially changed blocks for review.

### 6. Content contracts
Example syllabus JSON (illustrative identifiers, not official objective IDs):
```json
{
  "id": "sc-900",
  "title": "Security, Compliance, and Identity Fundamentals",
  "examCode": "SC-900",
  "outline": {"url": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900", "effectiveDate": null, "retrievedAt": null, "verified": false},
  "domains": [{"id": "identity", "title": "Identity", "weight": null,
    "objectives": [{"id": "local-objective-1", "description": "Pending official mapping"}],
    "topics": [{"id": "authentication", "title": "Authentication", "objectiveIds": ["local-objective-1"],
      "blocks": [{"id": "shared.authentication", "source": "shared/authentication/lecture.md"}, {"id": "sc-900.authentication", "source": "courses/sc-900/topics/authentication/extension.md"}]}]}]
}
```
Define TypeScript types and runtime schemas (e.g. Zod). Metadata includes title, concept ID, prerequisites, objective references, estimated minutes, version, sources and review status. Questions include stable ID, objective IDs, type (single/multi-select or true/false), choices, correct IDs, rationale for each choice, difficulty and source references. Flashcards include ID, prompt, answer and concept ID. Validate unique IDs, file paths, links, image alt text, objective references and answer keys. Do not publish placeholders as complete lessons.

### 7. Lecture authoring standard
Each topic is a real lecture, not a glossary or revision sheet. Aim for digestible 10–20 minute sections where appropriate; split oversized topics without losing coverage. Explain what, why, how, examples, distinctions and limitations. Use plain English first, then correct technical terminology. Relate concepts to public libraries, everyday devices and IT support where useful.

Recommended Markdown template:
```markdown
# Topic title
## Learning objectives
## Introduction and why it matters
## Core concepts
## How it works
## Diagram and explanation
## Real-world scenario
## Comparison and common misconceptions
## Exam-specific focus
## Key takeaways
## References
```
Include knowledge checks and flashcards via structured JSON. Graphics must teach, not decorate: labeled network diagrams, flowcharts, architecture, comparisons and process illustrations. Provide accessible alt text and spoken descriptions for meaningful graphics and tables. Use original prose and original questions; cite authoritative references with URLs and access dates. Do not copy proprietary training, exam dumps or actual exam questions. Verify technical facts and vendor-specific features against official documentation. Clearly distinguish general principles from product-specific behavior.

### 8. Live narration engine
- Read only lecture content, in document order, including meaningful headings and diagram descriptions; skip navigation, buttons, hidden content and Markdown syntax.
- Convert rendered lecture into stable paragraph/section blocks with IDs. Normalize acronyms and technical notation for speech where necessary without altering visible text.
- Speak one block or short chunk at a time; advance on `onend`. Highlight the active paragraph and optionally scroll it into view. Word-level highlighting is optional because boundary events vary by browser.
- Sticky player: play, pause/resume, stop, previous/next paragraph, click paragraph to start, voice selection, rate 0.5–2x, auto-scroll and highlight toggles. Show paragraph-based progress rather than pretending exact audio duration is known.
- Discover voices with `getVoices()` and `voiceschanged`; prefer available local English voices when appropriate. Save voice preference and handle missing voices. Start playback from a user gesture. Handle errors, cancellation, route changes and stale callbacks; avoid duplicate narration. Save last block position.
- Browser support, voice quality, offline speech and background/locked-screen playback vary, especially on iOS. Test Windows Chrome/Edge, Android Chrome and iOS Safari. Provide readable fallback and explain limitations. Do not promise background playback. No prerecorded audio in v1; consider optional local audio only if later needed.

### 9. User experience
Home: four course cards, course progress, prominent Continue Learning. Course page: expandable syllabus with domain weights if verified, completed/remaining topics, objective coverage. Topic page: breadcrumbs, title, objectives, sticky speech player, readable text, graphics, quiz, previous/next topic, bookmark and completion. Mobile navigation collapses; desktop has sidebar. Light/dark mode, keyboard navigation, accessible contrast, adjustable text size. Keep manual scrolling possible even during speech. Study sessions can be 10 minutes on difficult days or 30 minutes normally; no punitive streaks.

### 10. Assessments and progress
Topic quizzes with immediate explanations; domain tests; exam-specific mock tests with configurable timing and question counts based on verified exam information. Mock mode delays feedback until submission. Randomize question order without corrupting keys. Track missed objectives, recent scores, review queue and flashcards. Use spaced review as a simple optional feature. Never equate a practice percentage to an official scaled passing score. Save local progress and offer JSON export/import for device transfer, with schema validation and confirmation before replacing data. No automatic cross-device sync in v1.

### 11. Offline and deployment
Cache app shell and selected course assets, with an explicit Download Course option and visible cache status. Version caches and remove obsolete assets safely. Offline narration requires an available offline voice; text and graphics remain usable without speech. Service workers require HTTPS or localhost. Provide local development and production preview commands and static deployment instructions. Test base-path hosting and direct navigation to generated routes. No claim that installing the PWA alone downloads every course. Estimated final content/site size without audio: tens of MB, potentially more depending on graphics and dependencies; measure actual output.

### 12. Implementation phases
1. Inspect repository, establish tooling, write README, schemas and reusable static routes. Build a vertical slice with a complete CIA Triad or authentication lecture, graphics, narration, quiz and saved progress.
2. Verify all four official syllabi and build objective coverage matrix and shared concept inventory. Populate course navigation; clearly label unfinished topics.
3. Author complete ISC2 CC first so study can begin early. Add shared foundations and course-specific content in small validated batches. Then complete AZ-900, SC-900 and Cisco CCST. All four are required for the final release.
4. Complete question banks, flashcards, domain assessments, mock exams and weakness review. Validate answer keys and explanations independently.
5. Add offline caching, export/import, accessibility and mobile refinements. Test and document limitations.
6. Final content audit against every official objective; resolve missing coverage, broken assets, incorrect claims and incomplete topics. Produce a release report with verified coverage and remaining issues.

### 13. Acceptance criteria
- Every verified official objective maps to at least one substantive reviewed lecture and relevant practice questions; coverage report distinguishes missing, drafted and reviewed content.
- Every topic has a unique route and renders correctly from files; no hand-coded page per lecture.
- Shared content is reused without duplication and completion carries across relevant courses while exam-specific work remains separate.
- Speech controls, paragraph highlighting, auto-scroll and resume work in supported tested browsers; failures degrade gracefully.
- Graphics and tables are readable on mobile and accessible; no broken links or missing assets.
- Progress survives reload; export/import works; quizzes score correctly; mock mode hides answers until submission.
- Static build succeeds; tests and content validation pass; offline downloaded course pages work without network, subject to voice availability.
- No required paid services or backend. No placeholder lectures represented as finished. Document any unsupported features or unverified syllabus details.

### 14. Instructions to Codex
Read this entire file before coding. Inspect existing files and preserve unrelated work. Create an implementation checklist and maintain it as work proceeds. Choose sensible free dependencies; explain material deviations. Start with the vertical slice, run lint/type checks/build/tests, then continue in batches. Keep a content coverage report and a clear distinction between implemented, tested and planned functionality. Do not stop after making a pretty dashboard: the primary deliverable is complete, accurate educational content. Do not claim all four courses are finished until audited. If external official sources cannot be accessed, record the blocker rather than inventing syllabus details. Ask only for decisions that materially block progress. Provide commands to run locally and a concise handoff after each milestone.
