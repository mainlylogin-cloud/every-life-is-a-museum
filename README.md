# Every Life Is a Museum

**Public portfolio artifact for [Grok for Builders](https://grok.com/builders)**  
Builder: **Minhee Lee** · Melbourne, Australia · Seoul launch path  
GitHub: [@mainlylogin-cloud](https://github.com/mainlylogin-cloud)

> Fictional sample life only. No real family, client, or pilot-participant data.

## Open these three links (reviewer path)

1. **Live demo (GitHub Pages)**  
   https://mainlylogin-cloud.github.io/every-life-is-a-museum/
2. **This repo**  
   https://github.com/mainlylogin-cloud/every-life-is-a-museum
3. **Public project brief (Notion)**  
   https://burnt-fuchsia-6d8.notion.site/Every-Life-Is-a-Museum-AI-Senior-Autobiography-43184bd9719a8146a859ccc59bb6391f

Also: Threads [@minshineclub](https://www.threads.com/@minshineclub)

## One sentence

An AI-assisted senior autobiography product that turns **spoken** life stories into a **curated digital museum** + **print-ready bilingual book**, without making elders fill weekly questionnaires.

## Why reviewers should care

| Signal | Detail |
| --- | --- |
| Real problem | Email/homework memoir products drop off; adult children buy, elders hold the memories |
| Design bet | Interview architecture first (session map + follow-ups), software second |
| Product shape | 5 short conversations (20–25 min). Session 1 human. Later sessions + editorial pipeline automatable |
| Differentiator | Native-language record + side-by-side English edition for immigrant families (AU ↔ KR path) |
| Guardrail | No invented memories — every generated line must trace to transcript |

## Live demo

Open the Pages URL above — museum-page prototype with:

- five life chapters
- KO / EN side-by-side sample
- voice-note slot (browser speech demo)
- explicit "not live yet" status for production app / automated calls

## Public fidelity sample (shipped)

See [`fidelity-eval/`](./fidelity-eval/):

- 5 PASS/FAIL cases for quote-preserving edit and bilingual drift
- Scoring rule: invent a fact not in the transcript → FAIL

This is the kind of feedback loop I will run on Grok models if accepted.

## What is real today (Dec 2026)

- Market research across memoir / life-story products (Storyworth-class, LifeLoom-class, Korean premium peers)
- Five-chapter interview SOP + family intake design
- Notion ops / content stack
- This HTML museum prototype + public fidelity sample
- Pilot #1 scheduled (private; not shown here)

## What Grok is for (concrete build plan)

1. **Grok API — interview engine**  
   Adaptive next question + thin-answer re-ask from prior transcript + life stage tags.
2. **Grok API / Voice — capture**  
   Transcription, chapter alignment, quote-preserving compression (never embellish).
3. **Grok Build — product surface**  
   Museum viewer, family access, bilingual edition generation, print-ready export.
4. **Grok Bot — ops**  
   Scheduling, reminders, delivery checklist after each session.

### 30-day shipping target if accepted

- Week 1: expand fidelity eval + transcript → chapter timeline schema  
- Week 2: follow-up question agent with failing tests when the model invents detail  
- Week 3: museum page generator from structured chapters (replace this static HTML)  
- Week 4: Bot checklist for pilot session ops + bilingual draft pass  

Feedback I can return to the Grok team: long-form KO fidelity, quote-preservation failures, bilingual drift, tool-use reliability on multi-step editorial pipelines.

## Form values (Grok for Builders)

- **Role:** Builder or Creator (solo)
- **GitHub profile:** https://github.com/mainlylogin-cloud
- **Work link 1:** https://mainlylogin-cloud.github.io/every-life-is-a-museum/
- **Work link 2:** https://github.com/mainlylogin-cloud/every-life-is-a-museum
- **Work link 3:** https://burnt-fuchsia-6d8.notion.site/Every-Life-Is-a-Museum-AI-Senior-Autobiography-43184bd9719a8146a859ccc59bb6391f
- **X handle:** @minshine26 (confirm on form)

## Honest status

Solo builder. Framework + prototype + pilot path are real. Automated AI interview calls, production web app, and automated print pipeline are **not** live yet — that gap is exactly why Ultra / Grok Build / API / Bot matter.

## Privacy

This repository contains **no** client names, recordings, phone numbers, addresses, or pricing tied to real families.
