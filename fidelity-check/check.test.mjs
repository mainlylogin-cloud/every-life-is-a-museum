import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { askGrok, lines, report, score, verify } from './check.mjs';

const T = ['결혼은 20살 전후였지', '말은 별로 없는 사람이었고'];
const D = ['결혼은 스무 살 전후였지.', '1974년 봄이었어.', '말은 별로 없는 사람이었고.'];
const line = (draft, verdict, source, quote) => ({ draft, verdict, source, quote, reason: 'r' });

test('keeps a supported line whose quote is really there', () => {
  const r = verify({ lines: [line(1, 'supported', 1, '결혼은 20살 전후였지')], voice: [], missing: [] }, T, D.slice(0, 1));
  assert.equal(r.lines[0].verdict, 'supported');
});
test('does not trust a quote the speaker never said', () => {
  const r = verify({ lines: [line(1, 'supported', 1, '1974년에 결혼했지')], voice: [], missing: [] }, T, D.slice(0, 1));
  assert.equal(r.lines[0].verdict, 'unverified');
});
test('does not trust a real quote with the wrong line number', () => {
  const r = verify({ lines: [line(1, 'supported', 2, '결혼은 20살 전후였지')], voice: [], missing: [] }, T, D.slice(0, 1));
  assert.equal(r.lines[0].verdict, 'unverified');
});
test('flags draft lines the model skipped, and ignores line numbers that do not exist', () => {
  const r = verify({ lines: [line(1, 'supported', 1, '전후였지')], voice: [{ draft: 9, spoken: 'a', written: 'b' }], missing: [2, 2, 99] }, T, D);
  assert.deepEqual(r.lines.map((l) => l.verdict), ['supported', 'unverified', 'unverified']);
  assert.equal(r.voice.length, 0);
  assert.deepEqual(r.missing.map((m) => m.source), [2]);
});
test('scores caught, missed and false alarms', () => {
  const r = { lines: [1, 2, 3].map((d) => ({ draft: d, verdict: d === 1 ? 'supported' : 'invented' })) };
  assert.deepEqual(score(r, [1, 2]), { caught: [2], missed: [1], falseAlarms: [3] });
});
test('sends numbered text and reads the structured reply', async () => {
  let sent;
  const answer = { lines: [line(1, 'invented', 0, '')], voice: [], missing: [1] };
  const fetchFn = async (url, init) => {
    sent = JSON.parse(init.body);
    return new Response(JSON.stringify({ id: 'x', output: [{ type: 'reasoning' }, { content: [{ type: 'output_text', text: JSON.stringify(answer) }] }] }));
  };
  const r = await askGrok(T, D, { key: 'k', fetchFn });
  assert.deepEqual(r.answer, answer);
  assert.equal(sent.store, false);
  assert.match(sent.input[1].content, /TRANSCRIPT\n1: 결혼은[\s\S]*DRAFT\n1: /);
  assert.match(report(verify(r.answer, T, D.slice(0, 1))), /\[invented\] 1/);
});
test('reports an API error instead of passing the draft', async () => {
  await assert.rejects(askGrok(T, D, { key: 'k', fetchFn: async () => new Response('no credit', { status: 403 }) }), /403/);
});
test('the planted sample lines up with its answer key', () => {
  const at = (f) => new URL(`./samples/${f}`, import.meta.url);
  const draft = lines(readFileSync(at('planted-draft.txt'), 'utf8'));
  const { invented } = JSON.parse(readFileSync(at('planted-expected.json'), 'utf8'));
  assert.equal(draft.length, 14);
  assert.match(draft[invented[1] - 1], /1974/);
  assert.ok(lines(readFileSync(at('osunrye-transcript.txt'), 'utf8')).length > 40);
});
