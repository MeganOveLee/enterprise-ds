/** 위쪽 도구 막대 「Figma ↗」: 처음 보는 사람이 어느 페이지에서든 Figma 원본(UI Kit 첫 페이지 = 한 장 요약)으로 바로 가게 
 * 페이지마다 링크를 달지 않는다는 결정(입구는 소개 하나)은 그대로: 이건 페이지 밖, 도구 막대 한 곳 */
import React from 'react';
import { addons, types, useGlobals } from 'storybook/manager-api';
import { Select, Separator } from 'storybook/internal/components';
import { BrowserIcon, MirrorIcon } from '@storybook/icons';

const FIGMA = 'https://www.figma.com/design/99ff5JQYQPCdY3xRBWHHlO/?node-id=8111-5';
const ICON = 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%224%204%2056%2056%22%20id%3D%22figma%22%3E%3Cpath%20fill%3D%22%23161616%22%20fill-rule%3D%22evenodd%22%20d%3D%22m60%2C12c0-4.42-3.58-8-8-8H12c-4.42%2C0-8%2C3.58-8%2C8v40c0%2C4.42%2C3.58%2C8%2C8%2C8h40c4.42%2C0%2C8-3.58%2C8-8V12h0Z%22%3E%3C/path%3E%3Cpath%20fill%3D%22%230cc2ff%22%20fill-rule%3D%22evenodd%22%20d%3D%22m39.01%2C25.01c3.87%2C0%2C7.01%2C3.14%2C7.01%2C7.01s-3.14%2C7.01-7.01%2C7.01-7.01-3.14-7.01-7.01%2C3.14-7.01%2C7.01-7.01h0Z%22%3E%3C/path%3E%3Cpath%20fill%3D%22%23ff7568%22%20fill-rule%3D%22evenodd%22%20d%3D%22m46%2C18c0-3.87-3.13-7-7-7h-14.02c-3.87%2C0-7%2C3.13-7%2C7s3.13%2C7%2C7%2C7h14.02c3.87%2C0%2C7-3.13%2C7-7h0Z%22%3E%3C/path%3E%3Cpath%20fill%3D%22%23af5bff%22%20fill-rule%3D%22evenodd%22%20d%3D%22m31.99%2C25.01h-7.01c-1.86%2C0-3.64.74-4.95%2C2.05-1.31%2C1.31-2.05%2C3.09-2.05%2C4.95s.74%2C3.64%2C2.05%2C4.95c1.31%2C1.31%2C3.09%2C2.05%2C4.95%2C2.05h7.01v-14h0Z%22%3E%3C/path%3E%3Cpath%20fill%3D%22%23ff4611%22%20fill-rule%3D%22evenodd%22%20d%3D%22m31.99%2C11h-7.01c-1.86%2C0-3.64.74-4.95%2C2.05-1.31%2C1.31-2.05%2C3.09-2.05%2C4.95s.74%2C3.64%2C2.05%2C4.95c1.31%2C1.31%2C3.09%2C2.05%2C4.95%2C2.05h7.01v-14h0Z%22%3E%3C/path%3E%3Cpath%20fill%3D%22%2300e681%22%20fill-rule%3D%22evenodd%22%20d%3D%22m32%2C38.99h-7.01c-1.86%2C0-3.64.74-4.95%2C2.05-1.31%2C1.31-2.05%2C3.09-2.05%2C4.95s.74%2C3.64%2C2.05%2C4.95c1.31%2C1.31%2C3.09%2C2.05%2C4.95%2C2.05h0c1.86%2C0%2C3.64-.74%2C4.95-2.05%2C1.31-1.31%2C2.05-3.09%2C2.05-4.95v-7h0Z%22%3E%3C/path%3E%3C/svg%3E';
const h = React.createElement;

/** 옛 주소 이어 주기: 다른 문서로 합친 문서의 주소를 합친 문서로 보낸다 */
const MOVED = {
  '/docs/foundation-state--docs': '/docs/공통-foundation-state--docs',   // 스토리 없는 문서라 주소를 고정할 수 없어 메뉴를 나눌 때 바뀜
  '/docs/foundation-interaction--docs': '/docs/foundation-motion--docs',
  '/docs/windchill-search-history--docs': '/docs/blocks-search-form--docs',
  '/docs/windchill-type-check--docs': '/docs/form-selection-controls--docs',
  '/docs/assistant-send-button--docs': '/docs/assistant-composer--docs',
  '/docs/navigation-steps--docs': '/docs/overlay-popup-window--docs',   // 단계 줄은 등록 창 안에서만 쓰여 Popup Window 문서의 예시로 옮김
};
try {
  const url = new URL(window.location.href);
  const to = MOVED[url.searchParams.get('path')];
  if (to) { url.searchParams.set('path', to); window.history.replaceState(null, '', url); }
} catch (e) { /* 주소를 못 읽으면 그대로 */ }

addons.register('ds-figma-link', () => {
  addons.add('ds-figma-link/tool', {
    type: types.TOOL,
    title: 'Figma에서 보기',
    match: ({ viewMode }) => viewMode === 'docs' || viewMode === 'story',
    render: () => h('a', {
      href: FIGMA,
      target: '_blank',
      rel: 'noreferrer',
      title: 'Figma UI Kit: 첫 페이지가 한 장 요약입니다 (새 탭)',
      style: {
        display: 'inline-flex', alignItems: 'center', gap: 6, alignSelf: 'center', height: 28, margin: '0 4px 0 8px', padding: '0 10px 0 6px',
        borderRadius: 6, background: '#161616', color: '#fff', fontSize: 12, fontWeight: 600, lineHeight: 1, textDecoration: 'none', whiteSpace: 'nowrap',
      },
    }, h('img', { src: ICON, alt: '', width: 18, height: 18, style: { display: 'block', borderRadius: 4 } }), 'Figma에서 보기 ↗'),
  });
});

/** 제품 · 화면 모드: 제품을 고르면 브랜드 색 · 왼쪽 메뉴 · 소개 예시가 함께 바뀐다
 * 기본 도구 막대(preview.js globalTypes toolbar)는 쓰지 않고 여기서 그린다. 모바일 앱(Mobility)은 공개 스토리북에서 닫아 둠 */
// root = 그 제품에서만 쓰는 부품을 모은 메뉴. LLM 어시스턴트만 있다. 다른 제품은 공통 부품으로 만들고, 쓰는 방법을 공통 문서의 예시로 둔다
const PRODUCTS = [
  { value: 'default', title: 'PLM 웹 · Default' },
  { value: 'ootb', title: 'Windchill · OOTB' },
  { value: 'assistant', title: 'LLM 어시스턴트', root: 'LLM 어시스턴트' },
];
const productOf = (brand) => PRODUCTS.find((p) => p.value === brand) || PRODUCTS[0];
const rootOf = (title) => (title || '').split('/')[0];
/** LLM 어시스턴트 앱에 있는 공통 부품만 보인다. 앱에 부품이 더해지면 여기에도 더한다. Foundation 은 모든 제품에 보인다 */
const ASSISTANT_COMMON = ['Form/Button', 'Form/Input', 'Form/Selection Controls', 'Form/Filter Chip', 'Form/Zoom Control', 'Navigation/Link',
  'Overlay/Dropdown Menu', 'Data Display/Table', 'Data Display/Splitter', 'Feedback/Loading', 'Feedback/Skeleton', 'Feedback/Tooltip'].map((t) => '공통/' + t);
// 그 제품 화면에 없는 부품의 문서는 그 제품 메뉴에서 뺀다. 다른 제품을 고르면 다시 보인다
const NOT_IN = {
  default: ['Overlay/Dropdown Menu', 'Form/Filter Chip', 'Form/Zoom Control', 'Data Display/Splitter', 'Navigation/Steps'],   // Steps 는 어느 제품 메뉴에도 내지 않는다: Popup Window 의 예시
  ootb: ['Form/Multi Select', 'Navigation/Pagination', 'Feedback/고르는 법', 'Feedback/Progress', 'Feedback/Skeleton', 'Feedback/Toast', 'Blocks/Approval Line', 'Blocks/BOM Compare', 'Blocks/Dashboard', 'Blocks/Item Picker', 'Blocks/Register Form', 'Blocks/Save Conflict', 'Overlay/Modal',
    'Data Display/Card', 'Feedback/Loading', 'Feedback/Tooltip', 'Form/Filter Chip', 'Form/Zoom Control', 'Data Display/Splitter',
    'Navigation/Steps', 'Data Display/Accordion', 'Form/고르는 법'],   // 단계 줄 = Popup Window 의 예시, 접기 = Table 「목록 화면」의 제목 줄, 고르는 법 = Windchill 에 없는 부품까지 안내
};
const isShown = (title, brand) => {
  const root = rootOf(title);
  if (root === '공통' && (NOT_IN[brand] || []).includes(title.slice(3))) return false;
  if (PRODUCTS.some((p) => p.root === root)) return root === productOf(brand).root;
  if (brand === 'assistant' && root === '공통') return title.startsWith('공통/Foundation/') || ASSISTANT_COMMON.includes(title);
  return true;
};
const MODES = [{ value: 'light', title: '라이트' }, { value: 'dark', title: '다크' }];
const pick = (label, options, value, onSelect, Icon) => h(Select, {
  key: label + value,   // 고른 값이 바뀌면 다시 그려 지금 값을 보인다
  ariaLabel: label, tooltip: label, options, defaultOptions: [value], showSelectedOptionTitle: true,
  icon: h(Icon), onSelect,
}, label);

const GlobalsTool = () => {
  const [globals, updateGlobals] = useGlobals();
  return h(React.Fragment, null,
    h(Separator),   // Figma 링크와 고르는 칸 사이 선(기본 도구 막대와 같은 자리)
    pick('제품', PRODUCTS.map(({ value, title }) => ({ value, title })), productOf(globals.brand).value, (v) => updateGlobals({ brand: v }), BrowserIcon),
    pick('화면 모드', MODES, globals.mode === 'dark' ? 'dark' : 'light', (v) => updateGlobals({ mode: v }), MirrorIcon));
};

addons.register('ds-globals', () => {
  addons.add('ds-globals/tool', {
    type: types.TOOL,
    title: '제품 · 화면 모드',
    match: ({ viewMode }) => viewMode === 'docs' || viewMode === 'story',
    render: () => h(GlobalsTool),
  });
});

/** 왼쪽 메뉴를 고른 제품에 맞춘다
 * 제품을 바꾸면 그 제품의 전용 부품과 공통 부품만 남긴다. 보던 문서가 가려지면 소개로 옮긴다
 * 링크로 다른 제품의 전용 부품을 열면 제품이 그쪽으로 바뀐다 */
addons.register('ds-product-filter', (api) => {
  let brand;
  const current = () => { const d = api.getCurrentStoryData(); return (d && d.title) || ''; };
  const followPage = () => {   // 전용 부품 문서를 열었으면 제품을 문서에 맞춤
    const p = PRODUCTS.find((x) => x.root === rootOf(current()));
    if (p && brand !== undefined && p.value !== brand) { api.updateGlobals({ brand: p.value }); return true; }
    return false;
  };
  const apply = ({ globals } = {}) => {
    if (!globals) return;
    if (!PRODUCTS.some((p) => p.value === globals.brand)) { api.updateGlobals({ brand: 'default' }); return; }   // 없는 브랜드 주소로 와도 PLM 웹으로
    if (globals.brand === brand) return;
    const first = brand === undefined;
    brand = globals.brand;
    if (first && followPage()) return;
    api.experimental_setFilter('ds-product', (item) => !(item.tags || []).includes('device-mobile') && isShown(item.title, brand));
    if (!first && current() && !isShown(current(), brand)) api.selectStory('소개--docs');
  };
  api.on('setGlobals', apply);
  api.on('globalsUpdated', apply);
  api.on('storyChanged', () => { setTimeout(followPage, 0); });
});
