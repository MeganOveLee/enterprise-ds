// Data Display/Accordion: 문서 화면은 Accordion.mdx. 여기 스토리는 MDX 카드 안에 들어가는 예시 · 전체 상태
// 접는 섹션 = 상세 화면 · 등록 창의 섹션 접기(제품 전체가 같은 토글). DS 클래스: .seach_arm + .section-toggle + 내용(.pro_table · .table_list)
// 예시는 눌러 볼 수 있게 토글을 이어 둔다(wire): 제품에서는 화면 스크립트가 같은 일을 함
import { matrix } from './_matrix.js';
import { enablePseudo } from './_pseudo.js';
import { doDont } from './_dodont.js';

const svg = (d) => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const MINUS = '<path d="M6 12h12"/>';
const PLUS = '<path d="M12 5v14M5 12h14"/>';

let uid = 0;
// 토글 하나: 펼침 = 빼기, 접힘 = 더하기. 이름(aria-label)은 「제목 + 접기/펼치기」
const toggle = (title, open, { controls = '', extra = '' } = {}) =>
  '<button type="button" class="section-toggle' + (extra ? ' ' + extra : '') + '" aria-expanded="' + open + '" aria-label="' + title + (open ? ' 접기' : ' 펼치기') + '"' +
  (controls ? ' aria-controls="' + controls + '"' : '') + '>' + svg(open ? MINUS : PLUS) + '</button>';
// 섹션 헤더 + 내용. h = 제목 단계(화면 제목 h2 아래 = h3, 창 제목 h3 아래 = h4)
const section = (title, body, { open = true, right = '', h = 'h3' } = {}) => {
  const id = 'acc-' + (++uid);
  return '<div class="seach_arm"><div class="leftbt">' + toggle(title, open, { controls: id }) + '<' + h + '>' + title + '</' + h + '></div>' +
    (right ? '<div class="rightbt">' + right + '</div>' : '') + '</div>' +
    '<div class="pro_table" id="' + id + '"' + (open ? '' : ' hidden') + '>' + body + '</div>';
};
const ro = (label, value) => '<div class="ff-field"><span class="search-label">' + label + '</span><div class="td"><div class="ff-readonly">' + value + '</div></div></div>';
const INFO = '<div class="form-grid-2">' + ro('문서 번호', 'DOC-2610-0012') + ro('버전', 'A.3') + ro('등록자', '이서연') + ro('등록일', '2026-10-12') + '</div>';
const NOTE = '<div class="form-grid-2">' + ro('변경 사유', '하우징 재질 변경(알루미늄 → 마그네슘)에 따른 검토') + ro('관련 부품', 'BRK-20417') + '</div>';
// 등록 창: 같은 섹션, 내용은 입력 필드
let fid = 0;
const inp = (label, ph, req) => { const id = 'acc-f' + (++fid); return '<div class="ff-field"><label class="search-label" for="' + id + '">' + label + (req ? '<span class="required" aria-hidden="true"></span>' : '') + '</label><div class="td"><input class="input" id="' + id + '"' + (req ? ' aria-required="true"' : '') + ' placeholder="' + ph + '"></div></div>'; };
const INFO_IN = () => '<div class="form-grid-2">' + ro('문서 번호', '저장하면 자동으로 매겨집니다') + inp('문서 명', '문서 명 입력', true) + '</div>';
const NOTE_IN = () => '<div class="form-grid-2">' + inp('변경 사유', '변경 사유 입력') + inp('관련 부품', '품번 입력') + '</div>';

// 눌러 보기: 토글이 aria-expanded 를 바꾸고, aria-controls 로 이은 내용에 hidden 을 붙였다 뗌. 아이콘 · 이름도 같이 바뀜
const wire = (html) => {
  const root = document.createElement('div');
  root.innerHTML = html;
  root.querySelectorAll('.section-toggle[aria-controls]').forEach((b) => {
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      const title = b.getAttribute('aria-label').replace(/ (접기|펼치기)$/, '');
      b.setAttribute('aria-expanded', String(open));
      b.setAttribute('aria-label', title + (open ? ' 접기' : ' 펼치기'));
      b.innerHTML = svg(open ? MINUS : PLUS);
      const panel = root.querySelector('#' + b.getAttribute('aria-controls'));
      if (panel) panel.hidden = !open;
    });
  });
  return root;
};
const html = (code) => ({ controls: { disable: true }, docs: { source: { language: 'html', code } } });

export default {
  title: '공통/Data Display/Accordion',
  id: 'data-display-accordion',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs', 'device-web'],   // 쓰는 기기 = PLM 웹 (DS-ADR-055), 메뉴에는 문서 한 장만, 문서는 Accordion.mdx
  parameters: { docs: { source: { language: 'html' } } },
};

// ── 예시 ──
// 상자형: 상세 화면(.pop 밖). 섹션 헤더 + 내용이 한 상자, 접으면 헤더만 둥근 상자
const META = '<span class="section-meta"><b>2</b>건</span>';   // 헤더 오른쪽 글자 = .section-meta
// 두 예시는 같은 섹션(기본 정보 · 변경 내용 펼침, 첨부 파일 접힘): 놓이는 자리만 다름
const BOX = () => section('기본 정보', INFO) + section('변경 내용', NOTE) + section('첨부 파일', '', { open: false, right: META });
export const 상자형 = {
  parameters: html(section('기본 정보', '<!-- 내용: 폼 · 값(.form-grid-2) -->') + '\n' + section('첨부 파일', '', { open: false, right: META })),
  render: () => wire('<div style="max-width:720px">' + BOX() + '</div>'),
};

// 등록 창(.pop) 안: 같은 섹션 상자, 제목은 창 제목(h3) 아래 h4 (.pop 높이는 문서용으로 풂)
const POP = () => '<div class="pop" style="height:auto;min-width:0"><div class="contents">' +
  section('기본 정보', INFO_IN(), { h: 'h4' }) + section('변경 내용', NOTE_IN(), { h: 'h4' }) + section('첨부 파일', '', { open: false, right: META, h: 'h4' }) + '</div></div>';
export const 이어지는_형 = {
  parameters: html('<div class="pop">\n  <div class="contents">\n    ' + section('기본 정보', '<!-- 내용 -->', { h: 'h4' }) + '\n  </div>\n</div>'),
  render: () => wire('<div style="max-width:720px">' + POP() + '</div>'),
};

// 화살표 접기: 표 패널 머리(.table-panel__head)의 토글(.section-toggle--chevron). 접으면 패널 머리만 남음(CSS), 펼침 = 아래 화살표 · 접힘 = 오른쪽 화살표
const CHEV = '<path d="m6 9 6 6 6-6"/>';
const chevToggle = (title, open, extra = '') => '<button type="button" class="section-toggle section-toggle--chevron' + (extra ? ' ' + extra : '') + '" aria-expanded="' + open + '" aria-label="' + title + (open ? ' 접기' : ' 펼치기') + '">' + svg(CHEV) + '</button>';
const NOTICE = [['2026-11-10', '설계 변경 검토 회의 일정 안내', '이서연'], ['2026-11-07', '도면 등록 양식 개정 안내', '김도윤']];
const noticeTable = '<table class="grid-table"><colgroup><col style="width:120px"><col><col style="width:100px"></colgroup><thead><tr><th>게시일</th><th>제목</th><th>작성자</th></tr></thead><tbody>' +
  NOTICE.map((r) => '<tr><td>' + r[0] + '</td><td class="is-left">' + r[1] + '</td><td>' + r[2] + '</td></tr>').join('') + '</tbody></table>';
const panel = (title, open, n, body) => '<section class="table-panel"><header class="table-panel__head">' + chevToggle(title, open) + '<h3 class="table-panel__title">' + title + '</h3>' +
  '<div class="table-panel__actions"><span class="section-meta"><b>' + n + '</b>건</span></div></header>' + body + '</section>';
const PANELS = () => '<div style="display:grid;gap:12px">' + panel('공지사항', true, 2, '<div class="table-panel__scroll">' + noticeTable + '</div>') + panel('체크 아웃된 작업', false, 1, '<!-- 표 -->') + '</div>';
const wireChevron = (html) => {
  const root = document.createElement('div');
  root.innerHTML = html;
  root.querySelectorAll('.section-toggle--chevron').forEach((b) => {
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      const title = b.getAttribute('aria-label').replace(/ (접기|펼치기)$/, '');
      b.setAttribute('aria-expanded', String(open));
      b.setAttribute('aria-label', title + (open ? ' 접기' : ' 펼치기'));
    });
  });
  return root;
};
export const 화살표_접기 = {
  parameters: html(panel('공지사항', true, 2, '<!-- 표(.grid-table) · 도구 줄 · 바닥 줄 -->') + '\n' + panel('체크 아웃된 작업', false, 1, '<!-- 표 -->')),
  render: () => wireChevron('<div style="max-width:720px">' + PANELS() + '</div>'),
};

// ── 전체 상태: 토글 하나의 모습. Hovered · Focused 는 상호작용 상태를 고정해 표시(_pseudo.js) ──
const PS = ['', 'ps-hover', 'ps-focus-visible'];
export const 전체_상태 = {
  parameters: html(toggle('기본 정보', true) + '\n' + toggle('기본 정보', false) + '\n' + chevToggle('공지사항', true) + '\n' + chevToggle('공지사항', false)),
  render: () => {
    enablePseudo();
    return matrix(['Default', 'Hovered', 'Focused'], [
      ['펼침 ' + '<code>aria-expanded="true"</code>', PS.map((p) => toggle('기본 정보', true, { extra: p }))],
      ['접힘 ' + '<code>aria-expanded="false"</code>', PS.map((p) => toggle('기본 정보', false, { extra: p }))],
      ['화살표 펼침 ' + '<code>.section-toggle--chevron</code>', PS.map((p) => chevToggle('공지사항', true, p))],
      ['화살표 접힘', PS.map((p) => chevToggle('공지사항', false, p))],
    ]);
  },
};

// ── Do · Don't (② ③): 미리보기만, 코드는 위 예시 카드에 ──
const ddWrap = (h) => '<div style="width:100%;align-self:flex-start">' + h + '</div>';   // 미리보기 위 정렬(공통 · 간격)
let ddf = 0;
const reqIn = (label, ph) => { const id = 'acc-dd' + (++ddf); return '<div class="ff-field"><label class="search-label" for="' + id + '">' + label + '<span class="required" aria-hidden="true"></span></label><div class="td"><input class="input" id="' + id + '" aria-required="true" placeholder="' + ph + '"></div></div>'; };
const REQ = () => '<div class="form-grid-2">' + reqIn('문서 명', '문서 명 입력') + reqIn('문서 분류', '문서 분류 입력') + '</div>';
const NEED = '<span class="section-meta">필수</span>';
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    // 근거:  ③ (필수 입력을 접힌 섹션에 숨기지 않음)
    { title: '필수 입력이 있는 섹션은 펼친 채 시작합니다',
      do: [ddWrap(section('기본 정보', REQ(), { h: 'h4', right: NEED }) + section('첨부 파일', '', { open: false, h: 'h4' })), '필수 입력이 있는 섹션은 펼친 상태로 시작하고, 선택 입력만 있는 섹션을 접어 둡니다.'],
      dont: [ddWrap(section('기본 정보', REQ(), { open: false, h: 'h4', right: NEED }) + section('첨부 파일', '', { open: false, h: 'h4' })), '필수 입력이 있는 섹션을 접힌 채로 시작하지 않습니다.'] },
  ]),
};

// 섹션 안의 섹션: 태스크 상세 정보. 바깥 = 섹션 상자(.seach_arm + .pro_table), 안쪽 = 상자 없는 구역(.pop-section)이라 상자가 겹치지 않음
const TASKS = { 선행: [['설계 검토(DR) 자료 준비', '김도윤', '2026-10-16'], ['시험 조건 확정', '이서연', '2026-10-20']], 후행: [['시작품 발주', '박지훈', '2026-11-06']], 산출물: [['브라켓 강도 해석 보고서', '최하은', '2026-10-30']] };
const taskTable = (label, rows) => '<table class="grid-table grid-table--light" aria-label="' + label + '"><colgroup><col><col style="width:120px"><col style="width:140px"></colgroup><thead><tr><th>이름</th><th>담당자</th><th>완료 예정일</th></tr></thead><tbody>' +
  rows.map((r) => '<tr><td class="is-left">' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>').join('') + '</tbody></table>';
const inner = (title, rows, open = true) => { const id = 'acc-in' + (++uid);
  return '<section class="pop-section"><div class="pop-section__head">' + toggle(title, open, { controls: id }) + '<h4 class="pop-section__title">' + title + '</h4><span class="pop-section__meta">' + rows.length + '건</span></div>' +
    '<div class="pop-section__body" id="' + id + '"' + (open ? '' : ' hidden') + '>' + taskTable(title, rows) + '</div></section>'; };
const NESTED = () => section('태스크 상세 정보', inner('선행 태스크', TASKS.선행) + inner('후행 태스크', TASKS.후행) + inner('산출물', TASKS.산출물, false));
export const 섹션_안의_섹션 = { parameters: html(NESTED()), render: () => { const el = wire(NESTED()); el.className = 'sb-field--table'; return el; } };
