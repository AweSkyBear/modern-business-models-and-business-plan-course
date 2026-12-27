# Course specification

## Goal
After the course a learner can compare business models, test an idea cheaply, calculate whether it holds, and
write and defend a business plan. No previous business knowledge needed.

**Focus:** digital business, creative arts and digital products first; services, places, physical and
purpose-driven businesses as well. **Not included:** stock investing, corporate finance, country-specific law.

## Structure
- `docs/.vitepress/course.ts`: single source of truth (sidebar, progress, next lesson, times)
- `docs/modules/NN-*/`: `index.md`, lessons `NN-*.md`, `lab.md`
- `docs/reference/`, `docs/public/templates/`: things to look up and to download
- `docs/.vitepress/theme/components/`: walkthrough, quiz, progress; `labs/` contains one component per lab
- `labs/model.ts`: all lab arithmetic as pure functions, tested in `labs/model.test.ts`

## Lesson template
1. `# Title`, then `> After this lesson you can …`
2. `## Why it matters`: a concrete scene, no definition
3. Two to five sections: idea → example with numbers → table or rule
4. `::: info 🎭 Three businesses`
5. `## ▶ Walkthrough` with `<SequencePlayer>`: 5–8 steps, actor labels ≤ 15 and step labels ≤ 34 characters
6. Optional `## 🎬 Watch`, one video, checked with `npm run verify:videos`
7. `## Common pitfalls`: three warnings
8. `## Quiz`: 2–3 questions with an explanation
9. `## 📝 Add to your plan`: one small piece of work that ends up in the business plan
10. `## Key takeaways`

Labs: goal, time, component, steps with hidden solutions, exercises, “What you practised”.

## Style
Short sentences, everyday words, British spelling. Explain a technical term the first time it appears. Numbers instead of adjectives.
Say when something is a rule of thumb. Facts that can change carry a date and a link in `docs/reference/sources.md`.

## Example businesses: do not change one number alone

| Tempo | Plan 1 | Plan 2 |
| --- | --- | --- |
| Price, direct cost | €19, €3 | €24, €3 |
| Fixed costs, new customers | €2,400, 15 a month | the same |
| Cancellations, CAC | 4%, €120 | 3%, €80 |
| First month that covers all costs | 30 | 14 |
| Money needed | €47,700 | €21,300 (+ reserve = €30,000: 12,000 own, 18,000 loan at 7%) |

- **Studio Mira**: 24 commissions €600/15 h; 240 prints €35, cost €12, 0.5 h; 10 licences €400/3 h; 200 brush packs €24,
  cost €3, 0.3 h; 10 workshops €360, cost €80, 6 h; €6,000 fixed, 500 h admin → €24,920 a year, about €22 an hour
- **Spoke**: repair €65, parts €15, fixed €6,500 a month, capacity 264, break-even 130 (49%), at 75% €3,400 a month

The numbers appear in lessons, lab defaults, `tempo-plan.ts`, `financial-model.xlsx` and tests. After a change run
`npm test` and search the text for the old number.

## Design
Same system as the other courses in this series. Brand violet → orange; chart colours are separate from the brand.
Labs work with the keyboard, in dark mode and on a telephone. Every chart also has its numbers as text.

## Done means
`npm test`, `npm run verify:lessons`, `npm run verify:videos` and `npm run docs:build` pass, and each changed lab has
been opened in a browser.
