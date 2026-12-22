# SecondLook — ConstructEd 2026 submission write-up (DRAFT, needs guru OK before submit)

## Inspiration / the educational problem (30%)
Grades keep rising while understanding falls — ConstructEd's own premise. AI homework tools widen that gap: a fluent, confident, wrong answer now arrives in seconds, and copying it looks exactly like learning. The missing skill is no longer getting an answer; it is **auditing** one. SecondLook trains that skill directly.

## What it does (creativity 25%)
Instead of asking students to produce answers, SecondLook shows a polished AI-style worked solution with exactly one planted flaw and asks: *tap the first wrong step — and say how sure you are.* Eight audits span fractions, percent, forces, chemical balancing, evolution, code loops, weighted averages, and correlation-vs-causation. Confidence is scored with a proper Brier score, so honest uncertainty beats bluffing, and "confident and wrong" is named as the exact trap AI answers set. Each audit ends with a repair and a transfer case, so understanding must survive new numbers, not just recognition. The session report (flaws caught, transfer %, calibration, overconfident moments, JSON export) is evidence a teacher can act on tomorrow.

## How we built it (quality 25%)
Dependency-free vanilla JS. A pure engine (`logic.mjs`) is shared by the browser UI and Node tests (`test.mjs`): tests assert every audit has a valid first-wrong step, a named flaw and repair, a transfer case, and that honest confidence outscores confident error. No account, no tracking, works offline — deliberate for low-connectivity classrooms. AI coding assistance was used and is disclosed per ConstructEd rules; it does not affect scoring. Judge path is 60 seconds: open, tap a step, move the confidence slider, read the flaw, answer transfer.

## Evaluation — honest status (20%)
We do **not** claim measured learning gains yet. Internal evaluation (`eval.mjs`, deterministic synthetic personas, explicitly not real users) verifies the scoring separates skill profiles: careful auditor Brier 0.063, honest beginner 0.253, confident skimmer 0.903 with 8/8 overconfident moments. That validates the instrument, not the intervention. Pilot plan, criteria set in advance: 30-student classroom pilot; success = flaw-detection ≥70% by session end, overconfident-and-wrong rate down ≥50% within session, transfer pass ≥70%, teacher agreement ≥80% on sampled audits, 1-week retention re-check. If detection rises but calibration does not, the confidence mechanic needs redesign — the plan is built to tell us which part fails.

## Challenges
Planting flaws that are fluent and tempting but uniquely first-wrong: later steps often inherit the error, so each solution was engineered so exactly one step breaks and the rest follow logically from it. Wording had to name the reasoning trap, never label the student.

## What's next
Curriculum-mapped audit bank, teacher class view aggregating which flaw types a class misses, spaced re-audits, and Bahasa Indonesia localization.

## Links (fill at submit)
- Prototype / repo / video: see README.md
- Prototype: https://shin9-source.github.io/secondlook-constructed/
- Repo: https://github.com/shin9-source/secondlook-constructed
- Video: demo.mp4 in repo (30s; upload to YouTube at submit if Devpost asks for a link)
