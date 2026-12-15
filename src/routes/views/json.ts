// Split pretty-printed JSON into keys, strings and numbers so each gets its Figma color; punctuation stays plain.
export function jsonTokens(value: unknown) {
  const text = JSON.stringify(value, null, 2);
  const out: { k?: 'key' | 'string' | 'number'; v: string }[] = [];
  const re = /("(?:\\.|[^"\\])*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|(true|false|null)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push({ v: text.slice(last, m.index) });
    if (m[1]) { out.push({ k: m[2] ? 'key' : 'string', v: m[1] }); if (m[2]) out.push({ v: m[2] }); }
    else out.push({ k: 'number', v: m[0] });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ v: text.slice(last) });
  return out;
}
