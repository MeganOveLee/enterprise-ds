// 치수선: 실제 컴포넌트 위에 여백을 색으로 칠하고 선과 숫자를 붙인다. 숫자는 화면에 그려진 결과에서 잰다.
// 모양 근거: Carbon 「Button structure · sizes」, Material 3 「Buttons measurements」, Fluent 2 「Layout」
const STYLE = `
.dm { --dm-line: var(--purple-600); --dm-zone: color-mix(in srgb, var(--purple-500) 28%, transparent);
      position: relative; display: inline-block; vertical-align: middle; font-size: var(--body-md); }
body.dark-mode .dm { --dm-line: var(--purple-300); }
.dm--x { padding-top: 26px; }
.dm--y { padding-right: 44px; }
.dm__mark { position: absolute; pointer-events: none; }
.dm__zone { background: var(--dm-zone); }
.dm__line { background: var(--dm-line); }
.dm__line::before, .dm__line::after { content: ''; position: absolute; background: var(--dm-line); }
.dm__line--x { height: 1px; }
.dm__line--x::before, .dm__line--x::after { width: 1px; height: 7px; top: -3px; }
.dm__line--x::before { left: 0; } .dm__line--x::after { right: 0; }
.dm__line--y { width: 1px; }
.dm__line--y::before, .dm__line--y::after { width: 7px; height: 1px; left: -3px; }
.dm__line--y::before { top: 0; } .dm__line--y::after { bottom: 0; }
.dm__num { color: var(--dm-line); font-size: var(--body-sm); line-height: 1; font-weight: var(--font-weight-semibold); font-variant-numeric: tabular-nums; }
.dm__num--x { transform: translateX(-50%); }
.dm__num--y { transform: translateY(-50%); }
.dm-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px; }
.dm-row > .dm-row__sample { flex: 0 0 240px; }
.dm-stack { display: flex; flex-direction: column; align-items: flex-start; }
.dm-field { display: flex; flex-direction: column; gap: 6px; width: 160px; }
.dm-field > span { font-size: var(--body-sm); }
.dm .card, .dm .empty { width: 180px; margin: 0; }
.dm-block { width: 160px; height: 24px; background: var(--color-bg-muted); border: 1px solid var(--color-border-base); }
`;
const ensureStyle = () => {
  if (document.getElementById('dm-style')) return;
  const s = document.createElement('style');
  s.id = 'dm-style'; s.textContent = STYLE; document.head.appendChild(s);
};

const box = (el) => el.getBoundingClientRect();
/** 글자만의 자리: 버튼 안쪽 여백은 글자 끝까지 잰다 */
export const textBox = (el) => {
  const r = document.createRange();
  r.selectNodeContents([...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).pop() || el);
  return r.getBoundingClientRect();
};
/** 두 자리 사이 · 안쪽 여백 · 전체 높이를 재는 도우미 */
export const between = (a, b, axis) => (axis === 'x'
  ? { axis, x: a.right, y: Math.min(a.top, b.top), w: b.left - a.right, h: Math.max(a.bottom, b.bottom) - Math.min(a.top, b.top) }
  : { axis, x: Math.min(a.left, b.left), y: a.bottom, w: Math.max(a.right, b.right) - Math.min(a.left, b.left), h: b.top - a.bottom });
export const height = (el) => { const r = box(el); return { axis: 'y', x: r.left, y: r.top, w: r.width, h: r.height, line: true }; };
export { box };

/** root 안의 [data-dm] 마다 marks[이름](상자) 이 돌려준 자리에 치수선을 그리고, 같은 행의 [data-dm-val] 에 값을 적는다 */
export function drawDims(root, marks) {
  ensureStyle();
  const draw = (dm) => {
    dm.querySelectorAll('.dm__mark').forEach((m) => m.remove());
    const o = box(dm);
    if (!o.width) return;
    let value;
    const add = (cls, css, text = '') => {
      const m = document.createElement('span');
      m.className = 'dm__mark ' + cls; m.textContent = text; m.setAttribute('aria-hidden', 'true');
      Object.entries(css).forEach(([k, v]) => { m.style[k] = v + 'px'; });
      dm.appendChild(m);
    };
    marks[dm.dataset.dm](dm).forEach((z) => {
      const x = z.x - o.left; const y = z.y - o.top;
      const size = Math.round((z.axis === 'x' ? z.w : z.h) * 10) / 10;
      value = size;
      if (!z.line) add('dm__zone', { left: x, top: y, width: z.w, height: z.h });
      if (z.axis === 'x') {
        add('dm__line dm__line--x', { left: x, top: y - 8, width: z.w });
        add('dm__num dm__num--x', { left: x + z.w / 2, top: y - 25 }, size);
      } else {
        add('dm__line dm__line--y', { left: x + z.w + 10, top: y, height: z.h });
        add('dm__num dm__num--y', { left: x + z.w + 20, top: y + z.h / 2 }, size);
      }
    });
    const out = dm.closest('.fd-item')?.querySelector('[data-dm-val]');
    if (out) out.textContent = value + 'px';
  };
  root.querySelectorAll('[data-dm]').forEach((dm) => {
    // 글꼴이 늦게 오거나 창 폭이 바뀌면 다시 잰다
    new ResizeObserver(() => draw(dm)).observe(dm);
  });
  document.fonts?.ready.then(() => root.querySelectorAll('[data-dm]').forEach(draw));
  return root;
}
