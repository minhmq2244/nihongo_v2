# School → Konbini Learning Path Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an independent, browser-only learning path beginning with a complete School Lesson 1, combining practical N4 content with vocabulary, kanji, grammar, listening, dialogues, shadowing, flashcards, and embedded review of Dekiru Nihongo Lessons 1–11.

**Architecture:** Keep the existing Dekiru unit system unchanged (`b01..b15`, `cd01..cd09`). Add a separate course-content pipeline under `content/course/` that emits typed JSON under `public/data/course/`, a separate course route/page, and reusable course learning components that reuse existing speech, furigana, lookup, and local progress utilities where their behavior matches the approved design. The new course uses stable IDs (`school-01`, `school-02`, …, `konbini-01`, …) and stores progress in the existing persisted Zustand store under namespaced keys.

**Tech Stack:** React 19, TypeScript 6, React Router 7, Zustand 5 persist, Tailwind CSS 4, Vitest, existing Web Speech API helpers, existing Markdown/content build conventions.

**Spec:** `docs/superpowers/specs/2026-12-06-school-konbini-learning-design.md`

## Global Constraints

- The new path is independent from Dekiru numbering; do not call the first new lesson `b12` or `cd01`.
- The first implemented lesson is a complete School lesson; Konbini content is not required in this first slice.
- The first version does not require accounts, backend, microphone, recording, speech-to-text, pronunciation scoring, or offline mode.
- The learner studies 6 focused hours/day, 7 days/week; the app exposes a suggested 42-hour weekly schedule without forcing a lock-step sequence.
- Content must include vocabulary, kanji, grouped grammar, listening, dialogues, shadowing, flashcards, and review references.
- Review of Dekiru Lessons 1–11 is embedded in the first three new lessons and is not a separate quiz.
- Japanese content must support furigana and romaji toggles; kana/kanji is the default learning surface.
- Speech must support sentence/track playback, speed control, repeat, pause, and adjustable inter-line gap where the browser API allows it.
- Reuse existing project conventions and do not redesign the UI from the supplied images.
- Do not add a dependency unless the existing speech/content stack cannot satisfy a tested requirement.

## Review Focus

- **Course data stays isolated from legacy units:** loading `/course/school-01` must not alter `b01`–`cd09` index metadata or legacy unit rendering. Test in Task 1 and Task 4.
- **Speech fallback and cancellation:** unsupported or unavailable Web Speech API must leave controls usable and show a clear fallback rather than throw or loop. Test in Task 3.
- **Persisted progress migration:** old `nihon-progress` data without course fields must still load, while course IDs remain namespaced. Test in Task 2.
- **Hidden support layers:** transcript, translation, furigana, and romaji toggles must affect every course line consistently without changing the Japanese source text. Test in Task 3.
- **Dialogue/shadowing constraints:** a course dialogue must preserve speaker order, role selection, approximately 15 lines, and 30–60 second target metadata; malformed content must fail the build. Test in Task 1.

---

### Task 1: Course content schema, parser, and School Lesson 1 data

**Files:**
- Create: `src/lib/course/types.ts`
- Create: `scripts/course/types.ts`
- Create: `scripts/course/parser.ts`
- Create: `scripts/course/parser.test.ts`
- Create: `scripts/build-course-content.ts`
- Create: `content/course/school-01.md`
- Create: `content/course/review-map.md`
- Modify: `package.json` (add `course` script and run it from `dev`/`build` before Vite/tsc)
- Create: `public/data/course/.gitkeep` only if the repository convention requires a tracked output directory; generated JSON remains build output

**Interfaces:**
- Consumes: the approved lesson format and existing Markdown conventions in `content/generated/README.md`.
- Produces: `CourseLesson`, `CourseVocab`, `CourseKanji`, `CourseGrammarGroup`, `CourseLine`, `CourseDialogue`, `CourseShadowingTrack`, `CourseReviewReference`, and `CourseSchedule` types exported from `src/lib/course/types.ts`; `buildCourseContent(): { lessons: number; errors: string[] }`; JSON at `public/data/course/index.json`, `public/data/course/school-01.json`.

- [ ] **Step 1: Write failing parser tests**

Add tests named `parses_school_lesson_sections`, `preserves_full_grammar_groups`, `parses_dialogue_roles_and_lines`, `parses_shadowing_controls`, `parses_review_references`, and `rejects_dialogues_without_two_roles_or_15_lines`. Assert exact fields for one vocabulary item, one kanji, one grouped grammar item, one dialogue, one shadowing track, and one review reference.

- [ ] **Step 2: Run the parser tests and verify they fail**

Run: `npx vitest run scripts/course/parser.test.ts`
Expected: FAIL because the course types/parser do not exist yet.

- [ ] **Step 3: Implement the course schema and parser**

Implement a small section parser for `content/course/*.md` with these exact blocks: `## META`, `## VOCAB`, `## KANJI`, `## GRAMMAR <id> · <title>`, `## LISTENING`, `## DIALOGUE <id> · <title>`, `## SHADOWING <id> · <title>`, `## REVIEW <legacy-id>`, and `## SCHEDULE`. Each line must preserve `jp`, optional furigana notation, `romaji`, `vn`, and optional `note`; dialogue lines must preserve `speaker`, and shadowing tracks must preserve `speed`, `repeat`, and `gapMs` defaults. Reject malformed required fields and dialogue line counts outside 12–18, with the School Lesson 1 source using 15 lines per dialogue.

- [ ] **Step 4: Add the first complete School lesson source**

Write `content/course/school-01.md` with six practical dialogue contexts from the spec: first meeting with a teacher, classmate introduction, finding a classroom, timetable, asking for repetition, and permission/absence. Include approximately 40–60 new vocabulary items, 10–15 practical kanji, grouped grammar (not one record per conjugation), verb + particle usage notes, listening tracks, 6 dialogues of 15 lines, 2–3 shadowing tracks of 30–60 seconds, and review references covering all 11 legacy lessons across the first lesson’s directly relevant material. Content may mark a small number of natural expressions as `natural`, `polite`, or `casual`; keep Vietnamese explanations short and practical.

- [ ] **Step 5: Implement the course build script and package integration**

Generate `public/data/course/index.json` and one JSON file per source lesson. Keep the existing `build-content.ts` output untouched except for invoking the course build before the app build. Do not add course lessons to `ContentIndex.units`.

- [ ] **Step 6: Run parser/build tests**

Run: `npx vitest run scripts/course/parser.test.ts && npm run course`
Expected: PASS; output includes one course lesson, valid JSON, six 15-line dialogues, and no parser errors.

- [ ] **Step 7: Commit**

```bash
git add src/lib/course scripts/course scripts/build-course-content.ts content/course package.json
git commit -m "feat: add independent school course content pipeline"
```

### Task 2: Course progress, review-reference states, and timeline model

**Files:**
- Create: `src/lib/course/progress.ts`
- Create: `src/lib/course/progress.test.ts`
- Create: `src/lib/course/timeline.ts`
- Create: `src/lib/course/timeline.test.ts`
- Modify: `src/store/progress.ts`

**Interfaces:**
- Consumes: `CourseLesson`/`CourseReviewReference` from Task 1.
- Produces: `ReviewState = 'new' | 'learning' | 'known' | 'usable'`; `courseItemKey(courseId: string, itemId: string): string`; `courseReferenceKey(courseId: string, legacyId: string): string`; `getCourseReviewState(items, key): ReviewState`; `getCourseTimeline(): CourseWeek[]`; `markCourseState(key, state)` store action; `courseProgress(courseId, lesson)` summary.

- [ ] **Step 1: Write failing progress/timeline tests**

Test `courseItemKey_namespaces_new_path`, `legacy_progress_loads_without_course_fields`, `marking_reference_state_does_not_change_legacy_item`, `timeline_schedules_42_hours_without_forcing_order`, and `school_lesson_one_has_three_day_review_block`. Assert that the default schedule has 7 days, 42 focused hours, and five blocks matching the approved daily allocation (90/90/90/60/30 minutes).

- [ ] **Step 2: Run tests and verify failure**

Run: `npx vitest run src/lib/course/progress.test.ts src/lib/course/timeline.test.ts`
Expected: FAIL because the course progress/timeline helpers and store action do not exist.

- [ ] **Step 3: Extend the persisted progress store compatibly**

Add optional `courseItems?: Record<string, { state: ReviewState; updatedAt: number }>` and `courseVisits?: Record<string, number>` to `ProgressData`, initialize them in `empty`, add `markCourseState`, and keep `importData` compatible with old persisted snapshots. Course keys must be prefixed with `course:`; do not reinterpret existing `items`, `sets`, or `marks`.

- [ ] **Step 4: Implement review and timeline helpers**

Implement pure helpers for reference status and a static suggested timeline. The timeline must be advisory: it returns days/blocks and estimated lesson sessions but no route guard or lock that prevents opening another lesson.

- [ ] **Step 5: Run tests and verify pass**

Run: `npx vitest run src/lib/course/progress.test.ts src/lib/course/timeline.test.ts src/store/settings.test.ts`
Expected: PASS, including compatibility with existing store tests.

- [ ] **Step 6: Commit**

```bash
git add src/lib/course/progress.ts src/lib/course/progress.test.ts src/lib/course/timeline.ts src/lib/course/timeline.test.ts src/store/progress.ts
git commit -m "feat: persist course review states and study timeline"
```

### Task 3: Audio, transcript layers, flashcards, dialogue roleplay, and shadowing components

**Files:**
- Create: `src/components/course/CourseAudioPlayer.tsx`
- Create: `src/components/course/CourseLine.tsx`
- Create: `src/components/course/CourseFlashcards.tsx`
- Create: `src/components/course/CourseDialogue.tsx`
- Create: `src/components/course/CourseShadowing.tsx`
- Create: `src/components/course/CourseReviewReferences.tsx`
- Create: `src/components/course/courseComponents.test.tsx`
- Modify: `src/lib/speech.ts` only if a tested cancellation/role/gap capability is missing

**Interfaces:**
- Consumes: course types and progress actions from Tasks 1–2; existing `Jp`, `SpeakButton`, `usePlaylist`, `computeTurnGapMs`, and speech helpers where compatible.
- Produces: components accepting typed course records, with no direct fetch or route concerns. `CourseAudioPlayer` accepts `{ lines, speed, repeat, gapMs, onEnded? }`; `CourseFlashcards` accepts `{ items, kind, onStateChange }`; `CourseDialogue` accepts `{ dialogue }`; `CourseShadowing` accepts `{ track }`; `CourseReviewReferences` accepts `{ references }`.

- [ ] **Step 1: Write failing component tests**

Test `course_line_hides_and_reveals_support_layers`, `flashcard_flips_and_marks_state`, `dialogue_preserves_role_order`, `shadowing_exposes_learning_and_challenge_modes`, `audio_controls_render_speed_repeat_pause_and_gap`, and `unsupported_speech_renders_fallback`. Use mocked speech functions; no microphone APIs may be invoked.

- [ ] **Step 2: Run tests and verify failure**

Run: `npx vitest run src/components/course/courseComponents.test.tsx`
Expected: FAIL because the course components do not exist.

- [ ] **Step 3: Implement the shared audio and transcript layer**

Use existing speech utilities and `SpeechSynthesisUtterance` where possible. Support sentence/all playback, pause/stop, speed presets, repeat, configurable gap, and Japanese/translation/furigana/romaji visibility. If speech synthesis is unavailable, render a non-crashing message and keep transcript/flashcard learning usable.

- [ ] **Step 4: Implement flashcards and review references**

Provide Quizlet-style front/back flipping for vocabulary and kanji, with the four review states and a direct link/open action for each legacy reference. Do not add separate correctness questions for legacy review.

- [ ] **Step 5: Implement dialogue and shadowing**

Render two roles, 12–18 ordered lines, role selection, “play the other role” behavior, transcript layers, and a 2-mode shadowing flow: Study shows support layers; Challenge hides Vietnamese and optionally Japanese support. Include pause, line repeat, speed, and gap controls. Do not render microphone buttons or speech scoring.

- [ ] **Step 6: Run component tests and lint**

Run: `npx vitest run src/components/course/courseComponents.test.tsx && npm run lint`
Expected: PASS with no microphone access and no lint errors.

- [ ] **Step 7: Commit**

```bash
git add src/components/course src/lib/speech.ts
 git commit -m "feat: add course audio dialogue shadowing and flashcards"
```

### Task 4: Course route, lesson page, timeline page, and navigation

**Files:**
- Create: `src/lib/course/data.ts`
- Create: `src/pages/CoursePath.tsx`
- Create: `src/pages/CourseLesson.tsx`
- Create: `src/pages/CourseLesson.test.tsx`
- Modify: `src/App.tsx`
- Modify: `src/components/Layout.tsx` only to add a course link without removing legacy links
- Modify: `src/store/settings.ts` only if course-specific furigana/romaji settings cannot reuse the existing settings

**Interfaces:**
- Consumes: generated course JSON from Task 1, progress/timeline helpers from Task 2, components from Task 3.
- Produces: routes `/course` and `/course/:lessonId`; `useCourseIndex()` and `useCourseLesson(id)` loaders; a page that shows the suggested weekly timeline and a lesson with sections for vocabulary, kanji, grammar, listening, dialogue, shadowing, flashcards, and embedded references.

- [ ] **Step 1: Write failing route/page tests**

Test `course_index_lists_school_lesson_without_legacy_units`, `course_lesson_renders_all_required_learning_sections`, `course_lesson_keeps_reference_links_embedded`, and `unknown_course_lesson_shows_not_found`. Mock the generated JSON loader and assert route-level section headings and absence of microphone/record controls.

- [ ] **Step 2: Run tests and verify failure**

Run: `npx vitest run src/pages/CourseLesson.test.tsx`
Expected: FAIL because routes/pages/loaders do not exist.

- [ ] **Step 3: Implement course data loaders and pages**

Load `data/course/index.json` and `data/course/:id.json` using the existing `load` cache pattern. `CoursePath` shows the school-first → konbini timeline, 42-hour weekly schedule, and current local progress. `CourseLesson` renders the approved learning sequence without enforcing navigation locks.

- [ ] **Step 4: Add routes and a navigation entry**

Add `/course` and `/course/:lessonId` before the catch-all route. Add a clearly labeled “Lộ trình mới” link while preserving existing Dekiru routes and labels. Do not put course lessons into `ContentIndex.units`.

- [ ] **Step 5: Run page tests and typecheck**

Run: `npx vitest run src/pages/CourseLesson.test.tsx && npx tsc -b`
Expected: PASS; legacy route types and all existing tests remain valid.

- [ ] **Step 6: Commit**

```bash
git add src/lib/course/data.ts src/pages/CoursePath.tsx src/pages/CourseLesson.tsx src/pages/CourseLesson.test.tsx src/App.tsx src/components/Layout.tsx src/store/settings.ts
 git commit -m "feat: expose independent school learning path"
```

### Task 5: End-to-end content/build verification and handoff

**Files:**
- Create: `src/lib/course/integrity.test.ts`
- Modify: `scripts/course/parser.test.ts` only for coverage gaps found during verification
- Modify: `README.md` with the new `/course` entry and build command description

**Interfaces:**
- Consumes: all course data, components, pages, and store behavior from Tasks 1–4.
- Produces: a verified build artifact and documented run path; no new public API.

- [ ] **Step 1: Add integrity tests**

Assert one generated School lesson exists, all required sections are non-empty, every dialogue has two roles and 12–18 lines, every School Lesson 1 dialogue has 15 lines, every shadowing track has 30–60 second target metadata, review references cover legacy IDs 1–11 across the first three lesson manifests, and all IDs are unique within the course namespace.

- [ ] **Step 2: Run the full verification suite**

Run:
```bash
npm run course
npx tsc -b
npm run lint
npm test
npm run build
```
Expected: all commands exit 0; `public/data/course/index.json` and `public/data/course/school-01.json` are generated; existing unit JSON remains buildable.

- [ ] **Step 3: Manually verify the real app**

Run: `npm run dev`
Open `/#/course`, then `/#/course/school-01`. Verify the timeline, vocabulary/kanji cards, grouped grammar, sentence audio, transcript toggles, two-role dialogue, Study/Challenge shadowing, review links, persisted state after reload, and the absence of microphone controls.

- [ ] **Step 4: Commit documentation and final changes**

```bash
git add src/lib/course/integrity.test.ts README.md
 git commit -m "docs: document independent school learning path"
```

- [ ] **Step 5: Report known limitations**

Report the browser/OS speech voice and timing behavior observed during manual verification. If Web Speech API timing is not stable enough for the approved shadowing flow, stop before replacing it and report the limitation for a separate audio-asset decision.
