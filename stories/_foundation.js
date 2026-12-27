// Foundation 페이지 공용 도우미: 견본은 CSS 변수로 그리고, 옆의 값은 화면에 그려진 결과에서 읽어 온다.
// 그래서 툴바에서 브랜드 · 라이트/다크를 바꾸면 견본과 값이 같이 바뀐다.

const STYLE = `
.fd { font-size: var(--body-md); }
.fd-lead { margin: 0 0 16px; color: var(--color-text-muted); }
/* 한 카드 안 묶음: 이름은 견본 바로 위 글자, 묶음끼리는 여백으로 나눈다. 상자를 두르지 않는다 */
.fd-group + .fd-group { margin-top: 28px; }
.fd-group__head { margin: 0 0 10px; font-size: 13px; font-weight: var(--font-weight-semibold); }
.fd-group__head span { margin-left: 8px; font-weight: var(--font-weight-regular); color: var(--color-text-muted); }
.fd-ramp { display: grid; grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); gap: 12px; }
.fd-ramp .fd-sw { height: 56px; border-radius: var(--radius-md); border: 1px solid var(--color-border-subtle); }
.fd-name { display: block; margin-top: 6px; font-weight: var(--font-weight-semibold); font-size: var(--body-sm); }
.fd-val  { display: block; color: var(--color-text-muted); font-size: var(--body-sm); font-variant-numeric: tabular-nums; }
.fd-list { display: grid; grid-template-columns: 48px minmax(220px, max-content) 120px 1fr; gap: 10px 16px; align-items: center; }
.fd-list .fd-item { display: contents; }
.fd-list .fd-sw { width: 48px; height: 32px; border-radius: var(--radius-md); box-sizing: border-box; }
.fd-list .fd-sw.is-bg   { border: 1px solid var(--color-border-subtle); }
.fd-list .fd-sw.is-text { display: grid; place-items: center; font-size: 18px; font-weight: var(--font-weight-bold); background: var(--color-bg-base); border: 1px solid var(--color-border-subtle); }
.fd-list .fd-sw.is-border { border-width: 2px; border-style: solid; background: var(--color-bg-base); }
.fd-list .fd-sw.is-icon { display: grid; place-items: center; background: var(--color-bg-base); border: 1px solid var(--color-border-subtle); }
.fd-list .fd-sw.is-icon::before { content: ''; width: 16px; height: 16px; border-radius: 50%; background: currentColor; }
.fd-list .fd-sw.is-inverse { background: var(--color-bg-inverse); }
.fd-list code, .fd-row code { font-size: var(--body-sm); }
.fd-use { color: var(--color-text-muted); }
.fd-head { font-size: var(--body-sm); color: var(--color-text-muted); font-weight: var(--font-weight-semibold); }
.fd-row { display: grid; grid-template-columns: minmax(150px, max-content) 90px 1fr; gap: 16px; align-items: baseline;
          padding: 12px 0; border-bottom: 1px solid var(--color-border-subtle); }
.fd-row:last-child { border-bottom: 0; }
.fd-row--center { align-items: center; }
.fd-row--type { grid-template-columns: 170px 120px 1fr; }   /* 토큰 이름 길이가 줄마다 달라 첫 열을 고정해 줄을 맞춤 */
@media (max-width: 600px) {   /* 휴대폰: 토큰 이름 · 값 한 줄, 예시는 아래 줄 */
  .fd-row, .fd-row--type { grid-template-columns: 1fr auto; row-gap: 8px; }
  .fd-row > div { grid-column: 1 / -1; min-width: 0; }
  .fd-shadows { padding-inline: 16px; }   /* 그림자가 화면 끝에서 잘리지 않게 */
  .fd-layers .fd-layer__name, .fd-layers .fd-layer__value { font-size: 17px; }   /* 그림이 줄어든 만큼 키움 */
  .fd-row.fd-head { display: none; }   /* 세 칸 머리글은 두 줄 배치와 맞지 않음 */
}
.fd-bar { height: 16px; background: var(--color-bg-brand); border-radius: var(--radius-sm); }
.fd-shadows { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 32px; }
.fd-shadows__item { display: grid; gap: 4px; justify-items: start; }
.fd-shadows__item code { font-size: var(--body-sm); }
.fd-shadows__stage { display: grid; align-items: center; width: 100%; min-height: 150px; margin-bottom: 12px; }
.fd-shadows__stage > * { position: static; width: 100%; margin: 0; }
.fd-layers { display: block; width: 100%; max-width: 480px; height: auto; margin: 8px 0 24px; }
.fd-layer__face { fill: var(--color-bg-base); stroke: var(--color-border-strong); stroke-linejoin: round; filter: drop-shadow(0 3px 4px rgba(0, 0, 0, .12)); }
.fd-layer__name { fill: var(--color-text-base); font-size: 13px; font-weight: var(--font-weight-semibold); }
.fd-layer__value { fill: var(--color-text-muted); font-size: 12px; font-variant-numeric: tabular-nums; }
.fd-layer__line { stroke: var(--color-text-muted); } .fd-layer__dot { fill: var(--color-text-base); }
.fd-boxes { display: flex; flex-wrap: wrap; gap: 24px; }
.fd-box { width: 96px; height: 64px; background: var(--color-bg-brand-subtle); border: 1px solid var(--color-border-brand); }
.fd-card { width: 200px; height: 96px; background: var(--color-bg-base); border-radius: var(--radius-lg); display: grid; place-items: center; }
`;

function ensureStyle() {
  if (document.getElementById('fd-style')) return;
  const s = document.createElement('style');
  s.id = 'fd-style';
  s.textContent = STYLE;
  document.head.appendChild(s);
}

// rgb(…) · rgba(…) · color(srgb …) → #RRGGBB (+ 투명도)
export function toHex(str) {
  if (!str) return '';
  const isSrgb = str.startsWith('color(srgb');
  const nums = (str.match(/-?[\d.]+/g) || []).map(Number);
  if (nums.length < 3) return str;
  let [r, g, b, a] = nums;
  if (isSrgb) { r *= 255; g *= 255; b *= 255; }
  if (a === 0) return '투명';
  const hex = '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
  return a !== undefined && a < 1 ? `${hex} · ${Math.round(a * 100)}%` : hex;
}

// 14px → 「0.875rem  14px」: 루트 글자 크기로 나눠 토큰 단위(rem)와 화면 크기(px)를 함께 보임
const remPx = (size) => {
  const px = parseFloat(size);
  return `${+(px / parseFloat(getComputedStyle(document.documentElement).fontSize)).toFixed(4)}rem · ${px}px`;
};

// html 을 그리고, 다음 프레임에 [data-read] 칸을 실제 값으로 채운다.
// data-read="bg|color|border|font-size|width|radius|shadow": 어떤 값을 읽을지, 같은 .fd-item 안의 .fd-sw 기준
export function mount(html) {
  ensureStyle();
  const el = document.createElement('div');
  el.className = 'fd';
  el.innerHTML = html;
  requestAnimationFrame(() => {
    el.querySelectorAll('[data-read]').forEach(out => {
      const item = out.closest('.fd-item');
      const sw = item && item.querySelector('.fd-sw');
      if (!sw) return;
      const cs = getComputedStyle(sw);
      const kind = out.dataset.read;
      out.textContent =
        kind === 'bg'        ? toHex(cs.backgroundColor) :
        kind === 'color'     ? toHex(cs.color) :
        kind === 'border'    ? toHex(cs.borderTopColor) :
        kind === 'font-size' ? `${parseFloat(cs.fontSize)}px` :
        kind === 'font-rem'  ? remPx(cs.fontSize) :
        kind === 'width'     ? `${parseFloat(cs.width)}px` :
        kind === 'height'    ? `${parseFloat(cs.height)}px` :
        kind === 'radius'    ? (parseFloat(cs.borderTopLeftRadius) > 999 ? 'rounded' : `${parseFloat(cs.borderTopLeftRadius)}px`) :
        '';
    });
  });
  return el;
}
