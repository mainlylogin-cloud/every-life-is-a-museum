# Lifemoir

Lifemoir helps immigrant families record a parent's life story in the language the parent speaks. The adult child phones and asks the questions. The parent only has to pick up the phone. AI turns the conversation into a book that keeps the parent's own words.

Built by **Minhee Lee**, a solo builder in Melbourne, Australia, who directs and tests AI tools. X: [@lifemoir](https://x.com/lifemoir). "Every Life Is a Museum" was the working title, so some links still use it.

> Everything in this repository uses a fictional speaker. It holds no family recordings, transcripts, names or contact details.

## Start here

1. [fidelity-check](./fidelity-check/): a small tool built on the Grok API to find sentences the speaker never said. Offline tests pass; the first live run is still to come
2. [Voice to chapter with grok-4.7](./fidelity-eval/results-api-osunrye.md): two API runs on a fictional Korean speaker, with the failures and the rules that fixed them
3. [Demo page](https://mainlylogin-cloud.github.io/every-life-is-a-museum/): what a finished story could look like
4. [Project brief (Notion)](https://burnt-fuchsia-6d8.notion.site/43184bd9719a8146a859ccc59bb6391f)

## Where it stands (28 December 2026)

| | |
|---|---|
| First real conversation | Recorded on 27 December 2026, about 14 minutes, with the storyteller's consent. It is private and was **not** processed with Grok. |
| What it taught us | The first draft was accurate but too polished. A family member said it did not sound like the storyteller. Keeping the voice is now a rule, next to "never invent". |
| Grok so far | [Web chat tests](./fidelity-eval/results.md) (9 December) and [two API runs](./fidelity-eval/results-api-osunrye.md) (11 December), all on fictional samples |
| fidelity-check | Written, offline tests pass, live scored run still to come |
| Not built yet | Automated calls, the customer web app, any language other than Korean |

## What we want Grok to do here

- **Built, not yet run live:** check drafts against transcripts and show its evidence, which the script verifies.
- **Next:** suggest a follow-up question from what the parent just said.
- **Next:** edit a chapter while keeping the speaker's dialect and phrasing, measured by the same checker.

Memoir services with AI interviews already exist. The part we want to solve in the open is trust: showing a family, line by line, that the book says what their parent said.

## Feedback for the Grok team

[grok-feedback-log.md](./fidelity-eval/grok-feedback-log.md) lists where Grok dropped, smoothed or over-marked Korean speech, and what changed after we added rules.
