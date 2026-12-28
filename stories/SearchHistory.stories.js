// Windchill/Navigation/Search History: 문서는 SearchHistory.mdx. CSS는 css/blocks/ootb.css
import { matrix } from './_matrix.js';
import { enablePseudo } from './_pseudo.js';

const EDIT = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M13 20h7"/></svg>';
const ROWS = [
  ['공지사항', '키워드=공지사항; 유형=문서, 문제 보고서, 변경 요청, 변경 공지, 부품'],
  ['브레이크 캘리퍼', '키워드=브레이크 캘리퍼; 유형=부품'],
  ['DOC-2610', '키워드=DOC-2610; 유형=문서; 수정한 날짜=최근 30일'],
];
const item = ([name, text], { on = false, ps = '', linkPs = '' } = {}) => '<li class="search-history__item' + ps + '"><a class="search-history__link' + linkPs + '" href="#" title="' + text + '"' + (on ? ' aria-current="true"' : '') + '>' + text + '</a>' +
  '<button type="button" class="btn btn--secondary btn--transparent btn--icon" aria-label="' + name + ' 검색 조건 편집">' + EDIT + '</button></li>';
const list = (items) => '<ul class="search-history" aria-label="최근 검색">' + items.join('') + '</ul>';
const show = (code) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code } } }, render: () => {
  const el = document.createElement('div'); el.style.maxWidth = '390px'; el.innerHTML = code;
  el.addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); el.querySelectorAll('a').forEach((x) => x.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); });
  return el;
} });

export default {
  title: 'Windchill/Navigation/Search History',
  id: 'windchill-search-history',
  globals: { brand: 'ootb' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],
};

export const 최근_검색 = show(list(ROWS.map((r, i) => item(r, { on: i === 0 }))));
export const 전체_상태 = { parameters: { controls: { disable: true } }, render: () => {
  enablePseudo();
  const one = (o) => '<div style="width:300px;text-align:left">' + list([item(ROWS[0], o)]) + '</div>';
  return matrix(['최근 검색 행'], [['Default', [one()]], ['Hovered', [one({ ps: ' ps-hover', linkPs: ' ps-hover' })]], ['Focused', [one({ linkPs: ' ps-focus-visible' })]], ['Current', [one({ on: true })]]]);
} };
