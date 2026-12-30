// Blocks/Approval Line: 문서 화면은 ApprovalLine.mdx. 결재 받을 사람을 단계(합의 · 승인 · 수신)별로 지정하는 영역과 창 (Figma 02 TO-BE 「결재선 지정 창 · 상태」와 같은 구성, TD-345)
// 등록 창 안 결재선 지정 섹션 → [결재선 지정] = 새 창(탭: 조직 · 결재선 Template)
// 조직 탭 = 조직도 | 담당자 | 넣기 → · 빼기 ← | 결재선(단계 탭 합의 · 승인 · 수신 + 사람 수). 담당자를 체크하고 →로 넣거나 결재선 칸으로 끌어다 놓음
// 결재선 줄은 체크하고 제목 줄의 [빼기]나 가운데 ←로 빼고, 손잡이로 순서를 바꾸고, 다른 단계 탭 위로 끌어 옮김. 결재선에 든 사람은 담당자 목록에서 빠짐
// 구성 클래스 = .pick-*(components.css 「골라 담는 창」) · .step-tabs · .grid-table--light. 인라인 style 없음(트리 단계 --tree-level 만 DS 마크업 규칙대로)
import { overlay, shot, MARK, wireSections, toggleIcon } from './_flow.js';
import { doDont } from './_dodont.js';
import { emptyArt } from './_illustrations.js';

const svg = (d, s = 16) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const I = {
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  next: '<path d="M9 6l6 6-6 6"/>',
  prev: '<path d="M15 6l-6 6 6 6"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
};
const GRIP = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="6" cy="4" r="1.2"/><circle cx="10" cy="4" r="1.2"/><circle cx="6" cy="8" r="1.2"/><circle cx="10" cy="8" r="1.2"/><circle cx="6" cy="12" r="1.2"/><circle cx="10" cy="12" r="1.2"/></svg>';
const MORE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>';
// 조직도 아이콘 = Fluent UI System Icons Color(MIT): 하위 조직이 있는 단위 = building, 팀 = people_community
const ORG_ICON = { unit: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"none\" viewBox=\"0 0 16 16\"><path fill=\"url(#ic_fluent_building_16_color__a)\" d=\"M5.5 2C4.67 2 4 2.67 4 3.5v10c0 .28.22.5.5.5h8a.5.5 0 0 0 .5-.5v-5c0-.83-.67-1.5-1.5-1.5H11V3.5c0-.83-.67-1.5-1.5-1.5z\"/><path fill=\"url(#ic_fluent_building_16_color__b)\" d=\"M8.5 14 8 12.5l.5-1.5h2c.28 0 .5.22.5.5V14z\"/><path fill=\"url(#ic_fluent_building_16_color__c)\" d=\"M6 14v-2.5c0-.28.22-.5.5-.5h2v3z\"/><path fill=\"url(#ic_fluent_building_16_color__d)\" d=\"M11 9.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0\"/><path fill=\"url(#ic_fluent_building_16_color__e)\" d=\"M9 9.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0\"/><path fill=\"url(#ic_fluent_building_16_color__f)\" d=\"M7 9.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0\"/><path fill=\"url(#ic_fluent_building_16_color__g)\" d=\"M9 7a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0\"/><path fill=\"url(#ic_fluent_building_16_color__h)\" d=\"M7 7a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0\"/><path fill=\"url(#ic_fluent_building_16_color__i)\" d=\"M9 4.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0\"/><path fill=\"url(#ic_fluent_building_16_color__j)\" d=\"M7 4.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0\"/><defs><linearGradient id=\"ic_fluent_building_16_color__a\" x1=\"4\" x2=\"15.44\" y1=\"2.38\" y2=\"13.36\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#29c3ff\"/><stop offset=\"1\" stop-color=\"#2764e7\"/></linearGradient><linearGradient id=\"ic_fluent_building_16_color__b\" x1=\"8.11\" x2=\"10.18\" y1=\"11.56\" y2=\"13.71\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#0067bf\"/><stop offset=\"1\" stop-color=\"#003580\"/></linearGradient><linearGradient id=\"ic_fluent_building_16_color__c\" x1=\"6.09\" x2=\"8.14\" y1=\"11.56\" y2=\"13.34\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#0067bf\"/><stop offset=\"1\" stop-color=\"#003580\"/></linearGradient><linearGradient id=\"ic_fluent_building_16_color__d\" x1=\"7.5\" x2=\"10.05\" y1=\"3.33\" y2=\"10.98\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fdfdfd\"/><stop offset=\"1\" stop-color=\"#b3e0ff\"/></linearGradient><linearGradient id=\"ic_fluent_building_16_color__e\" x1=\"7.5\" x2=\"10.05\" y1=\"3.33\" y2=\"10.98\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fdfdfd\"/><stop offset=\"1\" stop-color=\"#b3e0ff\"/></linearGradient><linearGradient id=\"ic_fluent_building_16_color__f\" x1=\"7.5\" x2=\"10.05\" y1=\"3.33\" y2=\"10.98\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fdfdfd\"/><stop offset=\"1\" stop-color=\"#b3e0ff\"/></linearGradient><linearGradient id=\"ic_fluent_building_16_color__g\" x1=\"7.5\" x2=\"10.05\" y1=\"3.33\" y2=\"10.98\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fdfdfd\"/><stop offset=\"1\" stop-color=\"#b3e0ff\"/></linearGradient><linearGradient id=\"ic_fluent_building_16_color__h\" x1=\"7.5\" x2=\"10.05\" y1=\"3.33\" y2=\"10.98\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fdfdfd\"/><stop offset=\"1\" stop-color=\"#b3e0ff\"/></linearGradient><linearGradient id=\"ic_fluent_building_16_color__i\" x1=\"7.5\" x2=\"10.05\" y1=\"3.33\" y2=\"10.98\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fdfdfd\"/><stop offset=\"1\" stop-color=\"#b3e0ff\"/></linearGradient><linearGradient id=\"ic_fluent_building_16_color__j\" x1=\"7.5\" x2=\"10.05\" y1=\"3.33\" y2=\"10.98\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fdfdfd\"/><stop offset=\"1\" stop-color=\"#b3e0ff\"/></linearGradient></defs></svg>", team: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"none\" viewBox=\"0 0 16 16\"><path fill=\"url(#ic_fluent_people_community_16_color__a)\" d=\"M10.99 7.71a1.5 1.5 0 0 0-1.84 1.06l-.39 1.45a3 3 0 1 0 5.8 1.56l.39-1.45a1.5 1.5 0 0 0-1.06-1.84z\"/><path fill=\"url(#ic_fluent_people_community_16_color__b)\" d=\"M5.01 7.71a1.5 1.5 0 0 1 1.84 1.06l.39 1.45a3 3 0 1 1-5.8 1.56l-.39-1.45a1.5 1.5 0 0 1 1.06-1.84z\"/><path fill=\"url(#ic_fluent_people_community_16_color__c)\" d=\"M6.5 7C5.67 7 5 7.67 5 8.5V11a3 3 0 1 0 6 0V8.5c0-.83-.67-1.5-1.5-1.5z\"/><path fill=\"url(#ic_fluent_people_community_16_color__d)\" d=\"M8 1a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5\"/><path fill=\"url(#ic_fluent_people_community_16_color__e)\" d=\"M3 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4\"/><path fill=\"url(#ic_fluent_people_community_16_color__f)\" d=\"M13 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4\"/><defs><radialGradient id=\"ic_fluent_people_community_16_color__a\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"rotate(78.84 -.34 11.3)scale(4.64914)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#0078d4\"/><stop offset=\"1\" stop-color=\"#004695\"/></radialGradient><radialGradient id=\"ic_fluent_people_community_16_color__b\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"rotate(61.06 -5.47 6.14)scale(6.90379 4.96937)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#008ce2\"/><stop offset=\"1\" stop-color=\"#0068c6\"/></radialGradient><radialGradient id=\"ic_fluent_people_community_16_color__c\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"rotate(63.6 -3.91 10.71)scale(4.22417 3.87907)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".34\" stop-color=\"#3dcbff\"/><stop offset=\"1\" stop-color=\"#14b1ff\"/></radialGradient><radialGradient id=\"ic_fluent_people_community_16_color__d\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"rotate(59.93 1.37 7.9)scale(3.12306)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".34\" stop-color=\"#3dcbff\"/><stop offset=\"1\" stop-color=\"#14b1ff\"/></radialGradient><radialGradient id=\"ic_fluent_people_community_16_color__e\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"rotate(47.57 -3.7 4.55)scale(3.27979)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#008ce2\"/><stop offset=\"1\" stop-color=\"#0068c6\"/></radialGradient><radialGradient id=\"ic_fluent_people_community_16_color__f\" cx=\"0\" cy=\"0\" r=\"1\" gradientTransform=\"rotate(78.84 3.67 9.58)scale(2.93403)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#0078d4\"/><stop offset=\"1\" stop-color=\"#004695\"/></radialGradient></defs></svg>" };
const orgIcon = (k) => '<img class="tree__icon" width="16" height="16" alt="" src="data:image/svg+xml,' + encodeURIComponent(ORG_ICON[k]) + '">';
const btn = (t, cls, label = '') => '<button type="button" class="btn ' + cls + '"' + (label ? ' aria-label="' + label + '"' : '') + '>' + t + '</button>';
const ck = (label, on = false, off = false) => '<label class="checkbox"><input type="checkbox" aria-label="' + label + '"' + (on ? ' checked' : '') + (off ? ' disabled' : '') + '></label>';
const th = (t, cls = '') => '<th' + (cls ? ' class="' + cls + '"' : '') + '><span class="grid-th"><span class="grid-th__label">' + t + '</span></span></th>';
const cols = (list) => '<colgroup>' + list.map((c) => c ? '<col class="pick-col--' + c + '">' : '<col>').join('') + '</colgroup>';
const table = (label, colList, head, rows) => '<table class="grid-table grid-table--light" aria-label="' + label + '">' + cols(colList) + '<thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table>';
const panel = (title, body, { extra = '', cls = '', bodyCls = '' } = {}) => '<section class="pick-panel' + (cls ? ' ' + cls : '') + '"><div class="pick-panel__head"><h4 class="pick-panel__title">' + title + '</h4>' + extra + '</div>' +
  '<div class="pick-panel__body' + (bodyCls ? ' ' + bodyCls : '') + '">' + body + '</div></section>';

// ── 사람 · 결재선 (가상, Figma 02 TO-BE와 같은 데이터) ──
const USERS = [['김도윤', '설계1팀', true], ['정우진', '설계1팀'], ['이서연', '설계1팀', true], ['한지민', '설계1팀'], ['오세훈', '설계1팀'], ['윤서준', '설계1팀']];
const LINE = {
  합의: [['품질팀', '박지훈', 'jhpark'], ['기술연구소', '최유진', 'yjchoi']],
  승인: [['설계1팀', '정우진', 'wjjung'], ['생산본부', '강민호', 'mhkang'], ['기술연구소', '송하늘', 'hnsong'], ['경영지원팀', '임재원', 'jwlim']],
  수신: [],
};
const STAGES = ['합의', '승인', '수신'];
const WHO = { 합의: '합의자', 승인: '승인자', 수신: '수신자' };
const ORDERED = ['합의', '승인'];   // 순서가 뜻인 단계만 손잡이

// ── 조직도: 부서 트리(.tree). 고른 부서의 담당자가 옆 목록에 나옴 ──
const ORG = [[0, '대표이사', true], [1, '기술연구소', true], [2, '설계1팀', undefined, true], [2, '설계2팀'], [2, '품질팀'], [1, '생산본부', false], [1, '경영지원팀']];
const org = () => panel('조직도', '<ul class="tree" role="tree" aria-label="조직도">' + ORG.map(([lv, t, open, on]) =>
  '<li class="tree__item" role="treeitem"' + (open !== undefined ? ' aria-expanded="' + open + '"' : '') + (on ? ' aria-selected="true"' : '') + ' style="--tree-level:' + lv + '">' +
  '<span class="tree__caret">' + (open !== undefined ? svg(open ? I.down : I.next, 12) : '') + '</span>' + orgIcon(open !== undefined ? 'unit' : 'team') + t + '</li>').join('') + '</ul>');

// ── 담당자: 이름 찾기(.pick-search) + 표. 결재선에 든 사람은 목록에서 뺌 ──
const users = ({ query = '' } = {}) => {
  const inLine = new Set(Object.values(LINE).flat().map((r) => r[1]));
  const shown = query ? [] : USERS.filter(([n]) => !inLine.has(n));
  const rows = shown.map(([n, d, on]) => '<tr' + (on ? ' class="is-selected" aria-selected="true"' : '') + '><td class="is-lead is-lead-end">' + ck(n + ' 선택', !!on) + '</td><td>' + n + '</td><td>' + d + '</td></tr>').join('');
  const search = '<label class="pick-search">' + svg(I.search, 12) + '<input aria-label="담당자 이름 찾기" placeholder="이름 찾기"' + (query ? ' value="' + query + '"' : '') + '></label>';
  const msg = query ? '<p class="empty__title">검색 결과가 없습니다</p><p class="empty__desc">이름을 확인하거나 다른 부서를 골라 주십시오.</p>' : '<p class="empty__title">이 부서에 담당자가 없습니다</p>';
  return panel('담당자', table('설계1팀 담당자', ['check', '', ''], '<th class="is-lead-end">' + (shown.some((u) => u[2]) ? ck('전체 선택').replace('<input', '<input data-ind') : ck('전체 선택')) + '</th>' + th('이름') + th('부서'), rows) +
    (shown.length ? '' : '<div class="empty" role="status">' + emptyArt('empty') + msg + '</div>'), { extra: search });
};

// ── 결재 단계 탭: 사람 수는 회색 둥근 숫자(알림 배지와 다름) ──
const stepTabs = (active, over) => '<ul class="step-tabs" role="tablist" aria-label="결재 단계">' + STAGES.map((k) => {
  const c = [k === active ? 'is-active' : '', k === over ? 'is-dragover' : ''].filter(Boolean).join(' ');
  return '<li role="tab" tabindex="' + (k === active ? 0 : -1) + '" aria-selected="' + (k === active) + '"' + (c ? ' class="' + c + '"' : '') + '>' + k +
    '<span class="step-tabs__count" aria-label="' + LINE[k].length + '명">' + LINE[k].length + '</span></li>';
}).join('') + '</ul>';

// ── 결재선 칸: drag = 'insert'(사이에 끼움) · 'append'(끝에 붙임) · 'empty'(빈 표에 놓음), checked = 체크한 줄, drow = 다른 탭으로 끌고 있는 줄 ──
const slot = (no) => '<tr class="is-drop-slot" aria-hidden="true"><td class="is-lead"></td><td class="is-lead"></td><td class="is-lead is-lead-end">' + no + '</td><td colspan="3"></td></tr>';
const line = (active, { drag = false, checked = [], over = null, drow = null } = {}) => {
  const people = LINE[active];
  const ordered = ORDERED.includes(active);
  const cells = (ordered ? '<th><span class="sr-only">순서</span></th>' : '') + th('No.', 'is-lead-end') + th('부서') + th('이름') + th('ID');
  // 머리 체크: 모두 고르면 체크, 일부만 고르면 부분 선택(data-ind → wireSections)
  const some = checked.length > 0 && checked.length < people.length;
  const head = '<th>' + ck('전체 선택', checked.length > 0 && !some, !people.length).replace('<input', some ? '<input data-ind' : '<input') + '</th>' + cells;
  // 제목 줄 오른쪽: 고른 사람 수 + [빼기]. 고른 줄이 없으면 버튼은 비활성
  const remove = '<div class="pick-panel__actions">' + (checked.length ? '<span class="pick-panel__count" role="status">' + checked.length + '명 선택</span>' : '') +
    '<button type="button" class="btn btn--secondary btn--outlined btn--sm"' + (checked.length ? ' aria-label="선택한 ' + checked.length + '명을 ' + active + '에서 빼기"' : ' disabled') + '>빼기</button></div>';
  const colList = ['check', ...(ordered ? ['handle'] : []), 'no', '', '', 'id'];
  let rows = '';
  people.forEach(([d, n, id], i) => {
    if (drag === 'insert' && ordered && i === 1) rows += slot(2) + slot(3);
    const no = i + 1 + (drag === 'insert' && ordered && i >= 1 ? 2 : 0);
    const on = checked.includes(i);
    const cls = [on ? 'is-selected' : '', drow === i ? 'is-drag-source' : ''].filter(Boolean).join(' ');
    rows += '<tr' + (cls ? ' class="' + cls + '"' : '') + (on ? ' aria-selected="true"' : '') + '><td class="is-lead">' + ck(n + ' 선택', on) + '</td>' +
      (ordered ? '<td class="is-lead pick-cell--icon"><button type="button" class="reorder-handle" aria-label="' + n + ' 순서 바꾸기" aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown">' + GRIP + '</button></td>' : '') +
      '<td class="is-lead is-lead-end">' + no + '</td><td>' + d + '</td><td>' + n + '</td><td>' + id + '</td></tr>';
  });
  if (drag === 'append' && ordered) rows += slot(people.length + 1) + slot(people.length + 2);
  let body = '<table class="grid-table grid-table--light" aria-label="' + WHO[active] + '">' + cols(colList) + '<thead><tr>' + head + '</tr></thead><tbody' + (ordered ? ' data-ds-reorder' : '') + '>' + rows + '</tbody></table>';
  if (!people.length) {
    const msg = drag ? '<p class="empty__title">여기에 놓으세요</p>'
      : '<p class="empty__title">지정한 ' + WHO[active] + '가 없습니다</p><p class="empty__desc">끌어다 놓거나 가운데 버튼을 눌러 주십시오.</p>';
    body += '<div class="pick-dropzone' + (drag ? ' is-dragover' : '') + '" role="status"><div class="empty">' + emptyArt('empty') + msg + '</div></div>';
  }
  return panel('결재선', body, { extra: stepTabs(active, over) + remove, cls: 'pick-line', bodyCls: drag ? 'is-drop-target' : '' });
};

// ── 가운데 넣기 → · 빼기 ←: 지금 단계 탭 기준. 전체 비우기 = 머리 체크 + ← ──
const move = (active, hidden = false) => '<div class="pick-move' + (hidden ? ' is-hidden" aria-hidden="true' : '') + '">' +
  btn(svg(I.next, 16), 'btn--secondary btn--outlined btn--icon', active + '에 추가') + btn(svg(I.prev, 16), 'btn--secondary btn--outlined btn--icon', active + '에서 빼기') + '</div>';

// ── 결재선 Template 탭: 저장한 결재선 목록([삭제] · [적용]) + 고른 Template 상세. 조직도 · 담당자 자리에 위아래로 ──
const TPLS = [['설계 변경 기본', '2026-11-20'], ['품질 문제 보고', '2026-10-02', true], ['구매 요청', '2026-09-14']];
const templates = () => '<div class="pick-tpl">' +
  panel('결재선 Template', table('결재선 Template', ['', 'date'], th('이름') + th('등록일'),
    TPLS.map(([n, d, on]) => '<tr' + (on ? ' class="is-selected" aria-selected="true"' : '') + '><td>' + n + '</td><td>' + d + '</td></tr>').join('')),
  { extra: '<div class="pick-panel__actions">' + btn('삭제', 'btn--destructive btn--outlined btn--sm', 'Template 삭제') + btn('적용', 'btn--secondary btn--outlined btn--sm', 'Template 적용') + '</div>' }) +
  panel('Template 상세보기', table('Template 상세보기', ['kind', '', '', 'id'], th('구분') + th('부서') + th('이름') + th('ID'),
    STAGES.map((k) => LINE[k].map(([d, n, id]) => '<tr><td>' + k + '</td><td>' + d + '</td><td>' + n + '</td><td>' + id + '</td></tr>').join('')).join(''))) + '</div>';

// ── 업무별 결재 프로세스: 접어 두는 안내 표(값은 예시, 제품에서는 서버가 줌). 열 메뉴 ⋮ = 열 필터 ──
const PROC = [['설계 변경', '작성자 → 설계팀장 합의 → 기술연구소장 승인 → 생산본부 수신'], ['문서 등록', '작성자 → 팀장 승인'], ['품질 문제 보고', '작성자 → 품질팀 합의 → 생산본부장 승인 → 경영지원팀 수신']];
const thMenu = (t) => '<th title="' + t + '"><span class="grid-th"><span class="grid-th__label">' + t + '</span><span class="grid-th__icons"><button type="button" class="grid-col-menu" aria-label="' + t + ' 열 메뉴" aria-haspopup="menu">' + MORE + '</button></span></span></th>';
let uid = 0;
const process = (open = false) => {
  const id = 'al-proc-' + (++uid);
  return '<section class="pick-panel pick-process"><div class="pick-panel__head"><button type="button" class="section-toggle" aria-expanded="' + open + '" aria-controls="' + id + '" aria-label="업무별 결재 프로세스 ' + (open ? '접기' : '펼치기') + '">' + toggleIcon(open) + '</button>' +
    '<h4 class="pick-panel__title">업무별 결재 프로세스</h4></div><div class="pick-panel__body" id="' + id + '"' + (open ? '' : ' hidden') + '>' +
    table('업무별 결재 프로세스', ['no', 'wide', ''], th('No.', 'is-lead-end') + thMenu('업무 구분') + thMenu('결재 프로세스'),
      PROC.map(([k, v], i) => '<tr><td class="is-lead is-lead-end">' + (i + 1) + '</td><td>' + k + '</td><td class="is-left">' + v + '</td></tr>').join('')) + '</div></section>';
};

// ── Template 저장 이름 창: DS 확인 창(.modal). 3.0의 두 번 묻기(「저장 하시겠습니까?」)는 없앰 ──
const nameModal = () => '<div class="modal"><div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="al-name-title">' +
  '<div class="modal__header"><h2 class="modal__title" id="al-name-title">결재선 이름 입력</h2>' + btn(svg(I.close, 16), 'btn--secondary btn--transparent btn--icon', '닫기') + '</div>' +
  '<div class="modal__body"><div class="ff-field"><label class="search-label" for="al-name">결재선 이름<span class="required" aria-hidden="true"></span></label>' +
  '<div class="td"><input class="input" id="al-name" aria-required="true" value="생산 설비 변경 결재"></div></div></div>' +
  '<div class="modal__footer">' + btn('취소', 'btn--secondary btn--transparent') + btn('저장', 'btn--primary btn--filled') + '</div></div></div>';

// 결재선 지정 창: 제목 줄(닫기) + 탭 줄(조직 · 결재선 Template | [결재선 적용] · [Template 저장]) + 고르는 칸 + 접는 안내 표
// opt = { active(단계 탭), tab: 'org' | 'tpl', drag, checked, over, drow, query, expand, ghost(끄는 미리보기 글자), modal }
const pop = (opt = {}) => {
  const { active = '승인', tab = 'org', expand = false, ghost = '', modal = false } = opt;
  const orgOn = tab === 'org';
  const left = orgOn ? org() + users(opt) + move(active) : templates() + move(active, true);
  return '<div class="pop"><div class="top"><div class="top-title-area"><h3>결재선 지정</h3></div><div class="top-btn-area">' +
    '<button type="button" class="pop-close" aria-label="닫기">' + svg(I.close, 14) + '</button></div></div>' +
    '<div class="tab"><ul role="tablist" aria-label="결재선 지정">' +
    ['조직', '결재선 Template'].map((t, i) => { const on = (i === 0) === orgOn; return '<li role="tab" tabindex="' + (on ? 0 : -1) + '" aria-selected="' + on + '"' + (on ? ' class="is-active"' : '') + '>' + t + '</li>'; }).join('') + '</ul>' +
    '<div class="tab-actions">' + btn('결재선 적용', 'btn--primary btn--filled') + btn('Template 저장', 'btn--secondary btn--outlined') + '</div></div>' +
    '<div class="contents pick-window"><div class="pick-grid">' + left + line(active, opt) + '</div>' + process(expand) + '</div></div>' +
    (ghost ? '<div class="pick-ghost sb-ghost sb-ghost--' + (opt.drow != null ? 'tab' : opt.drag) + '">' + ghost + '</div>' : '') + (modal ? nameModal() : '');
};

// 기본 화면: 문서 등록 창 안 결재선 지정 섹션. 누르는 곳 = [결재선 지정]
const section = (u, title, body, { open = true, right = '' } = {}) => {
  const id = u + '-' + (++uid);
  return '<div class="seach_arm"><div class="leftbt"><button type="button" class="section-toggle" aria-expanded="' + open + '" aria-controls="' + id + '" aria-label="' + title + (open ? ' 접기' : ' 펼치기') + '">' +
    toggleIcon(open) + '</button><h4>' + title + '</h4></div>' + (right ? '<div class="rightbt">' + right + '</div>' : '') + '</div>' + body(id, open);
};
const AREA = [['합의', '김도윤', '설계1팀'], ['승인', '정우진', '설계1팀'], ['수신', '이서연', '설계1팀']];
const area = (u = 'al') => {
  const tplId = u + '-tpl-' + (++uid);
  const right = '<span id="' + tplId + '">결재선 Template</span><select class="select" aria-labelledby="' + tplId + '"><option>선택</option><option>설계 문서 기본</option></select>' +
    btn('행 추가', 'btn--secondary btn--outlined') + btn('행 삭제', 'btn--destructive btn--outlined') + btn('결재선 지정', 'btn--secondary btn--outlined ' + MARK);
  const body = (id, open) => '<div class="table_list" id="' + id + '"' + (open ? '' : ' hidden') + '><div class="list"><table class="grid-table grid-table--light" aria-label="결재선">' + cols(['check', 'no', 'wide', 'wide', '']) +
    '<thead><tr><th class="is-lead">' + ck('전체 선택') + '</th><th class="is-lead is-lead-end">No.</th><th>구분</th><th>이름</th><th>부서</th></tr></thead><tbody>' +
    AREA.map(([r, n, d], i) => '<tr><td class="is-lead">' + ck((i + 1) + '행 선택') + '</td><td class="is-lead is-lead-end">' + (i + 1) + '</td><td>' + r + '</td><td>' + n + '</td><td class="is-left">' + d + '</td></tr>').join('') + '</tbody></table></div></div>';
  return '<div class="pop"><div class="top"><div class="top-title-area"><span class="doc-type-badge">' + svg(I.doc) + '</span><h3>문서 등록</h3></div>' +
    '<div class="top-btn-area">' + btn('임시 저장', 'btn--secondary btn--outlined') + btn('등록', 'btn--primary btn--filled') +
    '<button type="button" class="pop-close" aria-label="닫기">' + svg(I.close, 14) + '</button></div></div>' +
    '<div class="contents">' +
    section(u, '기본 정보', (id) => '<div class="pro_table" id="' + id + '" hidden></div>', { open: false }) +
    section(u, '첨부 파일', (id) => '<div class="pro_table" id="' + id + '" hidden></div>', { open: false }) +
    section(u, '결재선 지정', body, { right }) +
    '</div></div>';
};

export default {
  title: '공통/Blocks/Approval Line',
  id: 'blocks-approval-line',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ApprovalLine.mdx
  parameters: { controls: { disable: true }, docs: { source: { language: 'html' } } },
};

const W = 1200, H = 800;
const state = (opt) => ({ parameters: { docs: { source: { code: pop(opt) } } }, render: () => wireSections(shot(pop(opt), W, H)) });
export const 결재선_지정 = {
  parameters: { docs: { source: { code: area() + '\n\n<!-- [결재선 지정]을 누르면 여는 창 -->\n' + pop({ checked: [1, 2] }) } } },
  // 등록 창 위에 결재선 지정 창을 겹쳐 그림. [결재선 지정]을 누르면 열리고 ✕ · [결재선 적용]을 누르면 닫힘
  render: () => wireSections(overlay({
    base: area(),
    open: { html: pop({ checked: [1, 2] }).replace('>결재선 적용<', ' data-flow-close>결재선 적용<'), w: W, h: H },
    w: 1280, h: 880,
  })),
};
export const 빈_단계 = state({ active: '수신' });
export const 빈_단계에_끌어_놓기 = state({ active: '수신', drag: 'empty', ghost: '<b>김도윤</b><span>외 1명</span>' });
export const 사이에_끼우기 = state({ active: '합의', drag: 'insert', ghost: '<b>김도윤</b><span>외 1명</span>' });
export const 끝에_붙이기 = state({ active: '합의', drag: 'append', ghost: '<b>김도윤</b><span>외 1명</span>' });
export const 다른_단계로_옮기기 = state({ active: '승인', over: '합의', drow: 1, ghost: '<b>강민호</b><span>생산본부</span>' });
export const 담당자_찾기_결과_없음 = state({ active: '승인', query: '홍길동' });
export const 업무별_결재_프로세스_펼침 = state({ active: '승인', expand: true });
export const 저장한_결재선_불러오기 = state({ active: '승인', tab: 'tpl' });
export const Template_이름_입력 = state({ active: '승인', modal: true });

// ── Do · Don't (① ② ③): 미리보기만 ──
const mini = (inner) => '<div class="sb-mini">' + inner + '</div>';
const ONE = { 승인: [['설계1팀', '정우진', 'wjjung']] };
const lineOnly = (people, active = '승인') => { const keep = LINE[active]; LINE[active] = people; const h = line(active); LINE[active] = keep; return h; };
// 결재선 지정 섹션 헤더 오른쪽 버튼: 색만 바꿔 비교
const lineBtns = (del) => '<div class="seach_arm"><div class="leftbt"><h4>결재선 지정</h4></div><div class="rightbt">' +
  btn('행 추가', 'btn--secondary btn--outlined') + btn('행 삭제', del) + btn('결재선 지정', 'btn--secondary btn--outlined') + '</div></div>';
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    { title: '끌어다 놓기와 넣기 · 빼기 버튼을 함께 둡니다',
      do: [mini('<div class="sb-pick-demo">' + move('승인') + lineOnly(ONE.승인) + '</div>'),
        '담당자 목록과 결재선 사이에 넣기 → · 빼기 ← 버튼을 두어, 체크한 담당자를 버튼으로도 넣고 뺍니다. 키보드로도 결재선을 지정할 수 있습니다.'],
      dont: [mini(lineOnly(ONE.승인)),
        '끌어다 놓기만 되면 마우스를 쓰지 못하는 사용자는 결재선을 지정할 수 없습니다.'] },
    { title: '빈 단계에는 빈 상태 안내를 둡니다',
      do: [mini(lineOnly([], '수신')), '단계가 비면 표 아래 빈 자리에 그림과 안내를 두어 무엇을 하면 되는지 알립니다. 끌어온 사람을 이 자리에 놓습니다.'],
      dont: [mini(lineOnly([], '수신').replace(/<div class="pick-dropzone[\s\S]*?<\/div><\/div>/, '')), '헤더만 남기면 비어 있는 것인지 불러오는 중인지 알 수 없습니다.'] },
    { title: '버튼 색은 업무 동작에 맞춰 정합니다',
      do: [mini(lineBtns('btn--destructive btn--outlined')), '지우는 동작([행 삭제])은 destructive로 구분하고, [행 추가] · [결재선 지정]은 secondary로 둡니다.'],
      dont: [mini(lineBtns('btn--secondary btn--outlined')), '셋이 같은 색이면 지우는 버튼을 다른 버튼과 구분하기 어렵습니다.'] },
  ]),
};
const optSrc = (code) => ({ controls: { disable: true }, docs: { source: { language: 'html', code } } });
const OPT_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>';

const OPT_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

// ── 시안: A 결재선 표(추천, 위 「결재선 지정」) · B 가로 단계 흐름 · C 세로 타임라인 ──
const STEPS = [['done', '기안', '김도윤', '완료 · 10-12 09:10', ''], ['done', '합의', '박지훈', '완료 · 10-12 14:32', '토크 기준 표를 2장으로 옮겨 주세요.'], ['current', '승인', '정우진', '결재 중', ''], ['', '승인', '이서연', '대기', ''], ['', '수신', '최하은', '대기', '']];
const step = ([s, role, name, state, note], vertical) => '<li class="approval-flow__step' + (s ? ' is-' + s : '') + '"' + (s === 'current' ? ' aria-current="step"' : '') + '>' +
  '<span class="approval-flow__mark" aria-hidden="true">' + (s === 'done' ? OPT_CHECK : s === 'rejected' ? OPT_X : '') + '</span>' +
  '<span class="approval-flow__role">' + role + '</span><span class="approval-flow__name">' + name + '</span><span class="approval-flow__state">' + state + '</span>' +
  (vertical && note ? '<p class="approval-flow__note">' + note + '</p>' : '') + '</li>';
const FLOW = '<ol class="approval-flow" aria-label="결재 진행">' + STEPS.map((s) => step(s, false)).join('') + '</ol>';
const TIMELINE = '<ol class="approval-flow approval-flow--vertical" aria-label="결재 진행">' + STEPS.map((s) => step(s, true)).join('') + '</ol>';
// 단계가 넘어가는 움직임(DS-ADR-067)은 그려질 때 한 번이라, 카드가 화면에 들어올 때 한 번 다시 그리고 [다시 보기]로 또 볼 수 있게 함
const REPLAY_ICO = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/></svg>';
const replayable = (markup, cls) => {
  const d = document.createElement('div');
  d.className = 'sb-flow-replay';
  d.innerHTML = '<div class="' + cls + '" data-flow>' + markup + '</div>' +
    '<div class="sb-row"><button type="button" class="btn btn--secondary btn--outlined btn--sm">' + REPLAY_ICO + '다시 보기</button></div>';
  const play = () => { d.querySelector('[data-flow]').innerHTML = markup; };
  d.querySelector('.btn').addEventListener('click', play);
  if (window.IntersectionObserver) {
    const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); play(); } }, { threshold: 0.6 });
    io.observe(d);
  }
  return d;
};
export const 시안_가로_단계 = { parameters: optSrc(FLOW), render: () => replayable(FLOW, 'sb-field--steps') };
export const 시안_세로_타임라인 = { parameters: optSrc(TIMELINE), render: () => replayable(TIMELINE, 'sb-field') };

// 반려 단계(.is-rejected): 표식 · 상태 글자가 위험색. 그 뒤 단계는 남은 단계 모양 그대로
const REJECTED = [STEPS[0], ['done', '합의', '박지훈', '완료 · 10-12 14:32', ''], ['rejected', '승인', '정우진', '반려 · 10-13 10:05', '시험 조건이 빠져 있습니다. 보완한 뒤 다시 올려 주세요.'], STEPS[3], STEPS[4]];
const FLOW_REJECTED = '<ol class="approval-flow" aria-label="결재 진행">' + REJECTED.map((s) => step(s, false)).join('') + '</ol>';
const TIMELINE_REJECTED = '<ol class="approval-flow approval-flow--vertical" aria-label="결재 진행">' + REJECTED.map((s) => step(s, true)).join('') + '</ol>';
export const 시안_가로_단계_반려 = { parameters: optSrc(FLOW_REJECTED), render: () => replayable(FLOW_REJECTED, 'sb-field--steps') };
export const 시안_세로_타임라인_반려 = { parameters: optSrc(TIMELINE_REJECTED), render: () => replayable(TIMELINE_REJECTED, 'sb-field') };

// 단계 이름 한 줄(.approval-flow--label, DS-ADR-066): 등록 창처럼 역할 · 상태 없이 단계 이름만 둘 때
const LABEL_STEPS = [['done', '속성 설정'], ['current', '첨부 파일'], ['', '결재선 지정'], ['', '확인']];
const FLOW_LABEL = '<ol class="approval-flow approval-flow--label" aria-label="등록 단계">' + LABEL_STEPS.map(([s, name]) =>
  '<li class="approval-flow__step' + (s ? ' is-' + s : '') + '"' + (s === 'current' ? ' aria-current="step"' : '') + '><span class="approval-flow__mark" aria-hidden="true">' + (s === 'done' ? OPT_CHECK : '') + '</span>' +
  '<span class="approval-flow__name">' + name + '</span></li>').join('') + '</ol>';
export const 단계_이름_한_줄 = { parameters: optSrc(FLOW_LABEL), render: () => replayable(FLOW_LABEL, 'sb-field--wide') };
