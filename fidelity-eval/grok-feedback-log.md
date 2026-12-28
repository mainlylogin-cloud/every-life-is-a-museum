# Grok feedback log (Builders-facing)

Builder: Minhee Lee · product: Lifemoir (working title: Every Life Is a Museum)  
Last update: 2026-12-11 · fictional samples only

This is the feedback surface I want to keep sending if accepted: **where Grok helps oral-history products, and where long-form KO speech still breaks.**

## Surfaces touched

| Surface | Used? | Note |
| --- | --- | --- |
| Grok web chat (Auto) | Yes (2026-12-09) | 6 fictional fidelity cases → `results.md` |
| Grok API `grok-4.7` | Yes (2026-12-11) | Voice memo → chapter fidelity → `results-api-osunrye.md` |
| Grok Build | Not yet for this product UI | Planned week 3 museum generator |
| Grok Bot | Desktop used as builder tool | Product Bot ops checklist still planned |
| Grok Voice (phone) | Not validated for KO product path | Telephony separate |

## What worked

- Strong **no-invention** behavior on short/clean prompts (even when user text invited years/tears).  
- API chapter pass kept **uncertain marriage year**, refused **names/places** not in transcript.  
- With explicit rules (R1/R2), model can **keep messy speech** instead of silently deleting it.

## What hurt (actionable)

| Issue | Impact on product | Ask / next test |
| --- | --- | --- |
| Silent drop of low-confidence lines | Family loses a real sentence | System rule R1 + unit tests |
| No gap tokens when ASR is broken | Editor cannot see holes | R2 `[끊김]` + needs-check list |
| Dialect “helpfulness” | Voice of elder flattens | Separate fidelity draft vs polish draft |
| Long reasoning latency / one hung API call (~270s) | Bad UX for session pipeline | Timeouts, idempotent retries, cost logging |
| ASR miss blamed on model if not separated | Wrong eval | Dual-layer score: ASR vs LLM |

## Eval assets xAI can reuse

- Short temptation probes (invent year/city/tears) — `results.md`  
- Long KO oral paragraph — Case 6  
- Hand-written FAIL control — Case 7  
- **Spoken** KO with self-repair + dialect + ASR noise — API osunrye file  

## One sentence for reviewers

I am not asking for free credits on a slide deck; I am offering a **repeatable KO oral-history fidelity bench** that already failed once in public and got better rules on the second API pass.
