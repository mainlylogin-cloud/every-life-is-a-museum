# Every Life Is a Museum

**Public portfolio artifact for [Grok for Builders](https://grok.com/builders)**  
Builder: **Minhee Lee** · Melbourne, Australia · Korean-speaking families (AU ↔ KR)  
GitHub: [@mainlylogin-cloud](https://github.com/mainlylogin-cloud)

> Fictional sample life only. No real family, client, or pilot-participant data.

## Open these three links (reviewer path)

1. **Live demo (GitHub Pages)**  
   https://mainlylogin-cloud.github.io/every-life-is-a-museum/
2. **This repo**  
   https://github.com/mainlylogin-cloud/every-life-is-a-museum
3. **Public project brief (Notion)**  
   https://burnt-fuchsia-6d8.notion.site/Every-Life-Is-a-Museum-AI-Senior-Autobiography-43184bd9719a8146a859ccc59bb6391f

## One sentence

An AI-assisted senior autobiography product that turns **spoken** life stories into a **curated digital museum** + **print-ready bilingual book**, without making elders fill weekly questionnaires.

## Honest status (read first)

- **Pilot #1** is **planned for mid-December 2026**. **The first real-family interview has not happened yet.**
- **Grok usage today (two layers, honest):**
  - Web chat Auto fidelity runs (2026-12-09) — [fidelity-eval/results.md](./fidelity-eval/results.md)
  - Grok API grok-4.7 voice→chapter experiment on a **fictional** elder sample (2026-12-11) — [fidelity-eval/results-api-osunrye.md](./fidelity-eval/results-api-osunrye.md)
  - Builders feedback surface — [fidelity-eval/grok-feedback-log.md](./fidelity-eval/grok-feedback-log.md)
- **No shipped production API product pipeline yet.** Automated AI interview calls and production web app are **not live**.
- Phone note: Grok Voice Korean quality still to validate; a real phone line needs separate telephony integration.

## Why reviewers should care

| Signal | Detail |
| --- | --- |
| Real problem | Email/homework memoir products often drop off; some peers already use AI phone — our bet is human Session 1 + KO oral history + bilingual edition + no-invention rule |
| Design bet | Interview architecture first (session map + follow-ups), software second |
| Product shape | 5 short conversations (20–25 min): childhood–teens / 20s / 30s–40s work / midlife hard years / present. Session 1 human. Later sessions + editorial pipeline designed for Grok |
| Differentiator | Native-language record + side-by-side English edition for immigrant families (AU ↔ KR) |
| Guardrail | No invented memories — every generated line must trace to transcript |
| Feedback value | API voice run logged real failure modes (dropped uncertain line, dialect smoothing, unmarked ASR gaps) and fix rules R1/R2 — not only PASS screenshots |

## Live demo

Open the Pages URL above — museum-page prototype with:

- five life chapters
- KO / EN side-by-side sample
- voice-note slot (browser speech demo)
- explicit not-live status for production app / automated calls

## Public fidelity sample

See [fidelity-eval/](./fidelity-eval/):

- Labeled PASS/FAIL sample cases for quote-preserving edit and bilingual drift
- Scoring rule: invent a fact not in the transcript → FAIL
- Live Grok web-chat runs (2026-12-09): [results.md](./fidelity-eval/results.md)
- Live Grok API voice→chapter experiment (2026-12-11, fictional sample): [results-api-osunrye.md](./fidelity-eval/results-api-osunrye.md)
- Feedback log for xAI reviewers: [grok-feedback-log.md](./fidelity-eval/grok-feedback-log.md)

## What Grok is for (concrete build plan)

1. **Grok API — interview engine** — adaptive next question + thin-answer re-ask; quote-preserving compression (already exercised on spoken KO fictional sample)
2. **Grok API / Voice — capture** — transcription / chapter alignment (Voice KO still to validate)
3. **Grok Build — product surface** — museum viewer, family access, bilingual export
4. **Grok Bot — ops** — scheduling, reminders, delivery checklist

### 30-day shipping target if accepted

- Week 1: freeze transcript→chapter schema from the API voice run; expand R1/R2 eval cases
- Week 2: follow-up question agent with failing tests when the model invents detail or drops uncertain lines
- Week 3: museum page generator from structured chapters
- Week 4: Bot checklist for pilot session ops + bilingual draft pass

## Form values (Grok for Builders)

- **Role:** Builder or Creator (solo)
- **GitHub profile:** https://github.com/mainlylogin-cloud
- **Work link 1:** https://mainlylogin-cloud.github.io/every-life-is-a-museum/
- **Work link 2:** https://github.com/mainlylogin-cloud/every-life-is-a-museum
- **Work link 3:** Notion public brief above
- **X handle:** @minshine26 (account exists; no posts yet — product proof is on GitHub/Notion)
- **Public channels / Threads:** none on this application pack (autobiography-only links)

## Privacy

This repository contains **no** client names, recordings, phone numbers, addresses, or pricing tied to real families.
