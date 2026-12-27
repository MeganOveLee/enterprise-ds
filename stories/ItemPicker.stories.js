// Blocks/Item Picker: 문서 화면은 ItemPicker.mdx. 다른 화면에서 품목을 골라 넘기는 선택 창(품목 선택, Figma 02 TO-BE 「창 · 팝업 Components」 품목 선택 시안, TD-345)
// 창을 열면 결과가 먼저 보이게: 열에 있는 조건은 표 머리 아래 열 필터 줄, 열에 없는 조건은 접는 패널(처음 접힘)
// 건 조건은 표 틀 안 칩 줄(머리 바로 위)에 모으고 [모두 해제] 하나로 지움(결과 머리의 [필터 초기화]는 뺌). 고른 개수와 채운 [선택] 하나는 창 아래 줄
// 열 필터의 걸린 값 = select.js 의 data-ds-filter(첫 값 「전체」가 아니면 .is-applied, DS-ADR-085)
// 구성 클래스 = .pop-section · .heading-count · .applied-filters · .grid-filter-row · .table_list--scroll-x · .pop-foot__count. 인라인 style 없음
import { shot, wireSections, toggleIcon } from './_flow.js';
import { doDont } from './_dodont.js';

const svg = (d, s = 16) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const I = {
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  xcircle: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  x: '<path d="M7 7l10 10M17 7L7 17"/>',
  sortDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
};
const btn = (t, cls, icon = '', label = '') => '<button type="button" class="btn ' + cls + '"' + (label ? ' aria-label="' + label + '"' : '') + '>' + (icon ? svg(I[icon], 14) : '') + t + '</button>';
const ck = (label, on = false) => '<label class="checkbox"><input type="checkbox" aria-label="' + label + '"' + (on ? ' checked' : '') + '></label>';
const inp = (label, { value = '', ph = '', ro = false, cls = '' } = {}) => '<input class="input' + (cls ? ' ' + cls : '') + '" aria-label="' + label + '"' + (value ? ' value="' + value + '"' : '') + (ph ? ' placeholder="' + ph + '"' : '') + (ro ? ' readonly' : '') + '>';
const sel = (label, value, cls = '') => '<select class="select' + (cls ? ' ' + cls : '') + '" aria-label="' + label + '"><option>' + value + '</option></select>';

// ── 결과(가상): 작업현황 = 배포됨으로 거른 14건 / 전체 16건 ──
const ROWS = [['KR-PT-00130', '브래킷 어셈블리', 'B.2', '정우진', '2026-11-20'], ['KR-PT-00131', '하우징 커버', 'A.3', '송하늘', '2026-11-18'],
  ['KR-PT-00140', '가스켓 실', 'A.1', '임재원', '2026-11-10'], ['KR-PT-00141', '마운팅 플레이트', 'C.1', '강민호', '2026-11-02'],
  ['KR-PT-00150', '샤프트 부싱', 'A.2', '한지민', '2026-10-28'], ['KR-PT-00151', '커넥터 핀', 'A.1', '오세훈', '2026-10-21'],
  ['KR-PT-00160', '볼트 M6', 'A.1', '김도윤', '2026-10-15'], ['KR-PT-00161', '너트 M6', 'A.1', '김도윤', '2026-10-14'],
  ['KR-PT-00162', '와셔 6', 'A.1', '김도윤', '2026-10-13'], ['KR-PT-00163', '스프링 핀', 'A.1', '김도윤', '2026-10-12'],
  ['KR-PT-00164', '스페이서', 'A.1', '김도윤', '2026-10-11'], ['KR-PT-00165', '클립', 'A.1', '김도윤', '2026-10-10'],
  ['KR-PT-00166', 'O링 20', 'A.1', '이서연', '2026-10-09'], ['KR-PT-00167', '브래킷 B', 'A.2', '이서연', '2026-10-08']];

// ── 검색 조건: 열에 없는 조건 8개를 접는 패널에. 접힌 제목 옆 (n) = 패널에만 있는 걸린 조건 수 ──
const FIELDS = [['부품 분류', '<div class="td td--action">' + inp('부품 분류', { ro: true }) + btn('선택', 'btn--primary btn--filled btn--sm') + '</div>'],
  ['고객사 품번', inp('고객사 품번')], ['제품군', sel('제품군', '선택')], ['재질', inp('재질', { value: '알루미늄' })],
  ['중량(g)', inp('중량')], ['길이', inp('길이')], ['두께', inp('두께')], ['수정자', sel('수정자', '')]];
const cond = (open) => {
  const id = 'ip-cond-' + (++uid);
  const fields = FIELDS.map(([l, c]) => '<div class="ff-field span-2"><label class="search-label">' + l + '</label>' + (c.startsWith('<div class="td') ? c : '<div class="td">' + c + '</div>') + '</div>').join('');
  return '<section class="pop-section"><div class="pop-section__head"><button type="button" class="section-toggle" aria-expanded="' + open + '" aria-controls="' + id + '" aria-label="검색 조건 ' + (open ? '접기' : '펼치기') + '">' + toggleIcon(open) + '</button>' +
    '<h4 class="pop-section__title">검색 조건<span class="heading-count heading-count--folded">1</span></h4>' +
    '<div class="pop-section__actions">' + btn('검색 조건 초기화', 'btn--secondary btn--transparent btn--sm', 'xcircle') + btn('검색', 'btn--primary btn--filled btn--sm', 'search') + '</div></div>' +
    '<div class="pop-section__body" id="' + id + '"' + (open ? '' : ' hidden') + '><div class="form-grid-2 form-grid--6">' + fields + '</div></div></section>';
};

// ── 걸린 조건 칩 줄: 「항목: 값」 + 어디서 걸었나(열 · 조건) + 빼기 × ──
const chip = (t, src) => '<li class="applied-filters__chip">' + t + '<span class="applied-filters__src">' + src + '</span><button type="button" class="applied-filters__remove" aria-label="' + t + ' 조건 빼기">' + svg(I.x, 14) + '</button></li>';
const APPLIED = '<div class="applied-filters" role="group" aria-label="걸린 조건"><ul class="applied-filters__list">' + chip('작업현황: 배포됨', '열') + chip('재질: 알루미늄', '조건') + '</ul>' +
  btn('모두 해제', 'btn--secondary btn--transparent btn--sm') + '</div>';

// ── 결과 표: 옅은 머리 · 앞 열(No. · 체크) 뒤 두 줄 선 · 등록일 내림차순 정렬(화살표만 브랜드색) · 열 필터 줄 · 가로 스크롤 ──
const th = (t) => '<th><span class="grid-th"><span class="grid-th__label">' + t + '</span></span></th>';
const SORT = '<th class="is-sortable" aria-sort="descending" tabindex="0" title="등록일"><span class="grid-th"><span class="grid-th__label">등록일</span><span class="grid-th__icons"><span class="grid-sort" aria-hidden="true">' + svg(I.sortDown, 14) + '</span></span></span></th>';
const result = (checked) => {
  const head = '<tr><th>No.</th><th class="is-lead-end">' + ck('전체 선택') + '</th>' + ['부품 번호', '부품 명(영문)', '버전', '작업현황', '등록자'].map(th).join('') + SORT + th('수정일') + '</tr>';
  const filter = '<tr class="grid-filter-row"><th></th><th class="is-lead-end"></th><th>' + inp('부품 번호 필터', { ph: '번호' }) + '</th><th>' + inp('부품 명 필터', { ph: '이름' }) + '</th>' +
    '<th>' + sel('버전 필터', '전체') + '</th><th><select class="select" data-ds-filter aria-label="작업현황 필터"><option>전체</option><option selected>배포됨</option></select></th><th>' + sel('등록자 필터', '전체') + '</th>' +
    '<th>' + inp('등록일 필터', { ph: '기간' }) + '</th><th>' + inp('수정일 필터', { ph: '기간' }) + '</th></tr>';
  const rows = ROWS.map(([no, name, ver, who, d], i) => {
    const on = checked.includes(i);
    return '<tr' + (on ? ' class="is-selected" aria-selected="true"' : '') + '><td class="is-lead">' + (i + 1) + '</td><td class="is-lead is-lead-end">' + ck(no + ' 선택', on) + '</td>' +
      '<td>' + no + '</td><td>' + name + '</td><td>' + ver + ' (Design)</td><td>배포됨</td><td>' + who + '</td><td>' + d + '</td><td>' + d + '</td></tr>';
  }).join('');
  return '<section class="pop-section"><div class="pop-section__head"><span class="pop-section__icon">' + svg(I.list, 16) + '</span>' +
    '<h4 class="pop-section__title">검색 결과<span class="heading-count">' + ROWS.length + '/16</span></h4>' +
    '<div class="pop-section__actions">' + sel('한 페이지 행 수', '20') + btn('Excel', 'btn--excel btn--sm', 'download') + '</div></div>' +
    '<div class="pop-section__body"><div class="table_list table_list--scroll-x">' + APPLIED + '<div class="list"><table class="grid-table grid-table--light" aria-label="품목 검색 결과">' +
    '<colgroup><col class="pick-col--no"><col class="pick-col--check">' + '<col class="pick-col--data">'.repeat(7) + '</colgroup>' +
    '<thead>' + head + filter + '</thead><tbody>' + rows + '</tbody></table></div></div></div></section>';
};

let uid = 0;
// 품목 선택 창: 제목 줄(닫기) + 본문(검색 조건 · 검색 결과, 세로 스크롤) + 아래 줄(고른 개수 · [선택])
const pop = ({ open = false, checked = [] } = {}) => '<div class="pop"><div class="top"><div class="top-title-area"><h3>품목 선택</h3></div><div class="top-btn-area">' +
  '<button type="button" class="pop-close" aria-label="닫기">' + svg(I.close, 14) + '</button></div></div>' +
  '<div class="pop-body">' + cond(open) + result(checked) + '</div>' +
  '<div class="pop-foot"><span class="pop-foot__count' + (checked.length ? '' : ' is-empty') + '" aria-live="polite">' + checked.length + '개 선택됨</span>' + btn('선택', 'btn--primary btn--filled') + '</div></div>';

export default {
  title: '공통/Blocks/Item Picker',
  id: 'blocks-item-picker',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ItemPicker.mdx
  parameters: { controls: { disable: true }, docs: { source: { language: 'html' } } },
};
const W = 960, H = 640;
const state = (opt) => ({ parameters: { docs: { source: { code: pop(opt) } } }, render: () => wireSections(shot(pop(opt), W, H)) });
export const 품목_선택 = state({});
export const 고른_뒤 = state({ checked: [1, 2] });
export const 조건_펼침 = state({ open: true });

// ── Do · Don't ──
const mini = (inner) => '<div class="sb-mini">' + inner + '</div>';
const headWith = (acts) => '<div class="pop-section__head"><h4 class="pop-section__title">검색 결과<span class="heading-count">14/16</span></h4><div class="pop-section__actions">' + acts + '</div></div>';
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    { title: '창의 주 동작은 아래 줄 채운 버튼 하나로 둡니다',
      do: [mini(headWith(sel('한 페이지 행 수', '20') + btn('Excel', 'btn--excel btn--sm', 'download')) + '<div class="pop-foot"><span class="pop-foot__count">2개 선택됨</span>' + btn('선택', 'btn--primary btn--filled') + '</div>'),
        '고른 개수와 [선택]을 창 아래 줄에 두면, 골라서 넘기는 일이 이 창에서 할 일이라는 것이 버튼 자리로 보입니다.'],
      dont: [mini(headWith(btn('선택', 'btn--primary btn--filled btn--sm') + sel('한 페이지 행 수', '20') + btn('Excel', 'btn--excel btn--sm', 'download'))),
        '[선택]이 결과 헤더에서 [검색] · [Excel]과 나란하면 채운 버튼이 여럿이라 무엇을 눌러야 끝나는지 흐려집니다. 몇 개를 골랐는지도 보이지 않습니다.'] },
    { title: '적용한 조건은 표 위에 칩으로 모읍니다',
      do: [mini('<div class="table_list">' + APPLIED + '</div>'), '열 필터와 접힌 패널에서 건 조건을 한 줄에 모으면, 패널을 접어도 무엇으로 걸렀는지 보이고 하나씩 빼거나 한 번에 지울 수 있습니다.'],
      dont: [mini(headWith(btn('필터 초기화', 'btn--secondary btn--transparent btn--sm', 'xcircle'))), '지우는 버튼만 두면 적용한 조건을 보려고 패널을 다시 펼쳐야 합니다. [검색 조건 초기화]와 [필터 초기화]가 무엇을 지우는지도 헷갈립니다.'] },
  ]),
};
