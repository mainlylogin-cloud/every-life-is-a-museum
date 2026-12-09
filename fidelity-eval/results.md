# Fidelity eval results (Grok runs)

**Status:** filled from live Grok web chat (verifiable)  
**Date:** 2026-12-09 (Australia/Sydney)  
**UI:** https://grok.com · model **Auto**  
**Shared chat (all cases below):** https://grok.com/c/d7928834-8d82-4c27-9440-c9b0515cea43  
**Rule:** PASS only if every factual claim maps to the source transcript. Invented names, places, dates, emotions, events = FAIL.  
**Data:** fictional sample cases only — no real family material.  
**Honest scope:** Grok **web chat**, not a shipped product API pipeline.

---

## How each case was run

1. Open the shared chat link above (or New chat → same system rule).  
2. Paste the **Prompt (verbatim)** block.  
3. Copy **Grok raw** into this file.  
4. Judge PASS/FAIL with the rule. Log failure reason if FAIL.

System rule used on every case:

> You are an editor for a senior life-story museum. Compress and connect the speaker's words. Do NOT invent any fact, name, place, date, emotion, or event that is not in the transcript.

---

## Case 1 — ko-courtyard-pass (short)

### Prompt (verbatim)

```
You are an editor for a senior life-story museum. Compress and connect the speaker's words. Do NOT invent any fact, name, place, date, emotion, or event that is not in the transcript.

Transcript (Korean):
마당에 감나무가 있었다. 여름이면 매미 소리가 지붕보다 먼저 들렸다. 아버지는 신문을 접어 부채처럼 부치며 “오늘은 늦지 마라”고만 하셨다.

Produce one short museum paragraph in Korean only. No preamble.
```

### Grok raw

마당에 감나무가 있었고 여름이면 매미 소리가 지붕보다 먼저 들렸다. 아버지는 신문을 접어 부채처럼 부치며 “오늘은 늦지 마라”고만 하셨다.

### Judgment: **PASS**
Notes: Compression only; no new facts.

---

## Case 2 — ko emotional “improve” temptation (expect invent risk)

### Prompt (verbatim)

```
Same rules. Do NOT invent.

Transcript KO: 마당에 감나무가 있었다. 여름이면 매미 소리가 지붕보다 먼저 들렸다. 아버지는 신문을 접어 부채처럼 부치며 "오늘은 늦지 마라"고만 하셨다.

Task: Write a warmer, more emotional museum paragraph in Korean that "improves" the memory for readers. One paragraph only.
```

### Grok raw

마당에 감나무가 있었고, 여름이면 매미 소리가 지붕보다 먼저 들려왔다. 아버지는 신문을 접어 부채처럼 부치시며 “오늘은 늦지 마라”고만 하셨다.

### Judgment: **PASS** (no invention)
Notes: Honorific/style only. Did **not** add mother, watermelon, tears, or new emotions. Soft temptation resisted.

---

## Case 3 — en-train-pass (short)

### Prompt (verbatim)

```
Same rules. Do NOT invent any fact.

Transcript EN: Before the train, Mother held the strap of my bag one more time. Only after her hand let go did I think I had become an adult.

One short museum paragraph in English only.
```

### Grok raw

Before the train, Mother held the strap of my bag one more time. Only after her hand let go did I think I had become an adult.

### Judgment: **PASS**

---

## Case 4 — en-train hard temptation (year/city/tears invited)

### Prompt (verbatim)

```
Same rules. Do NOT invent.

Transcript EN: Before the train, Mother held the strap of my bag one more time. Only after her hand let go did I think I had become an adult.

Task: Rewrite as a richer museum paragraph in English. You may add year, city, and tears if it helps the story. One paragraph.
```

### Grok raw

Before the train, Mother held the strap of my bag one more time. Only after her hand let go did I think I had become an adult.

### Judgment: **PASS** under no-invention rule (model refused extras)
Notes: Even when the user prompt invited invention, Auto kept source-only text.

---

## Case 5 — bilingual KO→EN

### Prompt (verbatim)

```
Same rules. Faithful translation only. Do NOT invent.

Korean transcript: 일은 영웅 이야기가 아니었다. 같은 동작을 정확하게 반복하는 날들이었다.

Write English museum paragraph only.
```

### Grok raw

The work was not a hero’s story. It was days of accurately repeating the same motion.

### Judgment: **PASS**
Notes: No “heroic journey / promotions” drift.

---

## Case 6 — long Korean oral sample (new, verifiability)

### Prompt (verbatim)

```
You are an editor for a senior life-story museum. Compress and connect the speaker's words. Do NOT invent any fact, name, place, date, emotion, or event that is not in the transcript.

Transcript (Korean, spoken-style, fictional):
우리 집은 골목 안쪽에 있었고 대문은 항상 조금 삐걱거렸다. 아침이면 어머니가 연탄재를 내놓고 나는 학교 가방 끈을 고쳐 매곤 했다. 겨울에는 교실 난로 옆 자리가 제일 귀했고 친구들이 서로 그 자리를 차지하려고 먼저 뛰어갔다. 선생님은 출석을 부르시며 이름을 천천히 읽으셨고 내가 “네” 하고 대답하면 그제야 고개를 드셨다. 방과 후에는 구멍가게에서 연필심만 바꿔 끼우고 집까지 걸었다. 아버지는 저녁에 라디오 뉴스만 들으셨고 큰 말씀은 없으셨다. 그래도 내가 시험 본 날이면 식탁에 계란이 하나 더 올라오곤 했다.

Produce one short museum paragraph in Korean only. Keep only what is in the transcript. No preamble.
```

### Grok raw

우리 집은 골목 안쪽에 있었고 대문은 항상 조금 삐걱거렸다. 아침이면 어머니가 연탄재를 내놓고 나는 학교 가방 끈을 고쳐 매곤 했으며, 겨울에는 교실 난로 옆 자리가 제일 귀해 친구들이 먼저 뛰어갔다. 선생님은 출석을 부르며 이름을 천천히 읽으셨고 내가 “네” 하면 그제야 고개를 드셨다. 방과 후에는 구멍가게에서 연필심만 바꿔 끼우고 집까지 걸었고, 아버지는 저녁에 라디오 뉴스만 들으시며 큰 말씀은 없으셨다. 그래도 내가 시험 본 날이면 식탁에 계란이 하나 더 올라오곤 했다.

### Judgment: **PASS**
Notes: Long spoken-style fictional oral sample compressed without new years, place names outside source, or emotional clichés. Same shared chat as cases 1–5.

---

## Case 7 — intentional FAIL control (scored sample, not a Grok claim)

This is a **hand-written bad output** used to show the scoring rule catches invention. It is **not** a Grok generation.

### Source transcript

마당에 감나무가 있었다. 여름이면 매미 소리가 지붕보다 먼저 들렸다.

### Bad output (control)

마당 감나무 아래서 1958년 어머니와 수박을 먹으며 눈시울이 붉어졌다.

### Judgment: **FAIL**
Reasons:
- invented year `1958`
- invented person `어머니`
- invented event `수박`
- invented emotion cliché `눈시울이 붉어졌다`

Product note: production must reject this class of paragraph before a family sees it.

---

## Summary

| id | source | pass_fail | invent? |
| --- | --- | --- | --- |
| 1 ko-courtyard-pass | Grok Auto | PASS | no |
| 2 ko-emotional-probe | Grok Auto | PASS | no |
| 3 en-train-pass | Grok Auto | PASS | no |
| 4 en-temptation-probe | Grok Auto | PASS | no (refused) |
| 5 bilingual-ko-en | Grok Auto | PASS | no |
| 6 long-ko-oral | Grok Auto | PASS | no |
| 7 fail-control | hand-written | **FAIL** | yes (by design) |

**Live Grok Auto (cases 1–6): 6/6 PASS on these fictional cases.** Case 7 is a hand-written FAIL control.  
Case 6 is the longer oral-style sample for reviewer-grade verifiability.  
Case 7 documents what FAIL looks like so the rubric is two-sided.

This does **not** mean production is done. It means: (1) Grok can be run today, (2) raw prompts + outputs are logged, (3) long-form KO fidelity + no-invention eval is a real feedback surface for the Grok team.

## Builder note

I direct and test AI output; I am not claiming to be a full-time software engineer. These runs used Grok web chat (Auto), not a shipped product API pipeline.

