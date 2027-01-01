// Data Display/Table: 문서 화면은 Table.mdx. Figma 짝 = Table component · Header · Cell, DS 클래스 = .grid-table (바깥 컨테이너 .table_list › .list)
// 제품 목록 그리드는 상용 그리드 라이브러리가 그림: .grid-table 은 같은 그리드 토큰으로 그리는 HTML 표(라이브러리 없이 쓰는 목록 · 문서 · 화면 예시)
// 값 = 헤더 행 34 · 행 30 · 글자 12 · 세로선 · 얼룩 행 · 가운데 정렬, 긴 글만 왼쪽: components.css 주석
import { matrix } from './_matrix.js';
import { windchill, isOotb } from './_windchill.js';
import { enablePseudo } from './_pseudo.js';
import { doDont } from './_dodont.js';
import { emptyArt } from './_illustrations.js';

const STATUS = { 작업: ['info', '작업 중'], 검토: ['warning', '검토 중'], 승인: ['success', '승인'] };
const ROWS = [
  ['DOC-2610-0013', '브레이크 캘리퍼 조립 사양서', 'B.2', '작업', '김도윤', '2026-10-13'],
  ['DOC-2610-0012', '하우징 재질 변경 검토 보고서', 'A.3', '검토', '이서연', '2026-10-12'],
  ['DOC-2610-0011', '커넥터 핀 배열 설계 기준', 'A.1', '작업', '박지훈', '2026-10-10'],
  ['DOC-2610-0010', '브래킷 체결 토크 시험 성적서', 'C.1', '승인', '최하은', '2026-10-08'],
  ['DOC-2610-0009', '방열판 핀 간격 해석 자료', 'B.1', '승인', '정우진', '2026-10-06'],
];
const chip = (k) => '<span class="status-chip status-chip--' + STATUS[k][0] + '">' + STATUS[k][1] + '</span>';
const ck = (label, on = false) => '<label class="checkbox"><input type="checkbox" aria-label="' + label + '"' + (on ? ' checked' : '') + '></label>';
const COLS = '<colgroup><col style="width:52px"><col style="width:44px"><col style="width:132px"><col><col style="width:64px"><col style="width:96px"><col style="width:84px"><col style="width:104px"></colgroup>';
const HEAD = '<thead><tr><th class="is-lead">No.</th><th class="is-lead is-lead-end">' + ck('전체 선택') + '</th><th>문서 번호</th><th>문서 명</th><th>버전</th><th>작업현황</th><th>등록자</th><th>등록일</th></tr></thead>';

// 행 하나: sel = 선택한 행(체크 + 선택 바탕), ps = 정지 화면 상태 클래스(.ps-hover), linkPs = 링크 상태 클래스(.ps-focus-visible)
const row = (r, i, { sel = false, ps = '', linkPs = '' } = {}) => {
  const cls = [sel ? 'is-selected' : '', ps].filter(Boolean).join(' ');
  return '<tr' + (cls ? ' class="' + cls + '"' : '') + (sel ? ' aria-selected="true"' : '') + '>' +
    '<td class="is-lead">' + (i + 1) + '</td><td class="is-lead is-lead-end">' + ck(r[0] + ' 선택', sel) + '</td>' +
    '<td><a href="#" class="grid-custom-rows-link' + (linkPs ? ' ' + linkPs : '') + '">' + r[0] + '</a></td><td class="is-left">' + r[1] + '</td>' +
    '<td><a href="#" class="grid-link" aria-label="' + r[2] + ' 버전 이력 (' + r[0] + ')">' + r[2] + '</a></td><td>' + chip(r[3]) + '</td><td>' + r[4] + '</td><td>' + r[5] + '</td></tr>';
};
const table = (rows, head = true) => '<table class="grid-table">' + COLS + (head ? HEAD : '') + '<tbody>' + rows + '</tbody></table>';
const wrap = (t, w = '760px') => '<div style="max-width:' + w + '"><div class="table_list"><div class="list">' + t + '</div></div></div>';
const html = (code) => ({ controls: { disable: true }, docs: { source: { language: 'html', code } } });

// Windchill OOTB: 홈 화면 표의 열 이름과 객체 이름을 쓴다
const WC = windchill([['문서 번호', '번호'], ['문서 명', '이름'], ['작업현황', '상태'], [/DOC-2610-00(\d\d)/g, '00000000$1'], ['브레이크 캘리퍼 조립 사양서', '고전압 배터리 팩'], ['하우징 재질 변경 검토 보고서', '배터리 시스템'], ['커넥터 핀 배열 설계 기준', '구동 모터 데이터시트'], ['브래킷 체결 토크 시험 성적서', '차체 및 섀시'], ['방열판 핀 간격 해석 자료', '서스펜션 어셈블리'], [/승인(?!됨| 중)/g, '승인됨']], { outlineChips: true });

export default {
  title: '공통/Data Display/Table',
  id: 'data-display-table',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Table.mdx
  decorators: [WC.decorator],
  parameters: { docs: { source: { language: 'html', transform: WC.transform } } },
};

// ── 예시: 문서 검색 결과처럼. 섹션 헤더(.seach_arm) + 표, 두 번째 행 선택 ──
const LIST = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>';
const XLS = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l4 6M11 9l-4 6M14.5 9H18M14.5 12H18M14.5 15H18"/></svg>';   // Button 엑셀 아이콘과 같은 모양
// 결과 헤더: 기본 · 0건 예시가 같은 헤더를 쓰고 결과 수 · 내보내기 가능 여부만 다름
const resultHead = (n) => '<div class="seach_arm"><div class="leftbt">' + LIST + '<h4>검색 결과 (' + n + ')</h4></div>' +
  '<div class="rightbt"><button type="button" class="btn btn--excel"' + (n ? '' : ' disabled') + '>' + XLS + 'Excel</button></div></div>';
const SRC = [
  '<div class="seach_arm"><div class="leftbt">…<h4>검색 결과 (5)</h4></div><div class="rightbt">…</div></div>',
  '<div class="table_list"><div class="list">',
  '  <table class="grid-table">',
  '    <colgroup>…</colgroup>',
  '    <thead><tr><th>No.</th><th>문서 번호</th><th>문서 명</th><th>버전</th><th>작업현황</th><th>등록일</th></tr></thead>',
  '    <tbody>',
  '      <tr><td>1</td><td><a href="#" class="grid-custom-rows-link">DOC-2610-0013</a></td><td class="is-left">브레이크 캘리퍼 조립 사양서</td>',
  '          <td><a href="#" class="grid-link" aria-label="B.2 버전 이력 (DOC-2610-0013)">B.2</a></td>',
  '          <td><span class="status-chip status-chip--info">작업 중</span></td><td>2026-10-13</td></tr>',
  '      <tr class="is-selected" aria-selected="true">…</tr>',
  '    </tbody>',
  '  </table>',
  '</div></div>',
].join('\n');
export const 기본 = {
  parameters: html(SRC),
  render: () => '<div style="max-width:760px">' + resultHead(ROWS.length) + '<div class="table_list"><div class="list">' + table(ROWS.map((r, i) => row(r, i, { sel: i === 1 })).join('')) + '</div></div></div>',
};

// ── 결과 0건: 헤더 행은 그대로, 표 아래 빈 상태(검색 결과 없음 = 기본 .empty + [검색 조건 초기화]), 내보내기는 누를 수 없음 ──
// 일러스트 = 그림 자산(솔리드 · 라인, 브랜드 파일이 고름). 표 헤더 행 바로 아래라 작은 크기(.grid-table + .empty)
const EMPTY_HIT = (actions = true) => '<div class="empty" role="status">' + emptyArt('search') + '<p class="empty__title">조건에 맞는 문서가 없습니다</p>' +
  '<p class="empty__desc">기간을 넓히거나 작업현황을 \'전체\'로 바꿔 주십시오.</p>' +
  (actions ? '<div class="empty__actions"><button type="button" class="btn btn--secondary btn--transparent">검색 조건 초기화</button></div>' : '') + '</div>';
const ZERO = resultHead(0) +
  '<div class="table_list"><div class="list"><table class="grid-table">' + COLS + HEAD.replace('aria-label="전체 선택"', 'aria-label="전체 선택" disabled') + '<tbody></tbody></table>' +
  EMPTY_HIT() + '</div></div>';
export const 결과_0건 = {
  parameters: html(ZERO),
  render: () => '<div style="max-width:760px">' + ZERO + '</div>',
};

// ── 편집 표: 일괄 등록처럼 셀 안에 입력 필드. 회색 판 + 흰 입력 상자 ──
const EROWS = [['설계 사양서', '브레이크 캘리퍼 조립 사양서', '김도윤'], ['시험 성적서', '', '김도윤'], ['도면', '하우징 3D 모델', '김도윤']];
const sel = (label, v) => '<select class="select" aria-label="' + label + '">' + ['설계 사양서', '시험 성적서', '도면'].map((o) => '<option' + (o === v ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>';
const ECOLS = '<colgroup><col style="width:52px"><col style="width:44px"><col style="width:150px"><col><col style="width:120px"></colgroup>';
const EHEAD = '<thead><tr><th class="is-lead">No.</th><th class="is-lead is-lead-end">' + ck('전체 선택') + '</th><th>문서 분류</th><th>문서 명</th><th>등록자</th></tr></thead>';
const erow = (r, i, on = false) => '<tr' + (on ? ' class="is-selected" aria-selected="true"' : '') + '><td class="is-lead">' + (i + 1) + '</td><td class="is-lead is-lead-end">' + ck((i + 1) + '행 선택', on) + '</td>' +
  '<td>' + sel((i + 1) + '행 문서 분류', r[0]) + '</td>' +
  '<td><input class="input" aria-label="' + (i + 1) + '행 문서 명" placeholder="문서 명 입력" value="' + r[1] + '"></td>' +
  '<td><input class="input" aria-label="' + (i + 1) + '행 등록자" value="' + r[2] + '" readonly></td></tr>';
const ESRC = [
  '<table class="grid-table grid-table--edit">',
  '  <thead>…</thead>',
  '  <tbody>',
  '    <tr><td class="is-lead">1</td><td class="is-lead is-lead-end"><label class="checkbox"><input type="checkbox" aria-label="1행 선택"></label></td>',
  '        <td><select class="select" aria-label="1행 문서 분류">…</select></td>',
  '        <td><input class="input" aria-label="1행 문서 명" placeholder="문서 명 입력"></td>',
  '        <td><input class="input" aria-label="1행 등록자" value="김도윤" readonly></td></tr>',
  '  </tbody>',
  '</table>',
].join('\n');
export const 편집 = {
  parameters: html(ESRC),
  render: () => wrap('<table class="grid-table grid-table--edit">' + ECOLS + EHEAD + '<tbody>' + EROWS.map((r, i) => erow(r, i, i === 2)).join('') + '</tbody></table>'),
};

// ── 셀 안 아이콘 버튼: Figma Cell Type=Actions 짝. 행마다 같은 동작을 아이콘 버튼으로(.button_group 간격 8), 이름은 「식별자 + 동작」 ──
const ico = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const ACT = [['내려받기', '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>']];
const actions = (id) => '<div class="button_group">' + ACT.map(([t, d]) => '<button type="button" class="btn btn--secondary btn--transparent btn--icon" aria-label="' + id + ' ' + t + '">' + ico(d) + '</button>').join('') + '</div>';
const ACOLS = '<colgroup><col style="width:52px"><col style="width:132px"><col><col style="width:84px"><col style="width:96px"></colgroup>';
const AHEAD = '<thead><tr><th>No.</th><th>문서 번호</th><th>문서 명</th><th>버전</th><th>내려받기</th></tr></thead>';
const arow = (r, i) => '<tr><td>' + (i + 1) + '</td><td><a href="#" class="grid-custom-rows-link">' + r[0] + '</a></td><td class="is-left">' + r[1] + '</td><td>' + r[2] + '</td><td>' + actions(r[0]) + '</td></tr>';
const ASRC = [
  '<td>',
  '  <div class="button_group">',
  '    <button type="button" class="btn btn--secondary btn--transparent btn--icon" aria-label="DOC-2610-0013 내려받기"><svg …/></button>',
  '  </div>',
  '</td>',
].join('\n');
export const 셀_안_버튼 = {
  parameters: html(ASRC),
  render: () => wrap('<table class="grid-table">' + ACOLS + AHEAD + '<tbody>' + ROWS.slice(0, 3).map(arow).join('') + '</tbody></table>'),
};

// ── 전체 상태: 행 상태. Hovered 는 마우스 상태를, 링크 Focused 는 키보드 상태를 정지 화면으로 ──
export const 전체_상태 = {
  parameters: html('<tr>…</tr>                                        <!-- Default -->\n<tr>…</tr>                                        <!-- 짝수 행 -->\n<tr class="is-selected" aria-selected="true">…</tr>  <!-- Selected -->'),
  render: () => {
    enablePseudo();
    const box = (rows) => '<div class="table_list" style="min-width:640px">' + table(rows, false) + '</div>';   // 바깥 컨테이너 = 테두리
    return matrix(['모습'], [
      ['Default', [box(row(ROWS[0], 0))]],
      ['짝수 행', [box(row(ROWS[0], 0) + row(ROWS[1], 1))]],
      ['Hovered', [box(row(ROWS[0], 0, { ps: 'ps-hover' }))]],
      ['Selected <code>.is-selected</code>', [box(row(ROWS[1], 1, { sel: true }))]],
      ['Selected · Hovered', [box(row(ROWS[1], 1, { sel: true, ps: 'ps-hover' }))]],
      ['링크 Focused', [box(row(ROWS[0], 0, { linkPs: 'ps-focus-visible' }))]],
    ]);
  },
};

// ── Do · Don't: 미리보기만, 코드는 위 예시 카드에. 열 넷으로 줄인 표 ──
const DCOLS = '<colgroup><col style="width:44px"><col style="width:120px"><col><col style="width:100px"></colgroup>';
const DHEAD = '<thead><tr><th class="is-lead is-lead-end">' + ck('전체 선택') + '</th><th>문서 번호</th><th>문서 명</th><th>작업현황</th></tr></thead>';
const ddZero = (withTable) => '<div style="width:100%;align-self:flex-start">' + resultHead(0) +
  '<div class="table_list"><div class="list">' + (withTable ? '<table class="grid-table">' + DCOLS + DHEAD.replace('aria-label="전체 선택"', 'aria-label="전체 선택" disabled') + '<tbody></tbody></table>' : '') +
  EMPTY_HIT(false) + '</div></div></div>';
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    // 근거:  ① (Carbon Data table · Atlassian Empty state) · 위 「결과 0건」 예시
    { title: '0건이어도 헤더 행을 유지합니다',
      do: [ddZero(true), '결과가 0건이어도 헤더 행을 두고 표 아래에 빈 상태를 둡니다. 어떤 열의 목록인지 알 수 있습니다.'],
      dont: [ddZero(false), '0건일 때 표를 통째로 숨기고 빈 상태만 두지 않습니다.'] },
  ]),
};
const optSrc = (code) => ({ controls: { disable: true }, docs: { source: { language: 'html', code } } });

// ── 시안: A 얼룩 줄(추천, 위 「기본」) · B 줄 선 · C 넓게 ──
const optTable = (cls) => '<div class="table_list"><div class="list">' + table(ROWS.map((r, i) => row(r, i)).join('')).replace('class="grid-table"', 'class="grid-table ' + cls + '"') + '</div></div>';
// ── 머리와 정렬: 1 짙은 머리 · 가운데 정렬(기존 시스템 그리드와 같은 모양) · 2 옅은 머리 · 글 왼쪽 정렬(추천). 두 번째 행 선택 ──

// 머리 칸: 정렬되는 머리(.is-sortable + aria-sort) · 정렬 화살표(.grid-sort) · 열 메뉴 버튼(.grid-col-menu). 마우스를 올리면 머리 바탕이 한 단계 진해짐
const ARROW_DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></svg>';
const CHEVRON_DOWN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const SORT_IDLE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/></svg>';
const MORE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/></svg>';
const gth = (t, sort, cls = '') => '<th class="' + cls + 'is-sortable" tabindex="0" title="' + t + '"' + (sort ? ' aria-sort="' + sort + '"' : '') + '><span class="grid-th"><span class="grid-th__label">' + t + '</span><span class="grid-th__icons">' +
  '<span class="grid-sort" aria-hidden="true">' + (sort ? ARROW_DOWN : SORT_IDLE) + '</span><button type="button" class="grid-col-menu" aria-label="' + t + ' 열 메뉴" aria-haspopup="menu">' + MORE + '</button></span></span></th>';
const SORT_COLS = '<colgroup><col style="width:150px"><col><col style="width:150px"><col style="width:110px"></colgroup>';
const sortRows = (dir) => ROWS.slice(0, 4).sort((a, b) => (a[5] < b[5] ? -1 : 1) * (dir === 'ascending' ? 1 : -1))
  .map((r) => '<tr><td><a href="#" class="grid-custom-rows-link">' + r[0] + '</a></td><td class="is-left">' + r[1] + '</td><td>' + r[5] + '</td><td>' + chip(r[3]) + '</td></tr>').join('');
const sortTable = (dir) => '<div class="table_list"><div class="list"><table class="grid-table">' + SORT_COLS +
  '<thead><tr>' + gth('문서 번호') + gth('문서 명') + gth('최종 수정 날짜', dir) + gth('작업현황') + '</tr></thead><tbody>' + sortRows(dir) + '</tbody></table></div></div>';
export const 머리_정렬과_열_메뉴 = {
  parameters: optSrc(sortTable('descending')),
  render: () => {
    const el = document.createElement('div'); el.className = 'sb-field--table';
    let dir = 'descending';
    const draw = () => { el.innerHTML = sortTable(dir); };
    const flip = (th) => { if (th && th.title === '최종 수정 날짜') { dir = dir === 'descending' ? 'ascending' : 'descending'; draw(); el.querySelector('th[aria-sort]').focus(); } };
    el.addEventListener('click', (e) => { if (!e.target.closest('.grid-col-menu')) flip(e.target.closest('th.is-sortable')); });
    el.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('.grid-col-menu')) { const th = e.target.closest('th.is-sortable'); if (th) { e.preventDefault(); flip(th); } } });
    draw();
    return el;
  },
};
// 강조 열: 꼭 봐야 하는 열 하나(최종 수정 날짜)의 머리 · 칸에 .is-highlight. 얼룩 줄 · 마우스 올린 줄에서도 칸은 강조 색 그대로(PLM 웹 · Windchill OOTB 모두 노랑, DS-ADR-096)
const HL_COLS = '<colgroup><col style="width:150px"><col><col style="width:84px"><col style="width:170px"><col style="width:110px"></colgroup>';
const hlTable = () => '<div class="table_list"><div class="list"><table class="grid-table">' + HL_COLS +
  '<thead><tr>' + gth('문서 번호') + gth('문서 명') + gth('버전') + gth('최종 수정 날짜', 'descending', 'is-highlight ') + gth('작업현황') + '</tr></thead><tbody>' +
  ROWS.map((r, i) => '<tr' + (i === 2 ? ' class="is-selected" aria-selected="true"' : '') + '><td><a href="#" class="grid-custom-rows-link">' + r[0] + '</a></td><td class="is-left">' + r[1] + '</td><td>' + r[2] + '</td><td class="is-highlight">' + r[5] + '</td><td>' + chip(r[3]) + '</td></tr>').join('') +
  '</tbody></table></div></div>';
export const 강조_열 = { parameters: optSrc(hlTable()), render: () => '<div class="sb-field--table">' + hlTable() + '</div>' };
// 2 = 표 패널(.table-panel) 안에 옅은 머리 표 + 줄 상태 선(.status-row--*). 줄을 고르면 패널 머리가 선택 상태(.is-selected)로 바뀜
const srow = (r, i, sel) => row(r, i, { sel }).replace(/<tr( class="([^"]*)")?/, (m, c, cls) => '<tr class="' + [cls, 'status-row--' + STATUS[r[3]][0]].filter(Boolean).join(' ') + '"');
const subtle = (picked) => { const n = picked.length; return '<section class="table-panel">' +
  '<header class="table-panel__head' + (n ? ' is-selected' : '') + '"><h3 class="table-panel__title" aria-live="polite">' + (n ? n + '개 선택됨' : '검색 결과 (' + ROWS.length + ')') + '</h3>' +
  '<button type="button" class="btn btn--secondary btn--transparent" data-clear' + (n ? '' : ' hidden') + '>선택 취소</button>' +
  '<div class="table-panel__actions"><button type="button" class="btn btn--primary btn--outlined" data-bulk' + (n ? '' : ' hidden') + '>선택 일괄 결재</button><button type="button" class="btn btn--excel">' + XLS + 'Excel</button></div></header>' +
  '<div class="table-panel__scroll">' + table(ROWS.map((r, i) => row(r, i, { sel: picked.includes(i) })).join('')) + '</div></section>'; };
const wireSelection = (el) => {
  const head = el.querySelector('.table-panel__head'), title = el.querySelector('.table-panel__title'), all = el.querySelector('thead input[type="checkbox"]');
  const boxes = [...el.querySelectorAll('tbody input[type="checkbox"]')];
  const sync = () => {
    const n = boxes.filter((b) => b.checked).length;
    boxes.forEach((b) => { const tr = b.closest('tr'); tr.classList.toggle('is-selected', b.checked); tr.setAttribute('aria-selected', String(b.checked)); });
    all.checked = n === boxes.length; all.indeterminate = n > 0 && n < boxes.length;
    head.classList.toggle('is-selected', n > 0); title.textContent = n ? n + '개 선택됨' : '검색 결과 (' + boxes.length + ')';
    head.querySelectorAll('[data-clear], [data-bulk]').forEach((b) => { b.hidden = !n; });
  };
  el.addEventListener('change', (e) => { if (e.target === all) boxes.forEach((b) => { b.checked = all.checked; }); sync(); });
  head.querySelector('[data-clear]').addEventListener('click', () => { boxes.forEach((b) => { b.checked = false; }); sync(); });
  sync();
  return el;
};
const subtleStory = (picked) => ({ parameters: optSrc(subtle(picked)), render: () => { const el = document.createElement('div'); el.className = 'sb-field--table'; el.innerHTML = subtle(picked); return wireSelection(el); } });
export const 패널_헤더_선택 = subtleStory([1, 2]);

// 선택 동작 2 = 아래에 뜨는 동작 막대(.action-bar, DS-ADR-077). 패널 머리는 바뀌지 않고, 막대가 표 위에 떠서 줄을 밀지 않음
const abIcon = (d) => '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const AB = {
  sign: abIcon('<path d="M4 20h4L19 9l-4-4L4 16z"/>'),
  user: abIcon('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  del: abIcon('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
  x: abIcon('<path d="M6 6l12 12M18 6L6 18"/>'),
};
const abBtn = (ic, t) => '<button type="button" class="btn btn--secondary btn--transparent btn--on-inverse">' + AB[ic] + t + '</button>';
const actionBar = (n) => '<div class="action-bar" role="toolbar" aria-label="선택한 행 동작"' + (n ? '' : ' hidden') + '>' +
  '<span class="action-bar__count" aria-live="polite"><b>' + n + '</b>개 선택됨</span><span class="action-bar__divider"></span>' +
  abBtn('sign', '선택 일괄 결재') + abBtn('user', '담당자 변경') + abBtn('del', '삭제') +
  '<span class="action-bar__divider"></span><button type="button" class="btn btn--secondary btn--transparent btn--icon btn--on-inverse" aria-label="선택 취소" data-clear>' + AB.x + '</button></div>';
const barPanel = (picked) => '<section class="table-panel">' +
  '<header class="table-panel__head"><h3 class="table-panel__title">검색 결과</h3><div class="table-panel__actions"><button type="button" class="btn btn--excel">' + XLS + 'Excel</button></div></header>' +
  table(ROWS.map((r, i) => row(r, i, { sel: picked.includes(i) })).join('')).replace('class="grid-table"', 'class="grid-table"') +
  '<footer class="table-panel__footer">전체 ' + ROWS.length + '건</footer>' + actionBar(picked.length) + '</section>';
const wireBar = (el) => {
  const bar = el.querySelector('.action-bar'), num = bar.querySelector('b'), all = el.querySelector('thead input[type="checkbox"]');
  const boxes = [...el.querySelectorAll('tbody input[type="checkbox"]')];
  const sync = () => {
    const n = boxes.filter((b) => b.checked).length;
    boxes.forEach((b) => { const tr = b.closest('tr'); tr.classList.toggle('is-selected', b.checked); tr.setAttribute('aria-selected', String(b.checked)); });
    all.checked = n === boxes.length; all.indeterminate = n > 0 && n < boxes.length;
    bar.hidden = !n; num.textContent = n;
  };
  el.addEventListener('change', (e) => { if (e.target === all) boxes.forEach((b) => { b.checked = all.checked; }); sync(); });
  bar.querySelector('[data-clear]').addEventListener('click', () => { boxes.forEach((b) => { b.checked = false; }); sync(); });
  sync();
  return el;
};
export const 선택_동작_막대 = { parameters: optSrc(barPanel([1, 2])), render: () => { const el = document.createElement('div'); el.className = 'sb-field--table'; el.innerHTML = barPanel([1, 2]); return wireBar(el); } };

// ── 표 패널: 머리 · 도구 줄 · 표 · 바닥을 한 상자로 (DS-ADR-058) ──
const PANEL = '<section class="table-panel"><header class="table-panel__head"><h3 class="table-panel__title">내 작업</h3></header>' +
  '<div class="table-panel__toolbar"><button type="button" class="btn btn--secondary btn--transparent">작업</button></div>' +
  optTable('') + '<footer class="table-panel__footer">0개 선택됨</footer></section>';
export const 표_패널 = { parameters: optSrc(PANEL), render: () => PANEL };
// 바닥 줄 선택 개수(DS-ADR-085): 2 · 옅은 머리 표(줄 상태 선 포함)에서 줄을 고르면 바닥 줄 「N개 선택됨」이 브랜드색 반굵게(.is-selected). 패널 머리는 그대로
const PANEL_PICKED = '<section class="table-panel"><header class="table-panel__head"><h3 class="table-panel__title">내 작업</h3></header>' +
  '<div class="table-panel__scroll">' + table(ROWS.map((r, i) => row(r, i, { sel: i === 1 || i === 2 })).join('')) + '</div>' +
  '<footer class="table-panel__footer is-selected" aria-live="polite">2개 선택됨</footer></section>';
const wireFooter = (el, unit = '개 선택됨') => {
  const foot = el.querySelector('.table-panel__footer'), all = el.querySelector('thead input[type="checkbox"]');
  const boxes = [...el.querySelectorAll('tbody input[type="checkbox"]')];
  const sync = () => {
    const n = boxes.filter((b) => b.checked).length;
    boxes.forEach((b) => { const tr = b.closest('tr'); tr.classList.toggle('is-selected', b.checked); tr.setAttribute('aria-selected', String(b.checked)); });
    all.checked = n === boxes.length; all.indeterminate = n > 0 && n < boxes.length;
    foot.classList.toggle('is-selected', n > 0); foot.textContent = n + unit;
  };
  el.addEventListener('change', (e) => { if (e.target === all) boxes.forEach((b) => { b.checked = all.checked; }); sync(); });
  sync();
  return el;
};
export const 바닥_선택_개수 = { parameters: optSrc(PANEL_PICKED), render: () => { const el = document.createElement('div'); el.className = 'sb-field--table'; el.innerHTML = PANEL_PICKED; return wireFooter(el); } };

// ── 머리 두 가지와 앞 열 (DS-ADR-091): 짙은 머리 = 목록 화면의 주 표 · 옅은 머리(.grid-table--light) = 팝업 · 상세 탭 · 폼 안 표 ──
// 머리 칸 .grid-th: 글자 왼쪽 · 아이콘 오른쪽. 정렬 화살표는 늘 보이고(정렬 안 한 열은 흐리게), 열 메뉴는 머리에 올릴 때만
// 앞 열 .is-lead(No. · 체크): 얼룩 없이 흰 바탕. 마지막 앞 열(.is-lead-end) 오른쪽에 브랜드 두 줄 선
const APPR = [
  ['기안', '김도윤', '설계 1팀', 'dykim', '2026-11-27 09:12', ['success', '기안']],
  ['합의', '박지호', '품질보증팀', 'jhpark', '2026-11-27 14:40', ['success', '합의']],
  ['합의', '최하린', '생산기술팀', 'hrchoi', '2026-11-28 10:05', ['warning', '이의']],
  ['승인', '이서연', '설계 1팀', 'sylee', '2026-11-28 16:22', ['danger', '반려']],
  ['기안', '김도윤', '설계 1팀', 'dykim', '2026-12-01 11:30', ['success', '재기안']],
  ['승인', '이서연', '설계 1팀', 'sylee', '', ['', '대기']],
];
const APPR_COLS = '<colgroup><col style="width:48px"><col style="width:44px"><col style="width:96px"><col style="width:104px"><col><col style="width:104px"><col style="width:150px"><col style="width:96px"></colgroup>';
// cls 없음 = 검색 결과 표: 정렬(결재일) · 열 메뉴 · 열 너비 조절을 한 표에서 눌러 봄
const apprSorted = (dir) => [...APPR].sort((a, b) => (!a[4] || !b[4] ? (a[4] ? -1 : 1) : (a[4] < b[4] ? -1 : 1) * (dir === 'ascending' ? 1 : -1)));
const apprTable = (cls, dir = 'ascending') => '<div class="table_list' + (cls ? '' : ' table_list--scroll-x') + '"><div class="list"><table class="grid-table' + (cls ? ' ' + cls : '') + '"' + (cls ? '' : ' data-ds-resize') + '>' + APPR_COLS +
  '<thead><tr><th class="is-lead">No.</th><th class="is-lead is-lead-end">' + ck('전체 선택') + '</th>' + gth('구분') + gth('이름') + gth('부서') + gth('아이디') + gth('결재일', dir) + gth('결재') + '</tr></thead><tbody>' +
  apprSorted(dir).map((r, i) => '<tr' + (i === 2 ? ' class="is-selected" aria-selected="true"' : '') + '><td class="is-lead">' + (i + 1) + '</td><td class="is-lead is-lead-end">' + ck(r[1] + ' ' + r[0] + ' 선택', i === 2) + '</td>' +
    '<td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td><td><span class="status-chip' + (r[5][0] ? ' status-chip--' + r[5][0] : '') + '">' + r[5][1] + '</span></td></tr>').join('') +
  '</tbody></table></div></div>';
export const 머리_짙게_앞_열 = {
  parameters: optSrc(apprTable('')),
  render: () => {
    const el = document.createElement('div'); el.className = 'sb-field--table';
    let dir = 'ascending';
    const draw = () => { el.innerHTML = apprTable('', dir); if (window.dsTableInit) window.dsTableInit(el); };
    const flip = (e) => {
      const th = e.target.closest('th.is-sortable');
      if (!th || th.title !== '결재일' || e.target.closest('.grid-col-menu, .grid-resize')) return;
      e.preventDefault(); dir = dir === 'ascending' ? 'descending' : 'ascending'; draw(); el.querySelector('th[aria-sort]').focus();
    };
    el.addEventListener('click', flip);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') flip(e); });
    draw();
    return el;
  },
};
// ── 열 필터 · 걸린 조건 · 왼쪽 열 고정 (DS-ADR-104 · 106, js/table.js) ──
// 필터 = 머리 바로 아래 줄, 데이터 열은 모두 채움. 건 값은 머리 바로 위 칩 줄에 모임. 줄을 거르는 일은 화면 몫이라 예시는 ds-filter-change 를 받아 줄을 숨김
const PARTS = [
  ['KR-PT-00130', '브래킷 어셈블리', 'B.2', '승인', '정우진', '2026-11-20', '알루미늄', '120 g', '아노다이징'],
  ['KR-PT-00131', '하우징 커버', 'A.3', '검토', '송하늘', '2026-11-18', '알루미늄', '127 g', '도금'],
  ['KR-PT-00140', '가스켓 실', 'A.1', '승인', '임재원', '2026-11-10', '고무', '14 g', '없음'],
  ['KR-PT-00141', '마운팅 플레이트', 'C.1', '작업', '정우진', '2026-11-02', '강', '340 g', '도금'],
  ['KR-PT-00150', '샤프트 부싱', 'A.2', '승인', '임재원', '2026-10-28', '황동', '58 g', '없음'],
  ['KR-PT-00151', '커넥터 핀', 'A.1', '작업', '임재원', '2026-10-21', '황동', '6 g', '도금'],
];
const PCOLS = ['부품 번호', '부품 명', '버전', '작업현황', '등록자', '등록일', '재질', '중량', '표면 처리'];
const PSELECT = { 버전: 1, 작업현황: 1, 등록자: 1, 재질: 1, '표면 처리': 1 };
const pval = (r, i) => (i === 3 ? STATUS[r[3]][1] : r[i]);
const pfilter = (name, i, on) => {
  if (!PSELECT[name]) return '<input class="input" aria-label="' + name + ' 필터" data-ds-chip="' + name + '" placeholder="' + { '부품 번호': '번호', '부품 명': '이름', 등록일: '날짜', 중량: '중량' }[name] + '">';
  const opts = [...new Set(PARTS.map((r) => pval(r, i)))].sort();
  return '<select class="select" data-ds-filter data-ds-chip="' + name + '" aria-label="' + name + ' 필터"><option>전체</option>' + opts.map((o) => '<option' + (on[name] === o ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>';
};
const APPLIED_BAR = '<div class="applied-filters" role="group" aria-label="적용한 조건" hidden><ul class="applied-filters__list"></ul><button type="button" class="btn btn--secondary btn--transparent btn--sm">모두 해제</button></div>';
const partTable = ({ freeze = 0, filter = false, on = {} } = {}) => '<div class="table_list table_list--scroll-x">' + (filter ? APPLIED_BAR : '') + '<div class="list"' + (freeze ? ' tabindex="0" role="region" aria-label="부품 목록, 가로로 밀어 보기"' : '') + '><table class="grid-table"' + (freeze ? ' data-ds-freeze="' + freeze + '"' : '') + ' aria-label="부품 목록">' +
  '<colgroup><col class="pick-col--no"><col class="pick-col--check">' + '<col class="pick-col--data">'.repeat(PCOLS.length) + '</colgroup>' +
  '<thead><tr><th>No.</th><th class="is-lead-end">' + ck('전체 선택') + '</th>' + PCOLS.map((c) => gth(c, c === '등록일' ? 'descending' : '')).join('') + '</tr>' +
  (filter ? '<tr class="grid-filter-row"><th></th><th class="is-lead-end"></th>' + PCOLS.map((c, i) => '<th>' + pfilter(c, i, on) + '</th>').join('') + '</tr>' : '') + '</thead><tbody>' +
  PARTS.map((r, i) => '<tr><td class="is-lead">' + (i + 1) + '</td><td class="is-lead is-lead-end">' + ck(r[0] + ' 선택') + '</td>' +
    r.map((v, c) => '<td' + (c === 1 ? ' class="is-left"' : '') + '>' + (c === 0 ? '<a href="#" class="grid-custom-rows-link">' + v + '</a>' : c === 3 ? chip(v) : v) + '</td>').join('') + '</tr>').join('') +
  '</tbody></table></div></div>';
const partDemo = (code) => {
  const el = document.createElement('div');
  el.className = 'sb-field--table';
  el.innerHTML = code;
  el.addEventListener('ds-filter-change', (e) => {
    el.querySelectorAll('tbody tr').forEach((tr, n) => {
      tr.hidden = !e.detail.every((f) => { const i = PCOLS.indexOf(f.name), v = pval(PARTS[n], i); return PSELECT[f.name] ? v === f.value : v.toLowerCase().includes(f.value.toLowerCase()); });
    });
  });
  el.addEventListener('click', (e) => { if (e.target.closest('a[href="#"]')) e.preventDefault(); });
  return el;
};
const FILTERED = partTable({ filter: true, on: { 작업현황: '승인', 등록자: '임재원' } }), FROZEN = partTable({ freeze: 3 });
export const 열_필터와_걸린_조건 = { parameters: optSrc(FILTERED), render: () => partDemo(FILTERED) };
export const 왼쪽_열_고정 = { parameters: optSrc(FROZEN), render: () => partDemo(FROZEN) };
export const 머리_옅게_브랜드_선 = { parameters: optSrc(apprTable('grid-table--light')), render: () => '<div class="sb-field--table">' + apprTable('grid-table--light') + '</div>' };

// ── 열 너비 조절(data-ds-resize, js/table.js): 1 머리 칸 사이 짧은 선 · 2 머리에 선 없이 올린 칸을 칠함(.grid-table--header-fill) ──
const PJ = [
  ['PJ-2611-0004', '전동 브레이크 하우징 양산', '김도윤', '진행 중', '2026-11-03', '2027-02-26'],
  ['PJ-2611-0003', '커넥터 핀 배열 개선', '이서연', '준비 중', '2026-11-10', '2027-01-29'],
  ['PJ-2610-0002', '방열판 핀 간격 최적화', '박지훈', '진행 중', '2026-10-19', '2026-12-31'],
  ['PJ-2610-0001', '브래킷 체결 구조 변경', '최하은', '완료', '2026-10-05', '2026-11-20'],
];
const RHEAD = ['프로젝트 코드', '프로젝트 명', 'PM', '상태', '시작일', '종료일'];
const resizeTable = (cls, hoverAt = -1) => '<div class="table_list table_list--scroll-x"><div class="list"><table class="grid-table' + (cls ? ' ' + cls : '') + '" data-ds-resize>' +
  '<colgroup><col style="width:120px"><col style="width:200px"><col style="width:88px"><col style="width:88px"><col style="width:112px"><col style="width:112px"></colgroup>' +
  '<thead><tr>' + RHEAD.map((h, i) => '<th' + (i === hoverAt ? ' class="ps-hover"' : '') + '>' + h + '</th>').join('') + '</tr></thead><tbody>' +
  PJ.map((r) => '<tr>' + r.map((v, i) => '<td' + (i === 1 ? ' class="is-left"' : '') + '>' + (i ? v : '<a href="#" class="grid-custom-rows-link">' + v + '</a>') + '</td>').join('') + '</tr>').join('') + '</tbody></table></div></div>';
const resizeStory = (cls, hoverAt) => ({ parameters: optSrc(resizeTable(cls)), render: () => { if (hoverAt >= 0) enablePseudo(); return partDemo(resizeTable(cls, hoverAt)); } });
export const 너비_조절_짧은_선 = resizeStory('');
// 행 상태 선: 행 왼쪽 끝에 상태 색 선(.status-row--*)
const STATUS_ROWS = '<div class="table_list"><div class="list">' + table(ROWS.map((r, i) => srow(r, i, false)).join('')) + '</div></div>';
export const 행_상태_선 = { parameters: optSrc(STATUS_ROWS), render: () => '<div class="sb-field--table">' + STATUS_ROWS + '</div>' };

// 색 강조: 반대되는 값은 글자색(승인 · 반려), 단계가 여럿이면 상태 칩. 한 열에는 한 방식만
const YN = { 승인: 'ok', 반려: 'no' };
const COLOR_ROWS = [['DOC-2610-0013', '브레이크 캘리퍼 조립 사양서', '승인', '승인'], ['DOC-2610-0012', '하우징 재질 변경 검토 보고서', '반려', '검토'], ['DOC-2610-0011', '커넥터 핀 배열 설계 기준', '승인', '작업']];
const COLOR_TABLE = '<div class="table_list"><div class="list"><table class="grid-table"><colgroup><col style="width:150px"><col><col style="width:110px"><col style="width:110px"></colgroup>' +
  '<thead><tr><th>문서 번호</th><th>문서 명</th><th>검토 결과</th><th>작업현황</th></tr></thead><tbody>' +
  COLOR_ROWS.map((r) => '<tr><td><a href="#" class="grid-custom-rows-link">' + r[0] + '</a></td><td class="is-left">' + r[1] + '</td><td><b class="sb-yn sb-yn--' + YN[r[2]] + '">' + r[2] + '</b></td><td>' + chip(r[3]) + '</td></tr>').join('') + '</tbody></table></div></div>';
export const 색_강조 = { parameters: { controls: { disable: true } }, render: () => '<div class="sb-field--table">' + COLOR_TABLE + '</div>' };

// ── LLM 어시스턴트의 표(앱에 있는 것만): 표 상자 + 가로선만 있는 표. 번호 열만 링크 ──
const llmPanel = (title, right, head, rows, cols) => '<section class="table-panel"><header class="table-panel__head"><h3 class="table-panel__title">' + title + '</h3><div class="table-panel__actions">' + right + '</div></header>' +
  '<div class="list"><table class="grid-table grid-table--message"><colgroup>' + cols.map((w) => '<col' + (w ? ' style="width:' + w + 'px"' : '') + '>').join('') + '</colgroup><thead><tr>' + head.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.join('') + '</tbody></table></div></section>';
const llmLink = (t) => '<a href="#" class="grid-custom-rows-link">' + t + '</a>';
const llmRow = (cells, attrs = '') => '<tr' + attrs + '>' + cells.map((c) => '<td>' + c + '</td>').join('') + '</tr>';
const LINK_ICON = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5"/><path d="M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5"/></svg>';
const LLM_LIST = llmPanel('부품 목록 (3건)', '', ['번호', '이름', '버전', '수정일'],
  [['KR-PT-00130', '브래킷 어셈블리', 'B.2', '2026-11-20'], ['KR-PT-00134', '브래킷 커버', 'A.3', '2026-11-18'], ['KR-PT-00138', '브래킷 고정 볼트', 'A.1', '2026-11-10']].map(([n, ...r]) => llmRow([llmLink(n), ...r])), [150, 0, 80, 120]);
const LLM_REL = llmPanel('관련 문서', '<button type="button" class="btn btn--secondary btn--outlined btn--sm">' + LINK_ICON + '문서 연결</button>', ['번호', '이름', '버전', '<span class="sr-only">연결 해제</span>'],
  ROWS.slice(0, 2).map((r) => llmRow([llmLink(r[0]), r[1], r[2], '<a href="#" class="grid-link" role="button" aria-label="' + r[0] + ' 연결 해제">연결 해제</a>'])), [150, 0, 80, 96]);
const llmPick = (r, on, linked) => llmRow(['<label class="radio"><input type="radio" name="llm-pick" aria-label="' + r[0] + ' 선택"' + (on ? ' checked' : '') + (linked ? ' disabled' : '') + '><span class="radio__mark"></span></label>', r[0], r[1] + (linked ? ' · 연결됨' : '')], linked ? ' aria-disabled="true"' : on ? ' class="is-selected" aria-selected="true"' : '');
const LLM_PICK = llmPanel('문서 연결', '', ['<span class="sr-only">선택</span>', '번호', '이름'], [llmPick(ROWS[0], false, true), llmPick(ROWS[1], true), llmPick(ROWS[2], false)], [44, 150, 0])
  .replace('</section>', '<footer class="table-panel__footer sb-pick-foot"><span>1개 선택됨</span><button type="button" class="btn btn--secondary btn--transparent">취소</button><button type="button" class="btn btn--primary btn--filled">연결</button></footer></section>');
const llmStory = (code) => ({ parameters: optSrc(code), render: () => '<div class="sb-field--table">' + code + '</div>' });
export const LLM_목록 = llmStory(LLM_LIST);
export const LLM_관련_표 = llmStory(LLM_REL);
export const LLM_고르는_표 = llmStory(LLM_PICK);

// ── 트리 표: BOM처럼 단계가 있는 행. 접고 펴는 동작은 화면이 맡고, 스토리는 눌러 볼 수 있게 짧은 스크립트만 붙임 ──
const BOM = [   // 단계, 부품 번호, 부품 명, 버전, 수량, 작업현황, 하위 행이 있음
  [0, 'PT-2611-00427', '배터리 케이스 크로스 멤버', 'B.3', 1, '검토', true],
  [1, 'PT-2611-00431', '배터리 케이스 상부 커버', 'A.4', 1, '승인', true],
  [2, 'PT-2611-00502', '상부 커버 개스킷', 'A.1', 2, '승인', false],
  [2, 'PT-2611-00503', 'M6 플랜지 볼트', 'A.1', 24, '승인', false],
  [1, 'PT-2611-00436', '인버터 방열판', 'C.1', 2, '작업', true],
  [2, 'PT-2611-00511', '방열 패드', 'B.2', 4, '작업', false],
];
const BOM_TABLE = '<div class="table_list table_list--scroll-x"><div class="list" tabindex="0" role="region" aria-label="표, 가로로 밀어 보기"><table class="grid-table" role="treegrid" aria-label="BOM">' +
  '<colgroup><col style="width:210px"><col style="width:260px"><col style="width:72px"><col style="width:72px"><col style="width:104px"></colgroup>' +
  '<thead><tr><th>부품 번호</th><th>부품 명</th><th>버전</th><th>수량</th><th>작업현황</th></tr></thead><tbody>' +
  BOM.map((r) => '<tr aria-level="' + (r[0] + 1) + '"' + (r[6] ? ' aria-expanded="true"' : '') + '><td><div class="tree-cell" style="--tree-level:' + r[0] + '">' +
    (r[6] ? '<button type="button" class="tree-cell__toggle" aria-label="' + r[1] + ' 하위 부품">' + CHEVRON_DOWN + '</button>' : '<span class="tree-cell__toggle"></span>') +
    '<a href="#" class="grid-custom-rows-link">' + r[1] + '</a></div></td><td class="is-left">' + r[2] + '</td><td>' + r[3] + '</td><td class="is-right">' + r[4] + '</td><td>' + chip(r[5]) + '</td></tr>').join('') +
  '</tbody></table></div></div>';
const wireTree = (el) => {
  const rows = [...el.querySelectorAll('tbody tr')], level = (tr) => +tr.getAttribute('aria-level');
  el.addEventListener('click', (e) => {
    if (e.target.closest('a[href="#"]')) e.preventDefault();
    const b = e.target.closest('button.tree-cell__toggle'); if (!b) return;
    const tr = b.closest('tr'); tr.setAttribute('aria-expanded', String(tr.getAttribute('aria-expanded') !== 'true'));
    let hideFrom = Infinity;   // 접힌 행보다 깊은 행을 숨김
    rows.forEach((r) => {
      if (level(r) <= hideFrom) hideFrom = Infinity;
      r.hidden = hideFrom !== Infinity;
      if (!r.hidden && r.getAttribute('aria-expanded') === 'false') hideFrom = level(r);
    });
  });
  return el;
};
const tableEl = (code) => { const el = document.createElement('div'); el.className = 'sb-field--table'; el.innerHTML = code; return el; };
export const 트리_표 = { parameters: optSrc(BOM_TABLE), render: () => wireTree(tableEl(BOM_TABLE)) };

// ── 행 순서 바꾸기: 손잡이를 끌거나 Alt + ↑ ↓ (js/motion.js). No.는 옮긴 뒤 화면이 다시 매김 ──
const GRIP = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="6" cy="4" r="1.2"/><circle cx="10" cy="4" r="1.2"/><circle cx="6" cy="8" r="1.2"/><circle cx="10" cy="8" r="1.2"/><circle cx="6" cy="12" r="1.2"/><circle cx="10" cy="12" r="1.2"/></svg>';
const LINE = [['설계1팀', '정우진', '책임'], ['생산본부', '강민호', '수석'], ['기술연구소', '송하늘', '책임'], ['경영지원팀', '임재원', '수석']];
const ORDER_TABLE = '<div class="table_list table_list--scroll-x"><div class="list" tabindex="0" role="region" aria-label="표, 가로로 밀어 보기"><table class="grid-table grid-table--light" aria-label="승인자">' +
  '<colgroup><col style="width:36px"><col style="width:52px"><col style="width:200px"><col style="width:140px"><col style="width:100px"></colgroup>' +
  '<thead><tr><th><span class="sr-only">순서 바꾸기</span></th><th class="is-lead-end">No.</th><th>부서</th><th>이름</th><th>직급</th></tr></thead><tbody data-ds-reorder>' +
  LINE.map((r, i) => '<tr><td class="is-lead"><button type="button" class="reorder-handle" aria-label="' + r[1] + ' 순서 바꾸기" aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown">' + GRIP + '</button></td>' +
    '<td class="is-lead is-lead-end">' + (i + 1) + '</td>' + r.map((v) => '<td>' + v + '</td>').join('') + '</tr>').join('') + '</tbody></table></div></div>';
export const 행_순서_바꾸기 = {
  parameters: optSrc(ORDER_TABLE),
  render: () => {
    const el = tableEl(ORDER_TABLE);
    el.addEventListener('ds-reorder', () => el.querySelectorAll('tbody tr').forEach((tr, i) => { tr.children[1].textContent = i + 1; }));
    if (window.dsMotion) window.dsMotion.reorderInit(el);
    return el;
  },
};

// ── 테이블 툴바: 제목 줄과 표 사이. 왼쪽 = 표에 하는 동작, 오른쪽 = 표 안에서 찾기 · 보기 · 도움말 ──
const tool = (label, d, attrs = '') => '<button type="button" class="btn btn--secondary btn--transparent btn--icon" aria-label="' + label + '"' + attrs + '>' + ico(d) + '</button>';
const FIND = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>';
const TOOLBAR = '<section class="table-panel"><header class="table-panel__head"><h3 class="table-panel__title">첨부 파일</h3></header>\n' +
  '<div class="table-panel__toolbar" role="toolbar" aria-label="첨부 파일 표">' + tool('파일 추가', '<path d="M12 5v14M5 12h14"/>') + tool('선택한 파일 제거', '<path d="M5 12h14"/>') + tool('내려받기', '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>') +
  '<span class="table-panel__spacer"></span><span class="table-panel__search"><span class="field-action-wrap"><input class="input" type="search" aria-label="테이블에서 검색" placeholder="테이블에서 검색"><button type="button" class="field-action" aria-label="검색">' + FIND + '</button></span></span>' +
  tool('테이블 보기', '<rect x="4" y="5" width="16" height="14" rx="1"/><path d="M4 10h16M4 14.5h16M10 10v9"/>', ' aria-haspopup="menu"') + tool('도움말', '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.9-1.1 1.8M12 16.8h.01"/>') + '</div>\n' +
  '<div class="table-panel__scroll"><table class="grid-table"><colgroup><col style="width:44px"><col><col style="width:90px"></colgroup><thead><tr><th class="is-lead is-lead-end">' + ck('전체 선택') + '</th><th>파일 이름</th><th>크기</th></tr></thead><tbody>' +
  [['브레이크 캘리퍼 조립 사양서.pdf', '2.4 MB'], ['하우징 재질 시험 성적서.xlsx', '318 KB']].map((r) => '<tr><td class="is-lead is-lead-end">' + ck(r[0] + ' 선택') + '</td><td class="is-left">' + r[0] + '</td><td class="is-right">' + r[1] + '</td></tr>').join('') + '</tbody></table></div>\n' +
  '<footer class="table-panel__footer">0개 선택됨</footer></section>';
export const 테이블_툴바 = { parameters: optSrc(TOOLBAR), render: () => tableEl(TOOLBAR) };

// ── Windchill 목록: 표 패널 = 제목 줄(접기 · 보기 고르기 · 개수) + 툴바 + 표 + 고른 개수. 앞 열은 체크 하나이고 두 줄 선이 없음 ──
const WT = [['고전압 배터리 팩', 'BP-1007', 'A.2 (Design)', 'info', '작업 중', '2026-11-11 17:29'], ['배터리 시스템', 'BP-1006', 'A.3 (Design)', 'warning', '검토 중', '2026-11-11 17:29'], ['구동 모터 데이터시트', 'DOC-1043', 'A.1', 'info', '작업 중', '2026-11-11 17:24'], ['차체 및 섀시', 'BP-1010', 'A.2 (Design)', 'success', '승인', '2026-11-10 09:18'], ['서스펜션 어셈블리', 'BP-1013', 'A.1 (Design)', 'neutral', '취소됨', '2026-11-09 14:05']];
const CHEV = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const WC_LIST = '<section class="table-panel"><header class="table-panel__head"><button type="button" class="section-toggle section-toggle--chevron" aria-expanded="true" aria-label="업데이트 접기">' + CHEV + '</button><h3 class="table-panel__title">업데이트</h3>' +
  '<select class="select" style="width:160px" aria-label="보기"><option>최신</option><option>모두</option></select><span class="table-panel__actions">5개 객체</span></header>\n' +
  '<div class="table-panel__scroll"><table class="grid-table"><colgroup><col style="width:44px"><col><col style="width:110px"><col style="width:120px"><col style="width:100px"><col style="width:140px"></colgroup>' +
  '<thead><tr><th class="is-lead">' + ck('전체 선택') + '</th>' + ['이름', '번호', '버전', '상태', '최종 수정 날짜'].map((t) => '<th>' + t + '</th>').join('') + '</tr></thead><tbody>' +
  WT.map((r, i) => '<tr' + (i === 1 ? ' class="is-selected" aria-selected="true"' : '') + '><td class="is-lead">' + ck(r[0] + ' 선택', i === 1) + '</td><td class="is-left">' + r[0] + '</td><td><a href="#" class="grid-custom-rows-link">' + r[1] + '</a></td><td>' + r[2] + '</td><td><span class="status-chip status-chip--outlined status-chip--' + r[3] + '">' + r[4] + '</span></td><td>' + r[5] + '</td></tr>').join('') +
  '</tbody></table></div>\n<footer class="table-panel__footer is-selected" aria-live="polite">1개 객체 선택됨</footer></section>';
export const Windchill_목록 = { parameters: optSrc(WC_LIST), render: () => { const el = document.createElement('div'); el.className = 'sb-field--table'; el.innerHTML = WC_LIST; return wireFooter(el, '개 객체 선택됨'); } };
