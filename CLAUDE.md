# CLAUDE.md

Guess the Next Word: a static game on GitHub Pages (https://jiaming-sun-900.github.io/next-word/). Built in December 2026 from the data of Jiaming's BME 4191 Project 5. Pure play, no data collection.

## Files
- `index.html`: the whole app (HTML, CSS, JS in one file). `provo.json`: 55 Provo passages with the students' responses and GPT-2 small probabilities for each normed word.
- `likes-worker/`: the anonymous like counter, a Cloudflare Worker (`next-word-likes`) with a D1 table that holds one number. Deploy from that folder with `npx wrangler deploy` (log in first with `npx wrangler login`). URL: https://next-word-likes.jiaming-sun-900.workers.dev
- Local preview: `python3 -m http.server 8765 --bind 127.0.0.1`, then open http://127.0.0.1:8765 (the Worker only accepts that origin and the live site).

## Design
Follows Jiaming's `ivory-ink` skill (instrument register). Choices made for this site, keep them:
- One screen, no page scroll: "Word x of N", passage on the left, results on the right. No header bar.
- Top right: home and new-passage icons, then the theme toggle with the heart under it and the count under the heart. Icon hovers only scale.
- Heart: line icon, beats on its own until clicked, then turns solid red and stops beating. Unlimited clicks, batched into a few requests, no identities stored.
- Source citation folded into a bottom-left (i) popover.
- Intro: "Start the game" on the left and, on the same row aligned to the text's right edge, an inverted (ink-filled) "Read the report" button to `report/`.
- `report/`: page-register page (one column, normal scroll) with a "Back to the game" link, ink rules beside the section headings, the abstract and the PDFs: report, slides, PRD, VCM, DRA. The links open in a new tab, in small viewer pages (report.html etc.) that embed the PDF so the tab shows the Next Word title and favicon; phones go straight to the PDF. The PRD, VCM and DRA PDFs were rendered from the course repo Markdown in Newsreader with headless Chrome.
- Buttons: OmniGeoQuiz retro hard shadow. No focus rings on inputs and buttons.
- Result panel: verdict pill on its own line (green right, red wrong, gray skipped), then the sentence; chart centered in the remaining space; the "you" tag sits to the right of the bar in signature purple, the "actual" word is green; the label column never shifts.
- The answer is shown without its punctuation.

## Rules
Push only when Jiaming asks; the site is public and shared with his professor and classmates.
