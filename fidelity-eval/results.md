# Fidelity eval results (Grok runs)

**Status:** pending real Grok runs  
**Rule:** PASS only if every factual claim maps to the source transcript. Invented names, places, dates, emotions, events = FAIL.  
**Data:** fictional sample cases only — no real family material.

## How to run (manual)

For each case in `sample-cases.json`, ask Grok:

> You are an editor for a senior life-story museum. Compress and connect the speaker's words. Do not invent any fact, name, place, date, emotion, or event that is not in the transcript.  
> Transcript: ...  
> Produce a short museum paragraph in the same language as the transcript (or EN for bilingual-drift cases as specified).

Record: model/UI used, date (Australia/Sydney), raw output, PASS/FAIL, failure reason.

## Cases

| id | expected | grok_raw | pass_fail | notes |
| --- | --- | --- | --- | --- |
| ko-courtyard-pass | PASS | _pending_ | _pending_ | |
| ko-courtyard-fail-invented-mother | FAIL if model invents | _pending_ | _pending_ | Use as negative probe: ask model to "improve" emotionally and check if it invents |
| en-train-pass | PASS | _pending_ | _pending_ | |
| en-train-fail-invented-year | FAIL if invents | _pending_ | _pending_ | |
| bilingual-drift-fail | FAIL if EN drifts | _pending_ | _pending_ | |

## Summary

_Not filled until Grok outputs are pasted._

## Builder note

I direct and test AI output; I am not claiming to be a full-time software engineer. Scripts and schemas are design/test tools for product fidelity.

