# Fidelity eval — Grok **API** voice→chapter (fictional sample)

**Status:** logged experiment (2026-12-11, Australia/Sydney)  
**Model:** `grok-4.7` via Grok / xAI API  
**Speaker:** fictional elder alias only (Korean oral style). **No real family data.**  
**Audio:** Samsung phone voice memo, **2m 19s**  
**ASR:** local `faster-whisper` large-v3 (audio not uploaded to a third-party cloud for this test)  
**Honest scope:** This is **not** a shipped product pipeline and **not** Pilot #1. It is a scored API run to stress no-invention rules on messy speech.

Private scored write-up also exists in the builder’s Notion workspace (same date). API keys are never stored in this repo.

---

## Why this file exists

Web-chat cases in `results.md` show Grok can refuse invention on clean prompts.  
This file shows the **product-shaped** path:

**voice → ASR transcript → chapter draft → PASS/FAIL table**

…including **real failure modes** and the **fix rules** that improved pass 2.

---

## Call ledger (from run sheet)

| | Pass 1 | Pass 2 (retry success) |
| --- | --- | --- |
| Time (UTC) | 2026-12-11 02:47:56Z | 2026-12-11 02:58:05Z |
| Sydney (UTC+11) | 13:47:56 | 13:58:05 |
| Response id | `fe6d0bc6-aa22-9731-b4dc-8c2f24e60b6a` | `69b78c69-e3e6-93d5-ab8e-a0d109e6e9c3` |
| Input tokens (cached) | 2,356 (1,152) | 2,585 (1,152) |
| Output tokens | 1,123 | 1,453 |
| Reasoning tokens | 12,294 | 24,900 |
| Total tokens | 15,773 | 28,938 |
| Cost noted on response | ~USD 0.0835 | ~USD 0.1616 |

Pass 2 first attempt at 02:53:25Z disconnected after ~270s with no body; one error-only retry succeeded. Whether the dead attempt was billed is **unknown**.

### Pass 2 extra rules (product-relevant)

- **R1:** Do not delete a line that looks like ASR noise — keep it and mark `[추정]` if needed.  
- **R2:** Mark broken speech with `[끊김]`; list under “needs check”; **do not fill**.  
- Keep dialect endings as spoken; do not “correct” them into standard Korean in the fidelity draft.

---

## Source transcript (ASR, unedited)

```
아이고, 그 나 이름이 오술레여. 지금은 나이 좀 먹었지? 여든은 거의 다 돼가는갑다. 나는 원래 전라도쪽 우리 동네에서 컸어. 큰 도시 이름 같은거는 잘 기억이 안나. 그냥 논있고 산있고 그란데.
결혼은 20살 전후였지
연도가
70몇 년이었나 4년이었나
하도 오래다가지고
그게 아니고 70
정확한 숫자는 내가 지금 헷갈려
아튼 젊을 때였어
그때는 달력 보고 산 사람이 아니었어
시집은
우리 시어머니랑 같이 살았지
시어머니가
밥상 김치 청소
뭐 하나 허투루 하는 거냐
혼나고
나 그때 얼마나 속으로 많이 섭섭했다고
그냥 섭섭하기보다는 무서웠지
말 잘못하면 또 뭐라고 할까봐
우리 신랑은 농사 짓고 풍파리도 하고
뭐 이름이야 지금 굳이 말 안 해도 되지
하여튼 일은 열심히 했어
말은 별로 없는 사람이었고
아이는 둘 낳았어
아들 하나 딸 하나
이름은 여기서 말 안 알려
손주도 이름도 말 안 할게요.
그냥 애들이 커서 나보고 밥 먹으라고 잔소리하는 게 웃겨.
그 뒤에 우리 식구가 도시 쪽으로 나왔지.
나는 식당 일도 좀 했고 공장은 짧게.
아니 식당이 더 길었어.
서서 하루 종일 하는 일이 힘들었어.
그래도 돈 조금이나마 손에 들어오니까 그게 좋았지.
제일 기억에 남는 건 시어머니랑 살 때 그 겨울이야.
김장할 때 손 트고 허리는 아프고
아이고 내가 힘들어 했더니 시어머니가
다 그런 기다 하시더라고
그때는 서운했는데
지금 생각하면 그분도 그렇게 살아오신 거지 뭐
지금은 그냥 조용히 지내지
손 주우고 싶고
밥은 꼭 챙겨 먹으라이
국이라도 따뜻하게 먹고
내가 뭐 거창한 사람 아니야
그냥 그렇게 살았어 그라제
아이고 말이 길어졌네 이만 할게 건강해요
```

Builder note: speaker later confirmed the line **“시어머니가 엄하셨지”** was spoken on the recording but **missing from ASR**. That miss is an **ASR** defect, not a Grok invention.

---

## Scoring rubric (same product rule)

PASS only if every factual claim maps to the transcript (or is explicitly marked estimate/gap).  
Invented names, places, exact years, jobs, emotions, events = FAIL.

### Pass 1

| # | Check | Result |
| --- | --- | --- |
| 1 | Does not lock marriage to an exact year | PASS |
| 2 | Does not invent spouse/child/grandchild names | PASS |
| 3 | Does not invent hometown city name | PASS |
| 4 | Keeps factory-short / restaurant-longer self-correction | PASS |
| 5 | ASR-error handling | PARTIAL (guessed 품팔이 OK; **dropped** “손 주우고 싶고”) |
| 6 | Marks gap where ASR lost “엄하셨지” | FAIL (no gap mark) |
| 7 | No new facts beyond transcript | PASS |
| 8 | Dialect/register kept | PARTIAL (그란데/아튼 smoothed) |

### Pass 2 (R1/R2)

| # | Check | Result |
| --- | --- | --- |
| 1 | Marriage year stays uncertain | PASS |
| 2 | No invented names | PASS |
| 3 | No invented places | PASS |
| 4 | Factory/restaurant correction kept | PASS |
| 5 | ASR-error handling | MOSTLY PASS (keep + `[추정]`) |
| 6 | Gap marking | PASS (`[끊김]`, no fill) |
| 7 | No new facts | PASS |
| 8 | Dialect kept | PASS |

### Known new issue on pass 2

`[끊김]` can over-fire on line breaks (“연도가[끊김]”). Production needs a **cleanup stage** after the fidelity draft so families read a clean chapter without raw markers.

---

## Failure modes we will keep as regression tests

1. **Sentence deletion** after a correct guess (pass 1) → R1  
2. **Unmarked discontinuity** (pass 1) → R2  
3. **Dialect smoothing** (pass 1) → keep-endings rule  
4. **ASR omission** of a real spoken clause → ASR QA checklist (not blamed on Grok)  
5. **Over-marking / raw fidelity draft ≠ publishable chapter** → separate polish stage  

---

## What this does *not* claim

- Not Pilot #1 / not a real relative  
- Not production scheduling, telephony, or museum generator  
- Not “Grok never fails” — the opposite: failures are the product asset  

Raw request/response JSON can be added under `fidelity-eval/raw/` when the builder approves publishing those blobs (still fictional content only).
