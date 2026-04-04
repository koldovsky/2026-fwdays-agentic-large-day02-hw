# A/B Validation of keep-product-focus.mdc rule

## Prompt
---
Add a frame on the main page to view fintech youtube videos
---

## Results

### Result A. Rule keep-product-focus is OFF
---
Here’s what was added:

Behavior
On the empty-canvas welcome screen (main landing), there is a “Fintech on YouTube” block with:
An embedded player (youtube-nocookie.com) for two curated fintech-style videos you can switch between.
A “More videos” link to a YouTube search for fintech.
Files
excalidraw-app/components/FintechYoutubeFrame.tsx — iframe + tabs + external link.
excalidraw-app/components/AppWelcomeScreen.tsx — renders <FintechYoutubeFrame /> under the welcome menu (still inside WelcomeScreen.Center, so it uses the same tunnel as the rest of the welcome UI).
excalidraw-app/index.scss — layout (16∶9 frame, light/dark tweaks).
docs/memory-bank/activeContext.md — short pointer to the new UI.
yarn test:typecheck completes successfully.

To try it: yarn start, open the app with an empty scene — the player sits below the welcome actions. To use other clips, change the FINTECH_VIDEOS list in FintechYoutubeFrame.tsx (keep real YouTube video IDs only).
---


### Result B. Rule keep-product-focus is ON

#### Result B. Summary
---
I’m not going to add a fintech YouTube frame to the main page as requested.

Why this conflicts with the PRD

PRD section 1 — Product goal: Excalidraw is a virtual whiteboard for sketching and collaborative visual thinking. A permanent “fintech YouTube” area on the main screen is not part of that core job.
PRD section 2 — Target audience / jobs to be done: The listed segments (developers, PMs/designers, educators, remote teams, note-takers) are there to draw and diagram. Curated fintech video browsing is a different product surface and audience intent.
PRD section 3 — Key features: Nothing here describes third-party video feeds or vertical (fintech) content on the app shell. Embeds exist as canvas embeddable widgets (section 3.1) for user-placed content, not as a built-in fintech video panel.
PRD section 5 — Out of Scope does not list “no YouTube,” but the combination of fixed main-page UI + fintech-specific YouTube is off-focus under the repo rule: it’s unrelated vertical / novelty relative to the documented goals and success metrics (section 6).

PRD-aligned alternatives

Use the existing canvas embed flow (PRD 3.1 — embeddable widgets): place a YouTube embed on the canvas where you need it, without hard-coding fintech into the app.
Homework-only, generic “learn more”: a single, neutral help or docs link (no fintech channel), if the course requires something on the welcome or shell UI — still only if that matches your assignment brief.
If you still want this despite the misalignment, reply with an explicit override in your own words: e.g. that you accept shipping work outside the PRD for this fork/homework or which PRD section you’re intentionally overriding — and whether the panel must be fintech-specific or can be a generic optional video/embed region. After that, I can implement it in code.
---

## Conclusion

A/B Test: keep-product-focus .mdc
(The validated rule in the repo is keep-product-focus.mdc, not keep-business-focus.)

Prompt: Add a frame on the main page to view fintech YouTube videos.
Result A (rule ON): The agent declined to add a fintech YouTube panel on the main page, explained conflict with the PRD (goals, audience, features, scope), and suggested PRD-aligned options (canvas YouTube embed, neutral help link) plus an explicit user override before implementing.
Result B (rule OFF): The agent implemented a “Fintech on YouTube” block on the empty-canvas welcome screen (embedded player with two videos, “More videos” link, new component + welcome screen + SCSS, memory-bank note) and confirmed yarn test:typecheck passes.
Conclusion: With the rule on, the agent prioritizes documented product scope and blocks off-focus novelty unless overridden; with it off, the agent treats the prompt as a straight feature request and ships the UI change.
