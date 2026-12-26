// 시작하기의 코드 상자: 파일 이름 · 복사 · 줄 번호. 모양은 .storybook/preview-head.html 의 .ds-code
// 색은 화면에 쓰는 코드(HTML · XAML · CSS) 세 가지만 가볍게 나눈다. 예시 카드의 「코드 · CSS」는 스토리북 Source 를 그대로 쓴다
import React from 'react';

const h = React.createElement;
const part = (t, text, key) => h('span', { 'data-t': t, key }, text);

const css = (line) => {
  const note = line.match(/^(\s*)(\/\*.*\*\/)$/);
  if (note) return [note[1], part('comment', note[2], 'c')];
  const decl = line.match(/^(\s+)([\w-]+|--\{.*?\})(: )var\((--[\w-]+)\)(;)$/);
  if (decl) return [decl[1], part('name', decl[2], 'n'), decl[3], part('fn', 'var', 'f'), '(', part('name', decl[4], 'v'), ')' + decl[5]];
  const rule = line.match(/^(.*?)( \{)$/);
  return rule ? [part('selector', rule[1], 's'), rule[2]] : [line];
};
const markup = (line) => {
  const out = [];
  let pos = 0;
  for (const m of line.matchAll(/<!--.*?-->|<\/?[\w.]+(?:\s+[\w:.-]+="[^"]*")*\s*\/?>/g)) {
    if (m.index > pos) out.push(line.slice(pos, m.index));
    pos = m.index + m[0].length;
    if (m[0].startsWith('<!--')) { out.push(part('comment', m[0], m.index)); continue; }
    const [, open, tag, attrs, close] = m[0].match(/^(<\/?)([\w.]+)(.*?)(\/?>)$/);
    out.push(part('mark', open, m.index + 'o'), part('tag', tag, m.index + 't'));
    attrs.split(/([\w:.-]+="[^"]*")/).forEach((a, i) => {
      const eq = a.indexOf('=');
      if (eq < 0) { if (a) out.push(a); return; }
      out.push(part('name', a.slice(0, eq), m.index + 'n' + i), '=', part('value', a.slice(eq + 1), m.index + 'v' + i));
    });
    out.push(part('mark', close, m.index + 'c'));
  }
  if (pos < line.length) out.push(line.slice(pos));
  return out;
};
// added = 새로 더한 글자: 그 글자에만 옅은 바탕을 깐다
const withAdded = (nodes, added) => !added ? nodes : nodes.map((n) => {
  if (!n.props || typeof n.props.children !== 'string' || !n.props.children.includes(added)) return n;
  const [a, ...rest] = n.props.children.split(added);
  return React.cloneElement(n, null, a, h('mark', null, added), rest.join(added));
});

export const CodeBox = ({ name, code, lang = 'html', added }) => {
  const [done, setDone] = React.useState(false);
  const copy = () => navigator.clipboard.writeText(code).then(() => { setDone(true); setTimeout(() => setDone(false), 1600); });
  return h('div', { className: 'ds-code' },
    h('div', { className: 'ds-code__bar' }, h('b', null, name),
      h('button', { type: 'button', className: 'ds-code__copy', onClick: copy, 'aria-live': 'polite', 'aria-label': name + (done ? ' 복사됨' : ' 복사') }, done ? '복사됨' : '복사')),
    h('pre', null, code.split('\n').map((line, i) =>
      h('span', { className: 'ds-code__line', 'data-n': i + 1, key: i }, withAdded(lang === 'css' ? css(line) : markup(line), added)))));
};
