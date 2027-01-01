// Blocks/Save Conflict: 문서 화면은 SaveConflict.mdx. 여러 사람이 같은 문서를 편집할 때 나중 저장이 앞 저장을 덮어쓰지 않게 하는 패턴 (TD-239, DS-ADR-089)
// 막는 일은 서버가 한다(열 때 받은 버전을 저장할 때 비교). 화면은 결과를 알리고 사용자가 고를 길을 준다
// 구성 클래스 = .alert--banner · .edit-presence · .modal · .grid-table--edit tr.is-edited. sc-* 는 예시 그림의 칸 너비 · 간격(_flow.css), 인라인 style 없음
import { shot } from './_flow.js';

const svg = (d, s = 16) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const LOCK = '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>';
const CLOSE = '<path d="M6 6l12 12M18 6L6 18"/>';
const CHEV = '<path d="M6 9l6 6 6-6"/>';
const btn = (t, cls, attr = '') => '<button type="button" class="btn ' + cls + '"' + attr + '>' + t + '</button>';

// 가상 데이터: 번호 · 품목 명 · 변경 내용 · 담당자 · 상태. EDITS = 내가 수정한 행(0부터) → 수정한 값
const ROWS = [
  ['BRK-20417', '캘리퍼 하우징', '체결 볼트 규격 M12로 변경 검토', '박서연', '검토'],
  ['BRK-20418', '피스톤 실', '고온 시험 조건 150℃ 추가', '이준호', '검토'],
  ['BRK-20421', '패드 클립', '소음 개선용 형상 변경', '박서연', '작성'],
  ['BRK-20425', '블리더 스크루', '조임 토크 표기 단위 통일', '최민지', '작성'],
  ['BRK-20430', '더스트 부트', '재질 EPDM 대체 가능 여부 회신', '이준호', '작성'],
];
// 흰 줄(3행)과 회색 줄(2행)에 하나씩 둔다
const EDITS = { 1: '고온 시험 조건 150℃ · 200℃ 추가', 2: '소음 개선용 형상 변경안 확정' };
const SR = '<span class="sr-only"> 수정됨</span>';
let uid = 0;

const banner = () => '<div class="alert alert--banner alert--warning" role="status"><span class="alert__icon">' + svg(LOCK, 20) + '</span><div class="alert__body">' +
  '<span class="alert__title">읽기 전용으로 열었습니다</span><span class="alert__desc">김도윤 님이 이 문서를 편집하고 있습니다. 편집이 끝나면 [새로 고침]으로 최신 내용을 불러와 편집할 수 있습니다.</span></div></div>';
const presence = (id) => '<span class="edit-presence__wrap"><button type="button" class="edit-presence" aria-expanded="false" aria-controls="' + id + '">' +
  '<span class="edit-presence__dots" aria-hidden="true"><i></i><i></i><i></i></span>김도윤 님이 편집하는 중 · 3분 전<span class="edit-presence__chev" aria-hidden="true">' + svg(CHEV) + '</span></button>' +
  '<div class="edit-presence__panel" id="' + id + '" hidden><p>김도윤 님이 10:24부터 편집하고 있습니다.</p></div></span>';
const head = (locked, id) => '<div class="detail-header"><div class="detail-header__title"><h2>캘리퍼 체결 사양 변경</h2><span class="detail-code">ECR-2026-031</span>' + (locked ? presence(id) : '') + '</div>' +
  '<div class="detail-header__actions">' + (locked
    ? btn('편집', 'btn--secondary btn--outlined', ' aria-disabled="true"') + btn('새로 고침', 'btn--secondary btn--transparent')
    : btn('취소', 'btn--secondary btn--transparent') + btn('저장 (' + Object.keys(EDITS).length + '행)', 'btn--primary btn--filled', ' data-save')) + '</div></div>';
const row = ([no, name, text, who, st], i, locked) => {
  const mine = !locked && EDITS[i] !== undefined;
  return '<tr' + (mine ? ' class="is-edited"' : '') + '><td class="is-lead is-lead-end">' + (i + 1) + (mine ? SR : '') + '</td><td>' + no + '</td><td class="is-left">' + name + '</td><td class="is-left">' +
    (locked ? text : '<input class="input" aria-label="' + (i + 1) + '행 변경 내용" data-saved="' + text + '" value="' + (mine ? EDITS[i] : text) + '">') + '</td><td>' + who + '</td>' +
    '<td><span class="status-chip status-chip--' + (st === '검토' ? 'info' : 'neutral') + '">' + st + '</span></td></tr>';
};
const table = (locked) => '<div class="table_list"><div class="list"><table class="grid-table grid-table--light' + (locked ? '' : ' grid-table--edit') + '" aria-label="영향 품목">' +
  '<colgroup><col class="sc-col--no"><col class="sc-col--code"><col class="sc-col--name"><col><col class="sc-col--who"><col class="sc-col--state"></colgroup>' +
  '<thead><tr><th class="is-lead is-lead-end">No.</th><th>품목 번호</th><th>품목 명</th><th>변경 내용</th><th>담당자</th><th>상태</th></tr></thead><tbody>' + ROWS.map((r, i) => row(r, i, locked)).join('') + '</tbody></table></div></div>';
const body = (locked) => '<div class="main-content sc-body">' + (locked ? banner() : '') + '<div class="right-panel">' + head(locked, 'sc-who-' + (++uid)) + table(locked) + '</div></div>';
const dialog = () => {
  const id = 'sc-conflict-' + (++uid);
  return '<div class="modal"><div class="modal__dialog" role="alertdialog" aria-modal="true" aria-labelledby="' + id + '-title" aria-describedby="' + id + '-desc">' +
    '<div class="modal__header"><h2 class="modal__title" id="' + id + '-title">다른 사람이 먼저 저장했습니다</h2></div>' +
    '<div class="modal__body"><p id="' + id + '-desc">김도윤 님이 10:41에 이 문서를 저장했습니다. 내가 수정한 행 2개는 아직 저장되지 않았습니다. 최신 내용을 불러오거나, 최신 내용 위에 내 변경을 다시 넣을 수 있습니다.</p></div>' +
    '<div class="modal__footer">' + btn('새로 불러오기', 'btn--secondary btn--outlined') + btn('내 변경 다시 넣기', 'btn--primary btn--filled') + '</div></div></div>';
};

// 다른 사람이 편집 중: 팝업 창으로 열고, 알림 배너는 창 헤더 바로 아래에 창 폭 전체로 둔다
const popTop = (id) => '<div class="top"><div class="top-title-area"><h3>캘리퍼 체결 사양 변경</h3><span class="detail-code">ECR-2026-031</span>' + presence(id) + '</div>' +
  '<div class="top-btn-area">' + btn('편집', 'btn--secondary btn--outlined', ' aria-disabled="true"') + btn('새로 고침', 'btn--secondary btn--transparent') +
  '<button type="button" class="pop-close" aria-label="닫기">' + svg(CLOSE, 16) + '</button></div></div>';
const lockedPop = () => '<div class="pop sc-pop">' + popTop('sc-who-' + (++uid)) + banner() + '<div class="sc-pop__body">' + table(true) + '</div></div>';

// 눌러 보기: 편집 중 표시 펼치기 · 값을 고치면 행 표시와 저장 버튼의 행 수가 바뀜
const wire = (root) => {
  root.querySelectorAll('.edit-presence').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', open);
    b.nextElementSibling.hidden = !open;
  }));
  const save = root.querySelector('[data-save]');
  root.querySelectorAll('[data-saved]').forEach((i) => i.addEventListener('input', () => {
    const tr = i.closest('tr');
    const on = i.value !== i.dataset.saved;
    tr.classList.toggle('is-edited', on);
    tr.querySelector('.sr-only')?.remove();
    if (on) tr.cells[0].insertAdjacentHTML('beforeend', SR);
    const n = root.querySelectorAll('tr.is-edited').length;
    save.textContent = n ? '저장 (' + n + '행)' : '저장';
  }));
  return root;
};

export default {
  title: '공통/Blocks/Save Conflict',
  id: 'blocks-save-conflict',
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 SaveConflict.mdx
  parameters: { controls: { disable: true }, docs: { source: { language: 'html' } } },
};
const W = 1040;
const state = (code, view, h) => ({ parameters: { docs: { source: { code: code() } } }, render: () => wire(shot(view(), W, h)) });
export const 편집_중 = state(() => '<div class="pop">\n  ' + popTop('who') + '\n  ' + banner() + '\n  …\n</div>', lockedPop, 380);
export const 저장_충돌 = state(dialog, () => body(false) + dialog(), 380);
export const 수정한_행 = state(() => table(false), () => body(false), 330);
