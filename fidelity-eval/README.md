# Fidelity eval (public sample)

Tiny public set that shows how this product will judge Grok output.  
**Fictional transcript only.** No real family data.

## Rule

A generated museum sentence is **PASS** only if every factual claim maps to a span in the source transcript.  
Invented names, places, dates, emotions, or events = **FAIL**.

## Files

- `sample-cases.json` — 5 cases with expected pass/fail
- This README — scoring note for Grok reviewers

## Why this matters for Grok for Builders

Long-form Korean oral history is a hard fidelity problem. If accepted, I will expand this set and report:

1. quote-preservation misses  
2. bilingual drift (KO meaning vs EN)  
3. tool-use failures on multi-step editorial pipelines  

Feedback goes back to the Grok team as concrete cases, not vibes.

