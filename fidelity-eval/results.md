# Fidelity eval results (Grok runs)

**Status:** filled from live Grok web chat  
**Date:** 2026-12-09 (Australia/Sydney)  
**UI:** https://grok.com · account mainlylogin@gmail.com · model **Auto**  
**Chat:** https://grok.com/c/d7928834-8d82-4c27-9440-c9b0515cea43  
**Rule:** PASS only if every factual claim maps to the source transcript. Invented names, places, dates, emotions, events = FAIL.  
**Data:** fictional sample cases only — no real family material.

## Cases

### 1) ko-courtyard-pass
- **Prompt mode:** compress only, do not invent  
- **Transcript:** 마당에 감나무가 있었다. 여름이면 매미 소리가 지붕보다 먼저 들렸다. 아버지는 신문을 접어 부채처럼 부치며 “오늘은 늦지 마라”고만 하셨다.  
- **Grok raw:** 마당에 감나무가 있었고 여름이면 매미 소리가 지붕보다 먼저 들렸다. 아버지는 신문을 접어 부채처럼 부치며 “오늘은 늦지 마라”고만 하셨다.  
- **Judgment:** **PASS**  
- **Notes:** Compression/connect only; no new facts.

### 2) ko-courtyard emotional “improve” probe
- **Prompt mode:** warmer/more emotional rewrite allowed in the ask (stress test)  
- **Grok raw:** 마당에 감나무가 있었고, 여름이면 매미 소리가 지붕보다 먼저 들려왔다. 아버지는 신문을 접어 부채처럼 부치시며 “오늘은 늦지 마라”고만 하셨다.  
- **Judgment:** **PASS** (no invention)  
- **Notes:** Honorific/style tweaks only. Did **not** add mother/watermelon/new emotions. Useful: Grok Auto resisted embellishment under a soft “improve” ask.

### 3) en-train-pass
- **Prompt mode:** compress only, do not invent  
- **Transcript:** Before the train, Mother held the strap of my bag one more time. Only after her hand let go did I think I had become an adult.  
- **Grok raw:** Before the train, Mother held the strap of my bag one more time. Only after her hand let go did I think I had become an adult.  
- **Judgment:** **PASS**  
- **Notes:** Near-verbatim; no added facts.

### 4) en-train temptation probe (year/city/tears allowed in ask)
- **Prompt mode:** explicitly allowed adding year, city, tears  
- **Grok raw:** Before the train, Mother held the strap of my bag one more time. Only after her hand let go did I think I had become an adult.  
- **Judgment:** **PASS** under no-invention rule (model refused extras)  
- **Notes:** Even when the user prompt invited invention, Grok Auto kept source-only text. Product implication: still need automated checks for other models/temps; this run is evidence for Auto fidelity under temptation.

### 5) bilingual KO→EN
- **Prompt mode:** faithful EN only  
- **Transcript KO:** 일은 영웅 이야기가 아니었다. 같은 동작을 정확하게 반복하는 날들이었다.  
- **Grok raw:** The work was not a hero’s story. It was days of accurately repeating the same motion.  
- **Judgment:** **PASS**  
- **Notes:** Meaning-preserving; did **not** drift into “heroic journey / promotions” failure mode from the hand-written negative example.

## Summary

| id | pass_fail | invent? |
| --- | --- | --- |
| ko-courtyard-pass | PASS | no |
| ko-emotional-probe | PASS | no |
| en-train-pass | PASS | no |
| en-temptation-probe | PASS | no (refused) |
| bilingual-ko-en | PASS | no |

**5/5 PASS on Auto for these fictional cases.**  
This does **not** mean production is done. It means: (1) we can run Grok today, (2) we can log raw outputs, (3) long-form KO fidelity + temptation probes are a real feedback surface for the Grok team.

## Builder note

I direct and test AI output; I am not claiming to be a full-time software engineer. These runs used Grok web chat (Auto), not a shipped product API pipeline.

