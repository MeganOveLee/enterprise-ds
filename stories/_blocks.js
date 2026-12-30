// 문서(MDX) 블록: 페이지 머리 · 섹션 · 예시 카드. 모양은 .storybook/preview-head.html 의 .ds-* 규칙
// 카드 = 머리(제목 · 설명) + 미리보기(스토리) + 「코드 · CSS」 한 줄(접힘). 제목이 없으면 머리를 그리지 않는다
import React from 'react';
import { Story, Source, useOf } from '@storybook/addon-docs/blocks';
import { addons } from 'storybook/preview-api';
import componentsCss from '../css/components.css?raw';
import mobilityBlocksCss from '../css/blocks/mobility.css?raw';
import assistantBlocksCss from '../css/blocks/assistant.css?raw';

const h = React.createElement;

// 제품 클래스(theme-*)는 스토리가 그려질 때 붙는다. 지금 제품에서 보이는 카드가 하나도 없으면 붙일 스토리가 없으므로, 머리가 대신 붙인다
const useThemeWithoutStory = () => React.useEffect(() => {
  const apply = (brand, mode) => {
    if (document.querySelector('.ds-card')) return;
    ['mobility', 'ootb', 'assistant'].forEach((b) => document.documentElement.classList.toggle('theme-' + b, brand === b));
    document.body.classList.toggle('dark-mode', mode === 'dark');
  };
  const channel = addons.getChannel();
  const last = channel.last('globalsUpdated');   // 위쪽 메뉴에서 바꾼 값이 있으면 주소보다 먼저
  const url = Object.fromEntries((new URLSearchParams(window.location.search).get('globals') || '').split(';').filter(Boolean).map((x) => x.split(':')));
  const now = last && last[0] ? last[0].globals : url;
  if (now.brand) apply(now.brand, now.mode);
  const onGlobals = ({ globals }) => apply(globals.brand, globals.mode);
  channel.on('globalsUpdated', onGlobals);
  return () => channel.off('globalsUpdated', onGlobals);
}, []);
// 오른쪽 목차: 지금 제품에서 보이는 제목(h2 · h3)을 모은다. 미리보기 안 제목은 뺀다
// 목차 자리는 문서 틀이 오른쪽에 비워 둔다(preview-head.html 의 .sbdocs-wrapper). 창이 좁아 숨기는 것도 거기서 한다
const TOC_GAP = 32;
const Toc = () => {
  const ref = React.useRef(null);
  const [items, setItems] = React.useState([]);
  const [on, setOn] = React.useState(0);
  const [left, setLeft] = React.useState(null);
  React.useEffect(() => {
    const page = ref.current && ref.current.closest('.ds-page');
    if (!page) return undefined;
    let raf = 0;
    const heads = () => [...page.querySelectorAll('.ds-sec__head > h2, .ds-card__title')].filter((e) => e.offsetParent);
    const read = () => {
      raf = 0;
      const next = heads().map((e) => ({ text: e.firstChild ? e.firstChild.textContent : '', sub: e.tagName === 'H3' }));
      setItems((old) => (JSON.stringify(old) === JSON.stringify(next) ? old : next));
      const r = page.getBoundingClientRect();
      setLeft(r.right + TOC_GAP);
      const tops = heads().map((e) => e.getBoundingClientRect().top);
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setOn(end ? tops.length - 1 : Math.max(0, tops.filter((t) => t < 120).length - 1));
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(read); };
    const mo = new MutationObserver(ask);
    mo.observe(page, { childList: true, subtree: true });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('scroll', ask, { passive: true }); window.addEventListener('resize', ask);
    ask();
    return () => { mo.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, []);
  const go = (i) => {
    const page = ref.current.closest('.ds-page');
    const e = [...page.querySelectorAll('.ds-sec__head > h2, .ds-card__title')].filter((x) => x.offsetParent)[i];
    if (!e) return;
    e.setAttribute('tabindex', '-1'); e.focus({ preventScroll: true });
    window.scrollTo({ top: e.getBoundingClientRect().top + window.scrollY - 48, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return h('nav', { ref, className: 'ds-toc' + (items.length < 3 ? ' ds-toc--none' : ''), 'aria-label': '목차', hidden: left === null || items.length < 3, style: { left: left || 0 } },
    h('p', { className: 'ds-toc__title' }, '목차'),
    h('ul', null, items.map((t, i) => h('li', { key: i }, h('button', { type: 'button', className: 'ds-toc__item' + (t.sub ? ' ds-toc__item--sub' : ''), 'aria-current': i === on ? 'true' : undefined, onClick: () => go(i) }, t.text)))));
};
export const PageHead = ({ eyebrow, title, lead, children }) => {
  useThemeWithoutStory();
  return h('header', { className: 'ds-head' },
    eyebrow ? h('p', { className: 'ds-eyebrow' }, eyebrow) : null,
    h('h1', null, title),
    lead ? h('p', { className: 'ds-lead' }, lead) : null,
    children,
    h(Toc));
};

// 제목 옆 영어 라벨(en)은 그리지 않는다: 제목을 영어로 되풀이하는 부연 설명이라서. mdx의 en 속성은 남겨 둔다
// 제품별 문서: 앱에 없는 부품은 그 제품 문서에서 뺀다. Section · Card 는 brands, 표의 행은 .ds-not-llm · .ds-only-llm · .ds-only-default · .ds-only-ootb, 예시를 내린 줄은 .ds-no-example
const LeadContext = React.createContext(false);
export const PLM = ['default', 'ootb'];
export const LLM = ['assistant'];
export const Section = ({ title, desc, brands, children }) => {
  const brand = useBrand();
  if (brands && !brands.includes(brand)) return null;
  // 제목 없는 섹션 = 문서 맨 앞 예시. 페이지 제목이 이미 있어 「예시」 같은 제목을 두지 않고, 카드 제목이 섹션 제목(h2)이 된다
  return h('section', { className: 'ds-sec' + (title ? '' : ' ds-sec--lead') },
    title || desc ? h('header', { className: 'ds-sec__head' },
      title ? h('h2', null, title) : null,
      desc ? h('p', { className: 'ds-sec__desc' }, desc) : null) : null,
    h('div', { className: 'ds-sec__body' }, h(LeadContext.Provider, { value: !title }, children)));
};

// 고르는 기준 · 제품별 적용 방법: 자기 것 하나만 골라 읽는 두 ~ 네 개를 가로로 나란히 둔다. 비교할 줄이 셋을 넘으면 표를 쓴다
// Pick title = 이름, 글 = 언제 쓰나, label · value = 아래 붙는 한 줄(「브랜드 기본」 등), art = 이름 위 그림(45 × 45)
export const Picks = ({ children }) => {
  const n = React.Children.toArray(children).filter(React.isValidElement).length;
  return h('div', { className: 'ds-pick' + (n === 3 ? '' : ' ds-pick--' + n) }, children);
};
export const Pick = ({ title, label, value, art, children }) =>
  h('div', null,
    art ? h('img', { className: 'ds-pick__art', src: art, alt: '', width: 45, height: 45 }) : null,
    h('h4', null, title),
    h('p', null, children),
    label ? h('p', { className: 'ds-pick__fact' }, h('span', null, label), value) : null);

// 탭: 고른 제품의 내용만 보인다. items = [{ id, title, icon(SVG 안쪽 모양), viewBox }], 자식은 items 와 같은 순서. ← → · Home · End 로 옮긴다
export const Tabs = ({ label, items, children }) => {
  const [on, setOn] = React.useState(0);
  const refs = React.useRef([]);
  const panels = React.Children.toArray(children).filter(React.isValidElement);
  const onKey = (e) => {
    const last = items.length - 1;
    const next = { ArrowRight: on === last ? 0 : on + 1, ArrowLeft: on === 0 ? last : on - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault(); setOn(next); refs.current[next].focus();
  };
  return h('div', { className: 'ds-tabs' },
    h('div', { className: 'ds-tabs__list', role: 'tablist', 'aria-label': label, onKeyDown: onKey },
      items.map((t, i) => h('button', { key: t.id, type: 'button', role: 'tab', id: 'tab-' + t.id, className: 'ds-tabs__tab',
        'aria-selected': i === on, 'aria-controls': 'panel-' + t.id, tabIndex: i === on ? 0 : -1,
        ref: (el) => { refs.current[i] = el; }, onClick: () => setOn(i) },
      h('svg', { viewBox: t.viewBox, fill: 'currentColor', 'aria-hidden': true, dangerouslySetInnerHTML: { __html: t.icon } }), t.title))),
    items.map((t, i) => h('div', { key: t.id, className: 'ds-tabs__panel', role: 'tabpanel', id: 'panel-' + t.id, 'aria-labelledby': 'tab-' + t.id, hidden: i !== on }, panels[i])));
};

// 접는 예시: 한 줄 제목만 보이고 눌러야 펼쳐진다(처음엔 닫힘). 안에는 설명 + 카드(제목 없는 Card)를 둔다
export const Fold = ({ title, desc, children }) =>
  h('details', { className: 'ds-fold' },
    h('summary', { className: 'ds-fold__sum' }, h('span', { className: 'ds-fold__title' }, title)),
    h('div', { className: 'ds-fold__body' },
      desc ? h('p', { className: 'ds-card__desc ds-fold__desc' }, desc) : null,
      children));

// tag = 제목 옆 표시(「추천」), basis = 시안 근거 한 줄(디자인 필수 가이드 7장)
// why = 「추천」 카드에서 추천하는 이유: 굵은 소제목과 글(.ds-card__why)
// title = 글자 하나, 또는 제품마다 다르면 { default, ootb, assistant }
// brands = 이 카드를 보일 브랜드(예: ['ootb']). 다른 브랜드를 고르면 카드를 그리지 않는다: 그 브랜드에서 뜻이 없는 시안
const useBrand = () => {
  const [b, setB] = React.useState(() => readGlobals().brand);
  React.useEffect(() => {   // 브랜드 = <html class="theme-*">: 스토리가 그려질 때 붙으므로 클래스 바뀜을 지켜본다
    const mo = new MutationObserver(() => setB(readGlobals().brand));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    setB(readGlobals().brand);
    return () => mo.disconnect();
  }, []);
  return b;
};
// 「이 예시가 쓰는 CSS」: 미리보기에 그려진 클래스가 쓰는 규칙만 components.css · blocks/mobility.css 에서 골라 보인다.
// 선택자 하나에 든 클래스가 모두 미리보기에 있을 때만 고른다(.tab.is-active 는 .tab 이 있을 때만). 열 때 한 번 계산
const CSS_SHEETS = (() => {
  const out = [];
  [['css/components.css', componentsCss], ['css/blocks/mobility.css', mobilityBlocksCss], ['css/blocks/assistant.css', assistantBlocksCss]].forEach(([file, text]) => {
    try { const sh = new CSSStyleSheet(); sh.replaceSync(text); out.push([file, sh]); } catch (e) { /* 읽지 못하면 그 파일은 건너뜀 */ }
  });
  return out;
})();
const usesOnly = (selector, used) => selector.split(',').some((one) => {
  const cls = one.match(/\.[A-Za-z_][\w-]*/g);
  return cls && cls.every((c) => used.has(c.slice(1)));
});
const prettyRule = (text, pad) => text
  .replace(/\s*\{\s*/, ' {\n' + pad + '  ')
  .replace(/;\s*(?=[^}])/g, ';\n' + pad + '  ')
  .replace(/;?\s*\}\s*$/, ';\n' + pad + '}');
const pickRules = (rules, used, pad) => {
  const out = [];
  Array.from(rules).forEach((r) => {
    if (r.selectorText) { if (r.style.length && usesOnly(r.selectorText, used)) out.push(pad + prettyRule(r.cssText, pad)); return; }
    if (r.cssRules && r.conditionText !== undefined) {   // @media · @container · @supports: 안에서 고른 것이 있으면 감싸서
      const inner = pickRules(r.cssRules, used, pad + '  ');
      if (inner.length) out.push(pad + r.cssText.slice(0, r.cssText.indexOf('{')).trim() + ' {\n' + inner.join('\n') + '\n' + pad + '}');
    }
  });
  return out;
};
const CodeCss = ({ of, cardRef }) => {   // 「코드 · CSS」 한 줄: 펼치면 코드(HTML)와 이 예시가 쓰는 CSS가 함께 나온다
  const [code, setCode] = React.useState('');
  // 스토리가 코드를 직접 적어 둔 경우 스토리북은 transform 을 건너뛴다. 제품에 따라 예시 글자를 바꾸는 문서(_windchill.js)는 여기서 같은 변환을 건다
  const brand = useBrand();
  const src = (((useOf(of, ['story']).story || {}).parameters || {}).docs || {}).source || {};
  const swapped = src.code !== undefined && src.transform ? src.transform(src.code, { globals: { brand } }) : null;
  const onToggle = (e) => {
    if (!e.currentTarget.open || code) return;
    const root = cardRef.current && cardRef.current.querySelector('.ds-card__body');
    const used = new Set();
    if (root) root.querySelectorAll('[class]').forEach((el) => el.classList.forEach((c) => used.add(c)));
    const parts = CSS_SHEETS.map(([file, sh]) => {
      const rules = pickRules(sh.cssRules, used, '');
      return rules.length ? '/* ' + file + ' */\n' + rules.join('\n\n') : '';
    }).filter(Boolean);
    setCode(parts.length ? parts.join('\n\n') : '/* 이 예시는 컴포넌트 CSS 규칙을 쓰지 않습니다 */');
  };
  return h('details', { className: 'ds-card__code ds-card__code--css', onToggle }, h('summary', null, '코드 · CSS'),
    h('p', { className: 'ds-card__code-label' }, '코드'), swapped !== null && swapped !== src.code ? h(Source, { code: swapped, language: src.language || 'html' }) : h(Source, { of }),
    h('p', { className: 'ds-card__code-label' }, '이 예시가 쓰는 CSS'),
    code ? h(Source, { code, language: 'css' }) : null);
};
export const Card = ({ of, title: name, desc, tag, why, basis, brands, code = true, children }) => {
  const brand = useBrand();
  const ref = React.useRef(null);
  const lead = React.useContext(LeadContext);
  if (brands && !brands.includes(brand)) return null;
  const title = name && typeof name === 'object' ? name[brand] || name.default : name;
  return h('section', { className: 'ds-card', ref },
    title ? h('header', { className: 'ds-card__head' },
      h(lead ? 'h2' : 'h3', { className: 'ds-card__title' }, title, tag ? h('span', { className: 'ds-card__tag' }, tag) : null),
      desc ? h('p', { className: 'ds-card__desc' }, desc) : null,
      why ? h('p', { className: 'ds-card__why' }, h('span', { className: 'ds-card__why-head' }, '추천하는 이유'), why) : null,
      basis ? h('p', { className: 'ds-card__basis' }, h('b', null, '근거'), ' ', basis) : null) : null,
    of ? h('div', { className: 'ds-card__body' }, h(Story, { of })) : null,
    children ? h('div', { className: 'ds-card__extra' }, children) : null,
    of && code ? h(CodeCss, { of, cardRef: ref }) : null);
};

// 문서 안 도구 막대: 화면 맨 위 Storybook 도구 막대와 같은 모양 · 같은 아이콘 · 같은 글자 · 같은 열림 목록.
// 값 = 실제 막대에서 잰 것(버튼 28 · 안쪽 0 7 · 모서리 4 · 바탕 rgba(0,109,235,.07) · 글자 12 굵게 rgb(0,85,184) · 아이콘 14,
// 목록 180 · 안쪽 4 · 줄 32 · 모서리 6). 고르면 실제 막대 · 주소(URL)도 같이 바뀐다(updateGlobals)
// 소개 한 곳에만 둔다: 처음 온 사람에게 「여기를 눌러 보라」고 알리는 용도. 다른 문서는 맨 위 막대로 충분
// 막대 전체 = 맨 위 막대와 같은 줄: 왼쪽 격자 · 배경 · 윤곽선 아이콘, Figma · 구분선 · 브랜드 · 화면 모드, 오른쪽 끝 전체 화면. 폭은 미리보기 카드 전체
const FIGMA_URL = 'https://www.figma.com/design/99ff5JQYQPCdY3xRBWHHlO/?node-id=8111-5';
// 쓰는 기기 아이콘: Storybook 아이콘 browser · mobile 그대로(맨 위 막대 preview.js 와 같은 모양)
const DEVICE = {
  web: 'M.5 13.004a.5.5 0 01-.5-.5v-11a.5.5 0 01.5-.5h13a.5.5 0 01.5.5v11a.5.5 0 01-.5.5H.5zm.5-1v-8h12v8H1zm1-9.5a.5.5 0 11-1 0 .5.5 0 011 0zm2 0a.5.5 0 11-1 0 .5.5 0 011 0zm2 0a.5.5 0 11-1 0 .5.5 0 011 0z',
  mobile: 'M3 1.504a1.5 1.5 0 011.5-1.5h5a1.5 1.5 0 011.5 1.5v11a1.5 1.5 0 01-1.5 1.5h-5a1.5 1.5 0 01-1.5-1.5v-11zm1 10.5v-10h6v10H4z',
};
const ico = (d) => h('svg', { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': true }, h('path', { fillRule: 'evenodd', clipRule: 'evenodd', d, fill: 'currentColor' }));
const ICON = {   // Storybook 아이콘 paintbrush · mirror(.storybook/manager.js 도구 막대 아이콘과 같음)
  brand: 'M11.854.146a.5.5 0 00-.708 0L2.983 8.31a2.24 2.24 0 00-1.074.6C.677 10.14.24 11.902.085 12.997 0 13.6 0 14 0 14s.4 0 1.002-.085c1.095-.155 2.857-.592 4.089-1.824a2.24 2.24 0 00.6-1.074l8.163-8.163a.5.5 0 000-.708l-2-2zM5.6 9.692l.942-.942L5.25 7.457l-.942.943A2.242 2.242 0 015.6 9.692zm1.649-1.65L12.793 2.5 11.5 1.207 5.957 6.75 7.25 8.043zM4.384 9.617a1.25 1.25 0 010 1.768c-.767.766-1.832 1.185-2.78 1.403-.17.04-.335.072-.49.098.027-.154.06-.318.099-.49.219-.947.637-2.012 1.403-2.779a1.25 1.25 0 011.768 0z',
  mode: 'M1 1.504a.5.5 0 01.5-.5h11a.5.5 0 01.5.5v11a.5.5 0 01-.5.5h-11a.5.5 0 01-.5-.5v-11zm1 10.5h10v-10l-10 10z',
};
// 맨 위 막대의 나머지 버튼(격자 · 배경 · 윤곽선 · 전체 화면): 실제 막대에서 뽑은 Storybook 아이콘 그대로. 문서 안에서는 모양만(누르지 않음)
const DECO = {
  grid: ['M1 1.504a.5.5 0 01.5-.5H6a.5.5 0 01.5.5v4.5a.5.5 0 01-.5.5H1.5a.5.5 0 01-.5-.5v-4.5zm1 4v-3.5h3.5v3.5H2zM7.5 1.504a.5.5 0 01.5-.5h4.5a.5.5 0 01.5.5v4.5a.5.5 0 01-.5.5H8a.5.5 0 01-.5-.5v-4.5zm1 4v-3.5H12v3.5H8.5zM1.5 7.504a.5.5 0 00-.5.5v4.5a.5.5 0 00.5.5H6a.5.5 0 00.5-.5v-4.5a.5.5 0 00-.5-.5H1.5zm.5 1v3.5h3.5v-3.5H2zM7.5 8.004a.5.5 0 01.5-.5h4.5a.5.5 0 01.5.5v4.5a.5.5 0 01-.5.5H8a.5.5 0 01-.5-.5v-4.5zm1 4v-3.5H12v3.5H8.5z'],
  bg: ['M6.25 4.254a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0zm-.5 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z', 'M13 1.504v11a.5.5 0 01-.5.5h-11a.5.5 0 01-.5-.5v-11a.5.5 0 01.5-.5h11a.5.5 0 01.5.5zM2 9.297V2.004h10v5.293L9.854 5.15a.5.5 0 00-.708 0L6.5 7.797 5.354 6.65a.5.5 0 00-.708 0L2 9.297zM9.5 6.21l2.5 2.5v3.293H2V10.71l3-3 3.146 3.146a.5.5 0 00.708-.707L7.207 8.504 9.5 6.21z'],
  outline: ['M2 2.004v2H1v-2.5a.5.5 0 01.5-.5H4v1H2zM1 9.004v-4h1v4H1zM1 10.004v2.5a.5.5 0 00.5.5H4v-1H2v-2H1zM10 13.004h2.5a.5.5 0 00.5-.5v-2.5h-1v2h-2v1zM12 4.004h1v-2.5a.5.5 0 00-.5-.5H10v1h2v2zM9 12.004v1H5v-1h4zM9 1.004v1H5v-1h4zM13 9.004h-1v-4h1v4zM7 8.004a1 1 0 100-2 1 1 0 000 2z'],
  full: ['M1.5 1h2a.5.5 0 010 1h-.793l3.147 3.146a.5.5 0 11-.708.708L2 2.707V3.5a.5.5 0 01-1 0v-2a.5.5 0 01.5-.5zM10 1.5a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v2a.5.5 0 01-1 0v-.793L8.854 5.854a.5.5 0 11-.708-.708L11.293 2H10.5a.5.5 0 01-.5-.5zM12.5 10a.5.5 0 01.5.5v2a.5.5 0 01-.5.5h-2a.5.5 0 010-1h.793L8.146 8.854a.5.5 0 11.708-.708L12 11.293V10.5a.5.5 0 01.5-.5zM2 11.293V10.5a.5.5 0 00-1 0v2a.5.5 0 00.5.5h2a.5.5 0 000-1h-.793l3.147-3.146a.5.5 0 10-.708-.708L2 11.293z'],
};
const deco = (k) => h('span', { key: k, className: 'ds-tb__ico' }, h('svg', { width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none' }, DECO[k].map((d, i) => h('path', { key: i, fillRule: 'evenodd', clipRule: 'evenodd', d, fill: 'currentColor' }))));
const TOOLS = [   // 글자 = .storybook/manager.js 도구 막대와 같게(DS-ADR-055: 기기가 맨 앞, 브랜드 목록은 기기를 따름)
  { key: 'brand', label: '제품', byDevice: { web: [['default', 'PLM 웹 · Default'], ['ootb', 'Windchill · OOTB'], ['assistant', 'LLM 어시스턴트']] } },   // 모바일 앱(Mobility)은 닫아 둠
  { key: 'mode', label: '화면 모드', items: [['light', '라이트'], ['dark', '다크']] },
];
const BRAND_DEVICE = { default: 'web', ootb: 'web', assistant: 'web', mobility: 'mobile' };
const DEVICE_BRAND = { web: 'default', mobile: 'mobility' };
const readGlobals = () => {
  const c = document.documentElement.classList;
  const brand = c.contains('theme-mobility') ? 'mobility' : c.contains('theme-ootb') ? 'ootb' : c.contains('theme-assistant') ? 'assistant' : 'default';
  return { brand, device: BRAND_DEVICE[brand], mode: document.body.classList.contains('dark-mode') ? 'dark' : 'light' };   // 기기는 브랜드를 따라 늘 맞춰져 있다
};
let selSeq = 0;
// 처음 온 사람에게 「여기를 눌러 보세요」(:35 ④ 제안): 한 번 누르면 다시 안 보임(다시 그려져도 · 새로 열어도)
let hintSeen = (() => { try { return localStorage.getItem('eds-tb-hint') === '1'; } catch (e) { return false; } })();
let refocus = null;   // 고른 뒤 문서가 다시 그려져도 키보드 포커스를 같은 버튼으로 되돌림(바디로 빠지지 않게)
const ToolSelect = ({ tool, value, onPick }) => {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const id = React.useRef('ds-tbsel-' + (++selSeq)).current;
  const wrap = React.useRef(null), btn = React.useRef(null), list = React.useRef(null);
  const cur = tool.items.findIndex(([v]) => v === value);
  React.useEffect(() => { if (refocus && refocus.key === tool.key && Date.now() - refocus.t < 3000) { refocus = null; if (btn.current) btn.current.focus(); } }, []);
  React.useEffect(() => {
    if (!open) return undefined;
    const out = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', out);
    if (list.current) list.current.focus();
    return () => document.removeEventListener('mousedown', out);
  }, [open]);
  const openList = () => { setActive(Math.max(cur, 0)); setOpen(true); };
  const pick = (i) => { refocus = { key: tool.key, t: Date.now() }; onPick(tool.key, tool.items[i][0]); setOpen(false); if (btn.current) btn.current.focus(); };
  const onListKey = (e) => {
    const n = tool.items.length;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => (a + 1) % n); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => (a - 1 + n) % n); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(n - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(active); }
    else if (e.key === 'Escape' || e.key === 'Tab') { setOpen(false); if (e.key === 'Escape' && btn.current) btn.current.focus(); }
  };
  const title = cur >= 0 ? tool.items[cur][1] : tool.items[0][1];
  return h('span', { className: 'ds-tbsel', ref: wrap },
    h('button', { type: 'button', ref: btn, className: 'ds-tbsel__btn', 'aria-label': tool.label + ' ' + title, 'aria-haspopup': 'listbox', 'aria-expanded': open, 'aria-controls': open ? id : undefined,
      onClick: () => (open ? setOpen(false) : openList()),
      onKeyDown: (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); openList(); } } },
      ico((cur >= 0 && tool.items[cur][2]) ? DEVICE[tool.items[cur][2]] : ICON[tool.key]),
      title),
    open ? h('span', { className: 'ds-tbsel__list', role: 'listbox', id, 'aria-label': tool.label, tabIndex: -1, ref: list, onKeyDown: onListKey, 'aria-activedescendant': id + '-' + active },
      tool.items.map(([v, t, dev], i) => h('span', { key: v, id: id + '-' + i, role: 'option', 'aria-selected': i === cur, className: 'ds-tbsel__opt' + (i === active ? ' is-active' : ''),
        onMouseEnter: () => setActive(i), onClick: () => pick(i) }, dev ? ico(DEVICE[dev]) : null, t))) : null);
};
export const Toolbar = ({ figmaIcon }) => {
  const [g, setG] = React.useState(readGlobals);
  React.useEffect(() => {
    const ch = addons.getChannel();
    const on = ({ globals }) => setG({ brand: globals.brand, device: BRAND_DEVICE[globals.brand] || 'web', mode: globals.mode });
    ch.on('globalsUpdated', on);
    return () => ch.off('globalsUpdated', on);
  }, []);
  const [hint, setHint] = React.useState(!hintSeen);
  const done = (e) => { if (!hint || !e.target.closest('.ds-tbsel')) return; hintSeen = true; try { localStorage.setItem('eds-tb-hint', '1'); } catch (err) { /* 저장 안 돼도 이번 화면에서는 사라짐 */ } setHint(false); };
  const set = (key, value) => {
    const next = key === 'device' ? { device: value, brand: DEVICE_BRAND[value] } : { [key]: value };   // 기기를 바꾸면 그 기기의 대표 브랜드로
    addons.getChannel().emit('updateGlobals', { globals: next }); setG((o) => ({ ...o, ...next }));
  };
  const tool = (t) => {
    if (!t.byDevice) return h(ToolSelect, { key: t.key, tool: t, value: g[t.key], onPick: set });
    const items = t.byDevice[g.device] || t.byDevice.web;
    if (items.length > 1) return h(ToolSelect, { key: t.key + g.device, tool: { ...t, items }, value: g[t.key], onPick: set });
    return h('span', { key: t.key, className: 'ds-tbsel__fixed', title: '모바일 앱 브랜드는 ' + items[0][1] + ' 하나입니다' }, ico(ICON[t.key]), items[0][1]);   // 하나뿐이면 고를 것 없이 이름표
  };
  const bar = h('div', { className: 'ds-tb' + (hint ? ' ds-tb--hint' : ''), onPointerDownCapture: done,
      onKeyDownCapture: (e) => { if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) done(e); } },
    h('span', { className: 'ds-tb__deco', 'aria-hidden': true }, ['grid', 'bg', 'outline'].map(deco)),
    h('a', { className: 'ds-tb__figma', href: FIGMA_URL, target: '_blank', rel: 'noreferrer' },
      figmaIcon ? h('img', { src: figmaIcon, alt: '', width: 18, height: 18 }) : null, 'Figma에서 보기 ↗'),
    h('span', { className: 'ds-tb__sep', 'aria-hidden': true }),
    h('span', { className: 'ds-tb__sels' }, TOOLS.map(tool)),
    hint ? h('span', { className: 'ds-tb__hint', 'aria-hidden': true }, '눌러서 직접 선택합니다') : null,
    h('span', { className: 'ds-tb__deco ds-tb__end', 'aria-hidden': true }, deco('full')));
  return h('div', { className: 'ds-tbrow' }, bar);
};
