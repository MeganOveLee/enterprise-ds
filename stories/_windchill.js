// Windchill OOTB를 골랐을 때 예시 글자를 Windchill 화면의 이름으로 바꾼다. 모양 · 클래스는 그대로 두고 글자만 바꾼다
// pairs: [[찾을 말, 바꿀 말], ...]. 찾을 말은 글자 그대로이거나 정규식. '>저장<'처럼 꺾쇠로 감싸면 그 말만 든 글자에만 맞춘다
export const isOotb = (ctx) => !!ctx && !!ctx.globals && ctx.globals.brand === 'ootb';
const one = (t, a, b, whole) => (a instanceof RegExp ? t.replace(a, b)
  : whole ? (t.trim() === a.slice(1, -1) ? t.replace(a.slice(1, -1), b.slice(1, -1)) : t)
  : t.split(a).join(b));
const isWhole = (a) => typeof a === 'string' && a.startsWith('>') && a.endsWith('<');
const ATTRS = ['aria-label', 'placeholder', 'title', 'value'];
// outlineChips: Windchill 표는 줄마다 바탕이 달라 상태 칩에 테두리(.status-chip--outlined)를 붙인다
export const windchill = (pairs, { outlineChips = false } = {}) => {
  const chipCode = (t) => (outlineChips ? t.replace(/class="status-chip (?![^"]*status-chip--outlined)([^"]*)"/g, 'class="status-chip $1 status-chip--outlined"') : t);
  const inCode = (t) => chipCode(pairs.reduce((s, [a, b]) => (a instanceof RegExp ? s.replace(a, b) : s.split(a).join(b)), t));
  const inText = (t) => pairs.reduce((s, [a, b]) => one(s, a, b, isWhole(a)), t);
  const inNode = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) { const v = inText(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
    root.querySelectorAll('*').forEach((el) => {
      Array.from(el.attributes).forEach(({ name, value }) => {   // 화면에 보이거나 읽히는 속성과, 스크립트가 글자로 쓰는 data-* 속성
        if (!ATTRS.includes(name) && !name.startsWith('data-')) return;
        const v = inText(value); if (v !== value) el.setAttribute(name, v);
      });
      if ((el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && el.value) { const v = inText(el.value); if (v !== el.value) el.value = v; }
    });
    if (outlineChips) root.querySelectorAll('.status-chip:not(.status-chip--outlined)').forEach((c) => c.classList.add('status-chip--outlined'));
    return root;
  };
  return {
    swap: (ctx, out) => (isOotb(ctx) ? inCode(out) : out),
    // 문서 전체에 건다: export default { decorators: [w.decorator], parameters: { docs: { source: { transform: w.transform } } } }
    decorator: (story, ctx) => {
      const out = story();
      if (!isOotb(ctx)) return out;
      if (typeof out === 'string') { const box = document.createElement('div'); box.style.display = 'contents'; box.innerHTML = out; return inNode(box); }
      return inNode(out);
    },
    transform: (code, ctx) => (isOotb(ctx) ? inCode(code) : code),
  };
};
