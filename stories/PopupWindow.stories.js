// Overlay/Popup Window: 문서 화면은 PopupWindow.mdx. DS 클래스는 .pop(팝업 창). 같은 페이지 위 확인 창은 Overlay/Modal(.modal)
// 제품은 상세 · 등록 화면을 새 창으로 띄우고, .pop 이 그 창 한 장을 채우는 틀(높이 100vh · 내용이 넘치면 창 안에서 스크롤)
// 여기서는 창 크기를 정해 둔 틀(win) 안에 .pop 을 그림. 높이만 틀에 맞추고(100vh → 100%) 나머지 규칙은 DS 그대로
import { matrix } from './_matrix.js';
import { enablePseudo } from './_pseudo.js';
import { fileIcon, dropZone } from './_fileicon.js';
import { docIcon } from './_docicon.js';
import { doDont } from './_dodont.js';

const svg = (d, s = 16) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const I = {
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
};
const btn = (t, cls) => '<button type="button" class="btn ' + cls + '">' + t + '</button>';

// ── 조각 ──
const top = ({ title = '문서 - DOC-2610-0013, 브레이크 캘리퍼 조립 사양서, A.2', version = '', buttons = '' } = {}) =>
  '<div class="top"><div class="top-title-area"><span class="doc-type-badge">' + svg(I.doc, 16) + '</span><h3>' + title + '</h3>' +
  (version ? '<span class="version">' + version + '</span>' : '') + '</div>' +
  '<div class="top-btn-area">' + buttons + '<button type="button" class="pop-close" aria-label="닫기">' + svg(I.close, 16) + '</button></div></div>';
const TABS = ['세부 내용', '관련 객체', '이력'];
// 탭 줄: 오른쪽 버튼(.tab-actions)은 탭 줄에
const tabs = (list = TABS, actions = '') =>
  '<div class="tab"><ul role="tablist" aria-label="문서 상세">' +
  list.map((t, i) => '<li role="tab" tabindex="' + (i ? -1 : 0) + '" aria-selected="' + !i + '"' + (i ? '' : ' class="is-active"') + '>' + t + '</li>').join('') + '</ul>' +
  (actions ? '<div class="tab-actions">' + actions + '</div>' : '') + '</div>';
// 핵심 동작 하나만 primary: 결재 요청 = primary filled, 수정 = secondary outlined, 삭제 = destructive outlined (Button 업무 동작별 버튼)
const VIEW_ACTIONS = btn('결재 요청', 'btn--primary btn--filled') + btn('수정', 'btn--secondary btn--outlined') + btn('삭제', 'btn--destructive btn--outlined');
// 행 = 필드 한두 개. 필드 하나면 행 전체 폭
const ROWS = [
  [['문서 명', '브레이크 캘리퍼 조립 사양서']],
  [['문서 번호', 'DOC-2610-0013'], ['문서 분류', '/제품 문서/설계 문서']],
  [['작업현황', '작업 중'], ['버전', 'A.2']],
  [['등록자', '김도윤'], ['등록일', '2026-10-06 09:12:40']],
  [['수정자', '김도윤'], ['수정일', '2026-10-13 16:43:24']],
  [['설명', '조립 순서와 체결 토크 기준을 정리한 사양서']],
];
const MAIN_FILE = ['캘리퍼 조립 사양서_A.2.pdf'];
const SUB_FILES = ['체결 토크 시험 결과.xlsx', '조립도_BRK-20417.dwg'];
const files = (list) => '<ul class="file-download-list">' + list.map((n) =>
  '<li>' + fileIcon(n) + '<a class="file-name" href="#" download>' + n + '</a></li>').join('') + '</ul>';
const row = (cells) => '<dl class="detail-dl__row">' + cells.map(([k, v]) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('') + '</dl>';
// 값 보기: 섹션 헤더 + 옅은 회색 카드 안에 행
const dl = () => '<div class="seach_arm"><div class="leftbt"><h4>기본 정보</h4></div></div>' +
  '<div class="pro_table"><div class="detail-dl">' + ROWS.map(row).join('') +
  row([['주 첨부 파일', files(MAIN_FILE)]]) + row([['부 첨부 파일', files(SUB_FILES)]]) + '</div></div>';

// 상세 창: 제목 줄(닫기만) + 탭 줄(탭 · 오른쪽 버튼) + 내용(.contents) = 섹션 헤더 · 값 보기 카드
const viewPop = ({ title, version, withTabs = true } = {}) =>
  top({ title, version }) +
  (withTabs ? tabs(TABS, VIEW_ACTIONS) : '') +
  '<div class="contents">' + dl() + '</div>';

// 등록 창: 탭 없음. 제목 줄 버튼 = 임시 저장 · 등록, 내용(.contents) = 접는 섹션 상자(회색 섹션 헤더 + 흰 폼)
const field = (label, control, { req = false, id = '', col2 = false } = {}) =>
  '<div class="ff-field' + (col2 ? ' col-2' : '') + '"><label class="search-label"' + (id ? ' for="' + id + '"' : '') + '>' + label +
  (req ? '<span class="required" aria-hidden="true"></span>' : '') + '</label><div class="td">' + control + '</div></div>';
let uid = 0;   // 한 문서 화면에 등록 창이 여러 번 그려질 수 있어 라벨 · 필드 id 를 겹치지 않게
const MINUS = '<path d="M6 12h12"/>';
const sectionHead = (title, right = '') =>
  '<div class="seach_arm"><div class="leftbt"><button type="button" class="section-toggle" aria-expanded="true" aria-label="' + title + ' 접기">' + svg(MINUS, 16) + '</button><h4>' + title + '</h4></div>' +
  (right ? '<div class="rightbt">' + right + '</div>' : '') + '</div>';
// 첨부 파일 섹션 = 업로더(.resumable). 파일 줄: pct 가 있으면 올리는 중(줄 아래 가장자리 선 + 퍼센트 글자, DS-ADR-063), 없으면 올린 파일(이름 = 내려받기 링크)
const UPLOADS = [['캘리퍼 조립 사양서_A.2.pdf', undefined, '1.2 MB'], ['체결 토크 시험 결과.xlsx', 64, '840 KB']];
const upFile = ([n, pct, size]) => '<li class="file-item">' + fileIcon(n) +
  (pct === undefined ? '<a href="#" class="file-name">' + n + '</a>'
    : '<span class="file-name">' + n + '</span><progress max="100" value="' + pct + '" aria-label="' + n + ' 올리는 중">' + pct + '%</progress>') +
  '<span class="file-size">' + (pct === undefined ? size : pct + '% · ' + size) + '</span>' +
  '<button type="button" class="remove-btn" aria-label="' + n + ' 빼기">' + svg(I.close, 14) + '</button></li>';
const attachSection = () => sectionHead('첨부 파일') +
  '<div class="resumable"><div class="resumable-bar"><span class="resumable-help">여러 개 · 파일당 100 MB까지</span></div>' +
  dropZone() +
  '<ul class="fileList">' + UPLOADS.map(upFile).join('') + '</ul></div>';
const registerPop = ({ title = '문서 등록' } = {}, u = 'pw' + (++uid)) =>
  top({ title, version: '', buttons: btn('임시 저장', 'btn--secondary btn--outlined') + btn('등록', 'btn--primary btn--filled') }) +
  '<div class="contents">' + sectionHead('기본 정보', '<span class="section-meta"><span class="required" aria-hidden="true"></span> 필수</span>') +
  '<div class="pro_table"><div class="form-grid-2">' +
  field('문서 분류', '<div class="ff-readonly">/제품 문서/설계 문서/사양서</div>', { req: true }) +
  field('문서 번호', '<div class="ff-readonly">저장하면 자동으로 매겨집니다</div>') +
  field('문서 명', '<input class="input" id="' + u + '-name" aria-required="true" placeholder="문서 명 입력">', { req: true, id: u + '-name' }) +
  field('작업현황', '<select class="select" id="' + u + '-state"><option>작업 중</option><option>검토 중</option></select>', { id: u + '-state' }) +
  field('설명', '<textarea class="textarea" id="' + u + '-desc" rows="3" placeholder="문서의 목적 · 변경 내용 입력"></textarea>', { id: u + '-desc', col2: true }) +
  '</div></div>' + attachSection() + '</div>';

// ── 창 구성 (DS-ADR-092): 헤더 줄 · 문서 머리 · 구역 · 아래 버튼 줄 ──
const ICON = {
  expand: '<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
};
const PLUS = '<path d="M6 12h12M12 6v12"/>';
const iconBtn = (label, d, extra = '') => '<button type="button" class="btn btn--secondary btn--transparent btn--icon' + extra + '" aria-label="' + label + '">' + svg(d, 16) + '</button>';
const TOOLS = () => iconBtn('창 크게', ICON.expand) + iconBtn('즐겨찾기', ICON.star, ' btn--favorite" aria-pressed="false') + iconBtn('닫기', I.close);
// 편집 중 표시: 다른 사람이 같은 문서를 편집하는 동안만. 누르면 누가 언제부터인지 펼침
const presence = (id, { open = false, cls = '' } = {}) => '<span class="edit-presence__wrap"><button type="button" class="edit-presence' + cls + '" aria-expanded="' + open + '" aria-controls="' + id + '">' +
  '<span class="edit-presence__dots" aria-hidden="true"><i></i><i></i><i></i></span>김도윤 님이 편집하는 중 · 3분 전<span class="edit-presence__chev" aria-hidden="true">' + svg(ICON.chev, 16) + '</span></button>' +
  '<div class="edit-presence__panel" id="' + id + '"' + (open ? '' : ' hidden') + '><p>김도윤 님이 10:24부터 편집하고 있습니다.</p><p>지금 저장하면 김도윤 님이 고친 내용을 덮어쓸 수 있습니다.</p></div></span>';
// 헤더 줄: 컬러 문서 아이콘(타일 없음. 편집 창 = 연필 붙은 문서, 보기 창 = 글 문서) · 제목 · (편집 중 표시) · 창 크게 · 즐겨찾기 · 닫기
const bar = (title, extra = '', kind = 'edit') => '<div class="top"><div class="top-title-area"><span class="doc-icon" aria-hidden="true">' + docIcon(kind) + '</span><h3>' + title + '</h3>' + extra + '</div>' +
  '<div class="top-tools">' + TOOLS() + '</div></div>';
// 구역: 상자 없이 구역 사이 선 하나. 소제목 16 반굵게 · 앞에 접기 네모 · 오른쪽 동작
const sec = (id, title, body, { req = false, open = true, actions = '', meta = '' } = {}) =>
  '<section class="pop-section"><div class="pop-section__head"><button type="button" class="section-toggle" aria-expanded="' + open + '" aria-controls="' + id + '" aria-label="' + title + (open ? ' 접기' : ' 펼치기') + '">' + svg(open ? MINUS : PLUS, 16) + '</button>' +
  '<h4 class="pop-section__title">' + title + (req ? '<span class="required" aria-hidden="true"></span>' : '') + '</h4>' +
  (meta ? '<span class="pop-section__meta">' + meta + '</span>' : '') +
  (actions ? '<div class="pop-section__actions">' + actions + '</div>' : '') + '</div>' +
  '<div class="pop-section__body" id="' + id + '"' + (open ? '' : ' hidden') + '>' + body + '</div></section>';
const ROW_BTNS = btn(svg(ICON.plus, 14) + '추가', 'btn--secondary btn--outlined btn--sm') + btn(svg(ICON.trash, 14) + '삭제', 'btn--secondary btn--outlined btn--sm');
const sel = (id, v = '선택하세요') => '<select class="select" id="' + id + '"><option>' + v + '</option></select>';
// 날짜 칸 = Date Picker(js/datepicker.js 가 달력을 붙임)
const dateField = (id, value) => '<div class="ui-datepicker"><button type="button" class="ui-datepicker__icon">' +
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></button>' +
  '<input class="ui-datepicker__input" id="' + id + '" aria-required="true" placeholder="YYYY-MM-DD" value="' + value + '"></div>';
// 첨부파일 구역: 놓는 자리 한 줄(안내 + [파일 선택]) + 파일 줄
const EDIT_FILES = [['냉각팬브래킷_검토보고서.pdf', undefined, '1.8MB'], ['210-10345_B3.dwg', undefined, '4.2MB'], ['체결홀_측정값.xlsx', undefined, '86KB']];
const attachBody = () => '<div class="resumable">' + dropZone() +
  '<ul class="fileList">' + EDIT_FILES.map(upFile).join('') + '</ul></div>';
// 편집 창(ECR 등록 · 수정): 위 줄 고정 · 내용 스크롤 · 닫기 · 저장 아래 고정
const editPop = ({ title = 'ECR 등록', editing = false } = {}, u = 'pw' + (++uid)) =>
  bar(title, editing ? presence(u + '-who') : '') +
  '<div class="pop-body">' +
  sec(u + '-s1', '기본 정보', '<div class="form-grid-2">' +
    field('제목', '<input class="input" id="' + u + '-t" aria-required="true" value="냉각팬 브래킷 체결 홀 위치 변경">', { req: true, id: u + '-t' }) +
    field('사업구분', sel(u + '-b'), { id: u + '-b' }) +
    field('설계 변경 타입', sel(u + '-k', 'FAST TRACK'), { req: true, id: u + '-k' }) +
    field('설계 변경 유형', sel(u + '-y'), { req: true, id: u + '-y' }) +
    field('설계 변경 시점', sel(u + '-w', '즉시 적용'), { req: true, id: u + '-w' }) +
    field('변경 완료 요청일', dateField(u + '-d', '2026-12-18'), { req: true, id: u + '-d' }) +
    '</div>') +
  sec(u + '-s2', '변경 사유', '', { open: false }) +
  sec(u + '-s3', 'AS-IS / TO-BE', '', { req: true, open: false }) +
  sec(u + '-s4', '관련 품목', '', { open: false, actions: ROW_BTNS }) +
  sec(u + '-s5', '활동', '', { req: true, open: false, actions: ROW_BTNS }) +
  sec(u + '-s6', '첨부 파일', attachBody()) +
  '</div>' +
  '<div class="pop-foot">' + btn('닫기', 'btn--secondary btn--outlined') + btn('저장', 'btn--primary btn--filled') + '</div>';
// 보기 창(품목 상세): 헤더 줄 제목 = 창 이름. 문서 머리 = 이름 + 회색 번호 · 상태 칩과 요약 · 오른쪽 동작(채운 버튼은 수정 하나). 아래 버튼 줄 없음
const VIEW_ROWS = [[['품목 번호', '210-10345'], ['품목 명', '냉각팬 브래킷']], [['버전', 'B.2'], ['상태', '작업 중']], [['수정자', '김도윤'], ['수정일', '2026-12-03 16:43']]];
const viewPop2 = ({ title = '품목 상세', name = '냉각팬 브래킷', no = '210-10345' } = {}, u = 'pw' + (++uid)) =>
  bar(title, '', 'view') +
  '<div class="doc-head"><div class="doc-head__main"><h2 class="doc-head__title">' + name + '<span class="doc-head__no">' + no + '</span></h2>' +
  '<div class="doc-head__meta"><span class="status-chip status-chip--info">작업 중</span><span>B.2 · Design · 김도윤 · 2026-12-03 수정</span></div></div>' +
  '<div class="doc-head__actions">' + btn('수정', 'btn--primary btn--filled') + btn('삭제', 'btn--secondary btn--outlined') + btn('BOM 편집', 'btn--secondary btn--outlined') + '</div></div>' +
  tabs(['세부 내용', '관련 품목', '사용 품목', 'BOM', '이력']) +
  '<div class="pop-body">' + sec(u + '-v1', '기본 정보', '<div class="detail-dl">' + VIEW_ROWS.map(row).join('') + '</div>') +
  sec(u + '-v2', '첨부 파일', files(SUB_FILES)) + '</div>';

// 창 크기를 정한 틀: 제품의 새 창 한 장. 좁은 화면에서는 틀 안에서 가로로 밀림(.pop 최소 폭 600)
const win = (inner, h = 440) =>
  '<div style="max-width:760px;height:' + h + 'px;overflow-x:auto;overflow-y:hidden;border:1px solid var(--color-border-base);border-radius:var(--radius-card)">' +
  '<div class="pop" style="height:100%">' + inner + '</div></div>';

// 달력 머리가 한국어로 열리게
const ko = (h) => '<div lang="ko">' + h + '</div>';

export default {
  title: '공통/Overlay/Popup Window',
  id: 'overlay-popup-window',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs', 'device-web'],   // 쓰는 기기 = PLM 웹 (DS-ADR-055), 메뉴에는 문서 한 장만, 문서는 PopupWindow.mdx
  parameters: { docs: { source: { language: 'html' } } },
};

// ── 예시 ──
export const 편집_창 = {
  parameters: { docs: { source: { code: '<div class="pop">\n  ' + editPop() + '\n</div>' } } },
  render: () => ko(win(editPop(), 880)),
};
export const 편집_중_표시 = {
  parameters: { docs: { source: { code: '<div class="pop">\n  ' + editPop({ title: 'ECR 수정', editing: true }) + '\n</div>' } } },
  render: () => ko(win(editPop({ title: 'ECR 수정', editing: true }), 360)),
};
export const 보기_창 = {
  parameters: { docs: { source: { code: '<div class="pop">\n  ' + viewPop2() + '\n</div>' } } },
  render: () => win(viewPop2(), 520),
};
// 이미 있는 화면 마크업(.seach_arm · .pro_table · 탭 줄 버튼): 새 화면은 위 구성을 씀
export const 상세_창 = {
  parameters: { docs: { source: { code: '<div class="pop">\n  ' + viewPop() + '\n</div>' } } },
  render: () => win(viewPop(), 560),
};
export const 등록_창 = {
  parameters: { docs: { source: { code: '<div class="pop">\n  ' + registerPop() + '\n</div>' } } },
  render: () => win(registerPop(), 640),
};

// ── Do · Don't: 미리보기만. 작은 틀이라 .pop 최소 폭(600)만 풀어 둠 ──
// 근거: Primer Saving 패턴(저장 버튼은 한 곳) · 구성 「제목 줄」(sticky: 스크롤해도 창 위에 남음)
const mini = (inner) =>
  '<div style="width:100%;align-self:flex-start;overflow:hidden;border:1px solid var(--color-border-base);border-radius:var(--radius-card)">' +
  '<div class="pop" style="height:auto;min-width:0">' + inner + '</div></div>';   // 위 정렬: 두 칸 높이가 달라도 창 위치가 맞게
const SAVE2 = () => btn('닫기', 'btn--secondary btn--outlined') + btn('저장', 'btn--primary btn--filled');
const ddBody = () => { const u = 'pw' + (++uid); return '<div class="pop-body">' + sec(u + '-dd', '기본 정보', '<div class="form-grid-2">' +
  field('제목', '<input class="input" id="' + u + '-n" placeholder="제목 입력">', { id: u + '-n', col2: true }) + '</div>') + '</div>'; };
const SAVE_BTNS = () => btn('임시 저장', 'btn--secondary btn--outlined') + btn('등록', 'btn--primary btn--filled');
const ddForm = (bottom = '') => {
  const u = 'pw' + (++uid);
  return '<div class="contents">' + sectionHead('기본 정보') + '<div class="pro_table"><div class="form-grid-2">' +
    field('문서 명', '<input class="input" id="' + u + '-name" placeholder="문서 명 입력">', { id: u + '-name', col2: true }) +
    '</div></div>' + bottom + '</div>';
};
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    { title: '닫기 · 저장은 아래 버튼 줄 한 곳에만 둡니다',
      do: [mini(bar('ECR 등록') + ddBody() + '<div class="pop-foot">' + SAVE2() + '</div>'),
        '편집 창의 [닫기] · [저장]은 아래 고정 줄 오른쪽에 둡니다. 채운 버튼은 저장 하나이고, 스크롤해도 줄이 창 아래에 남습니다.'],
      dont: [mini('<div class="top"><div class="top-title-area"><span class="doc-icon" aria-hidden="true">' + docIcon('edit') + '</span><h3>ECR 등록</h3></div><div class="top-tools">' + SAVE2() + '</div></div>' + ddBody() + '<div class="pop-foot">' + SAVE2() + '</div>'),
        '헤더 줄과 아래에 같은 버튼을 한 벌씩 두면 어느 쪽을 눌러야 하는지 헷갈리고, 한쪽만 고쳐지는 일이 생깁니다.'] },
    { title: '문서 전체에 하는 동작은 보기 창 문서 이름 오른쪽에 둡니다',
      do: [mini(viewPop2()), '수정 · 삭제 · BOM 편집은 이름 줄 오른쪽에 두고 채운 버튼은 수정 하나입니다. 보기 창에는 아래 버튼 줄을 두지 않습니다.'],
      dont: [mini(bar('품목 상세', '', 'view') + ddBody() + '<div class="pop-foot">' + btn('삭제', 'btn--secondary btn--outlined') + btn('수정', 'btn--primary btn--filled') + '</div>'),
        '동작을 창 아래에 두면 무엇을 고치는지(문서 이름)와 멀어지고, 편집 창과 구별이 안 됩니다.'] },
  ]),
};

// ── 전체 상태: 창 안의 아이콘 버튼(닫기) · 첨부 이름 링크 ──
export const 전체_상태 = {
  parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: '<!-- 닫기 = 아이콘 버튼(aria-label) · 첨부 = 이름 링크(누르면 내려받음). Hovered · Focused 는 CSS가 표시 -->' } } },
  render: () => {
    enablePseudo();
    const close = (x) => '<button type="button" class="pop-close' + x + '" aria-label="닫기">' + svg(I.close, 16) + '</button>';
    const chip = (x) => '<ul class="file-download-list" style="width:260px"><li>' + fileIcon('pdf') + '<a class="file-name' + x + '" href="#" download>사양서_A.2.pdf</a></li></ul>';
    const who = (x, open = false) => presence('pw-st-' + (++uid), { open, cls: x });
    return matrix(['닫기', '첨부 파일', '편집 중 표시'], [
      ['Default', [close(''), chip(''), who('')]],
      ['Hovered', [close(' ps-hover'), chip(' ps-hover'), who(' ps-hover')]],
      ['Focused', [close(' ps-focus-visible'), chip(' ps-focus-visible'), who(' ps-focus-visible')]],
      ['Expanded', ['', '', '<div style="min-height:96px">' + who('', true) + '</div>']],
    ]);
  },
};

// ── Playground ──
export const Playground = {
  argTypes: {
    kind: { control: 'inline-radio', options: ['편집', '보기'], description: '창 종류: 편집 = 아래 버튼 줄(닫기 · 저장), 보기 = 문서 이름 오른쪽에 동작 · 아래 버튼 줄 없음' },
    editing: { control: 'boolean', description: '편집 중 표시: `.edit-presence` (편집 창만, 다른 사람이 편집 중일 때)' },
    title: { control: 'text', description: '헤더 줄 제목: `.top-title-area h3`. 「ECR 등록」 · 「품목 상세」처럼 창 이름' },
    height: { control: { type: 'range', min: 280, max: 640, step: 20 }, description: '틀 높이: 내용이 넘치면 창 안에서 스크롤하고, 제목 줄은 위에 붙어 있습니다' },
  },
  args: { kind: '편집', title: 'ECR 등록', editing: false, height: 520 },
  // id 를 고정함: 그릴 때마다 id 가 바뀌면 코드 칸이 끝없이 다시 그려져 화면이 멈춤
  parameters: { docs: { source: { transform: (_, { args }) => '<div class="pop">\n  ' + (args.kind === '보기' ? viewPop2(args, 'pw-code') : editPop(args, 'pw-code')).replace(/ds-doc\d+-/g, 'ds-doc-') + '\n</div>' } } },
  render: (a) => win(a.kind === '보기' ? viewPop2(a) : editPop(a), a.height),
};

// ── 시안: A 새 창(추천, 위 「상세 창」) · B 옆 패널 ──
const LIST_ROWS = [['DOC-2610-0013', '브레이크 캘리퍼 조립 사양서', '작업 중'], ['DOC-2610-0012', '디스크 로터 시험 성적서', '승인'], ['DOC-2610-0011', '캘리퍼 브래킷 도면', '검토 중'], ['DOC-2610-0010', '패드 마모 시험 계획서', '승인']];
const listTable = '<div class="table_list"><div class="list"><table class="grid-table"><thead><tr><th scope="col">문서 번호</th><th scope="col">문서 명</th><th scope="col">작업현황</th></tr></thead><tbody>' +
  LIST_ROWS.map(([n, t, s], i) => '<tr' + (i ? '' : ' class="is-selected"') + '><td><a href="#" class="grid-custom-rows-link">' + n + '</a></td><td>' + t + '</td><td>' + s + '</td></tr>').join('') + '</tbody></table></div></div>';
const sidePanel = (id) => '<aside class="side-panel" aria-labelledby="' + id + '-title">' +
  '<div class="side-panel__header"><h2 class="side-panel__title" id="' + id + '-title">DOC-2610-0013 브레이크 캘리퍼 조립 사양서</h2><button type="button" class="btn btn--secondary btn--transparent btn--icon" aria-label="닫기">' + svg(I.close, 16) + '</button></div>' +
  '<div class="side-panel__body">' + dl() + '</div></aside>';
export const 시안_옆_패널 = {
  parameters: { docs: { source: { code: sidePanel('doc-panel') } } },
  render: () => '<div class="sb-frame sb-frame--wide">' + listTable + sidePanel('pw-side-' + (++uid)) + '</div>',
};

// ── Windchill 등록 창: 제목 줄(도움말) · 단계(Steps) · 라벨이 왼쪽인 폼 · 아래 버튼 줄(뒤로 · 다음 · 마침 · 취소) ──
const HELP = '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.9-1.1 1.8M12 16.8h.01"/>';
const wcRow = (label, control, req) => '<div class="ff-field ff-field--inline"><span class="search-label">' + label + (req ? '<span class="required" aria-hidden="true"></span>' : '') + '</span><div class="td">' + control + '</div></div>';
const wcSteps = '<div class="pop-steps"><ol class="approval-flow approval-flow--label" aria-label="등록 단계"><li class="approval-flow__step is-current" aria-current="step"><span class="approval-flow__mark" aria-hidden="true"></span><span class="approval-flow__name">속성 설정</span></li><li class="approval-flow__step"><span class="approval-flow__mark" aria-hidden="true"></span><span class="approval-flow__name">첨부 파일 설정</span></li></ol></div>';
// 접는 상자: 표 패널과 같은 머리(.table-panel__head + 화살표 접기), 안에는 폼(.table-panel__body)
const WC_CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const wcBox = (id, title, body) => '<section class="table-panel"><header class="table-panel__head"><button type="button" class="section-toggle section-toggle--chevron" aria-expanded="true" aria-controls="' + id + '" aria-label="' + title + ' 접기">' + WC_CHEV + '</button><h4 class="table-panel__title">' + title + '</h4></header><div class="table-panel__body" id="' + id + '">' + body + '</div></section>';
const wcPop = (u = 'wc' + (++uid)) => '<div class="top"><div class="top-title-area"><h3>공지사항 등록</h3></div><div class="top-tools">' + iconBtn('도움말', HELP) + '</div></div>' + wcSteps +
  '<div class="pop-body pop-body--sheet"><div class="pop-sheet"><div class="pop-sheet__lead">' + wcRow('제품', '<input class="input" aria-label="제품" readonly value="전동 브레이크">') + wcRow('유형', '<input class="input" aria-label="유형" readonly value="공지사항">', true) + '</div>' +
  wcBox(u + '-i', '공지 정보', wcRow('제목', '<input class="input" aria-label="제목" aria-required="true">', true) + wcRow('게시 시작일', dateField(u + '-a', ''), true) + wcRow('게시 종료일', dateField(u + '-b', ''), true) +
    wcRow('중요', '<div class="radio-group" role="radiogroup" aria-label="중요">' + ['정의되지 않음', '예', '아니요'].map((t, i) => '<label class="radio"><input type="radio" name="' + u + '-r"' + (i ? '' : ' checked') + '><span class="radio__mark"></span>' + t + '</label>').join('') + '</div>', true) +
    wcRow('내용', '<textarea class="textarea" rows="4" aria-label="내용"></textarea>')) + '</div></div>' +
  '<div class="pop-foot"><p class="pop-foot__note">* 필수 필드를 나타냅니다.</p><button type="button" class="btn btn--secondary btn--outlined" disabled>뒤로</button>' + btn('다음', 'btn--secondary btn--outlined') + btn('마침', 'btn--primary btn--filled') + btn('취소', 'btn--secondary btn--transparent') + '</div>';
export const Windchill_등록_창 = { parameters: { docs: { source: { code: '<div class="pop">\n  ' + wcPop() + '\n</div>' } } }, render: () => ko(win(wcPop(), 640)) };
