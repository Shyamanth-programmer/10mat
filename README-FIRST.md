# Maths X — NCERT Class 10

The original **Maths X** name, ∑ logo, 14 chapter sequence, 147 guided topics, 322 fixed practice problems, 28 keyed chapter MCQs, chapter diagrams and CBSE/NCERT links are preserved.

## What's new
- Adaptive Practice: 42 chapter/difficulty question templates (3 difficulty levels across 14 chapters) with fresh numerical variants, checked integer/decimal/fraction/pair responses, progressive hints and worked explanations. The engine adjusts difficulty using recent independent performance. A hinted or revealed solution counts as assisted, not independent mastery.
- Math Lab: 14 offline interactive visual experiments, one per chapter, with sliders, labelled calculations and the probability simulation.
- Reasoning Challenges: 28 original error-spotting, modelling, reverse-construction and conceptual questions.
- Mistake Notebook: incorrect/assisted responses are collected automatically; review intervals are 1, 3, 7, 14 days. Successful independent retries advance the schedule.
- Revision Cards: 14 concept maps, chapter recall questions, common mistakes and chapter bookmarks.
- Timed Mini Tests: original 14-question mixed-chapter Basic-style and Standard-style practice (20 or 25 minutes); numeric answer feedback only, not a simulation of the full official CBSE exam.
- Printable Worksheets: generate a fresh 14-question mixed worksheet; optional worked answer key in print.
- Skill Analytics: independent checked-answer accuracy by chapter and recommended practice.
- Improved dashboard and responsive layout; light/dark mode, desktop focus mode, keyboard-accessible chapter search, existing multiple local profiles/backup/restore.
- Hosted PWA: HTTPS GitHub Pages can cache the app for offline access after the first successful load. Install option depends on browser.

## Use offline
Open **OPEN-OFFLINE.html** directly in Chrome or Edge. Its JavaScript, CSS, diagrams and all learning content are embedded. No login, video, online AI, server, Supabase or subscription. Official PDF links need internet. Some browsers clear or restrict storage for local files; a fresh copy of the HTML may use a separate storage location. Back up your progress from the older app and restore it in this version if needed.

## GitHub Pages
1. Extract the ZIP.
2. Upload all extracted files and the full assets folder to the repository root. You can omit OPEN-OFFLINE.html if you only want the hosted version, but retain skills.js, sw.js, manifest.webmanifest and the two PWA icon PNGs.
3. GitHub repository → Settings → Pages → deploy from branch main, root folder.
4. Visit the Pages URL. Refresh after updating. Hosted version supports offline caching after a successful online visit.

## Original official resources
- NCERT: https://ncert.nic.in/textbook.php
- CBSE sample papers and marking schemes (2026–27): https://cbseacademic.nic.in/SQP_CLASSX_2026-27.html
- Previous samples: https://cbseacademic.nic.in/SQP_CLASSX_2025-26.html
External links were retained from the previous app; availability was not rechecked in this update.

## Coverage and assessment scope
The original summaries, exercises, quizzes and figures in Maths X are independent learning aids, not a line-by-line reproduction of the NCERT textbook. Chapter PDFs contain the full textbook and printed exercises. All 14 chapters have newly added practice and a lab; 42 templates cover selected skills, not every possible question type. Answer checking is exact numerical/fraction/pair validation (with a small floating-point tolerance); long proofs and written board marking steps still require self-checking or teacher marking. Mini tests are original practice and do not replace official 80-mark, three-hour CBSE papers. Test responses are kept when navigating within the current session, but refreshing/reopening an unfinished mini test resets that test. Progress, bookmarks, checked-answer history and review schedules are stored locally in the existing profile data and included in backups. The app keeps the latest 2,000 checked attempts for analytics; it does not synchronise across devices.

## Quality checks
- Preserved source learning content and existing logo byte-for-byte.
- JavaScript syntax, resource paths, 14 chapter and 147 lesson counts, 322 fixed practice problems, 28 chapter MCQs checked.
- 4,200 generated question instances (100 per template) validated for finite answer, prompt, hints, explanation and checker behaviour.
- 84 independent boundary answer calculations passed for all 42 templates.
- Tested all view render functions, lab calculations, feedback, mistake revision, bookmarks, mini-test completion and analytics within a mocked DOM JavaScript runtime.
- Full browser-based visual and interaction testing could not be completed in the available environment because the Chromium executable was missing its actual browser binary. Check the app in your Chrome/Edge browser, particularly mobile layout and printing.
