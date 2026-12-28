# fidelity-check

Finds the sentences in a life-story draft that the speaker never said.

AI drafts of oral history go wrong in three ways: they add a detail, they drop a line, or they polish the voice until the family no longer recognises it. This tool compares a draft with its transcript and lists all three.

```
export XAI_API_KEY=...
node check.mjs samples/osunrye-transcript.txt samples/planted-draft.txt \
  --expected samples/planted-expected.json --json run.json
```

Needs Node 20 or later. No packages to install. Set `XAI_MODEL` to try another model; the default is `grok-4.7`.

## How it works

1. Grok gets the numbered transcript and draft and returns a verdict for every draft line, using structured output. It must quote the transcript line that supports it.
2. The script then checks each quote itself. If the quote is not in the line Grok pointed to, the draft line is marked `unverified`, even when Grok called it supported.
3. It exits with 1 when any line needs a human, so it can block a chapter from going to print.

## Sample

The speaker, Oh Sun-rye, is fictional. `planted-draft.txt` has 14 lines, and 5 of them were made up on purpose: a school, a wedding year, a night of crying, a swapped job history and a deathbed thank-you. The answer key is in `planted-expected.json`.

## Status

The offline tests pass (`node --test`). They use a fake API reply. **A scored run against the live Grok API has not been published yet.** Results, including misses and false alarms, will go in this folder.

## Limits

- It checks a draft against the transcript, not the recording. If speech recognition missed a sentence, this tool cannot know.
- A quote that exists can still be weak evidence. A person should read every chapter with the speaker or family.
- One fictional Korean sample is not a benchmark. More speakers, dialects and languages are needed.
