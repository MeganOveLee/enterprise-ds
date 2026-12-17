// Foundation/Interaction: 문서 화면은 Interaction.mdx. 누른 결과 · 바뀐 곳을 알려 주는 한 번짜리 움직임 (DS-ADR-041 · DS-ADR-053)
// 개요 격자(개요_격자)만 이 문서 안에서 비교하기 쉽게 되풀이하는 미리보기다. 제품 화면의 움직임은 그대로 한 번만
// 견본마다 실제 컴포넌트 마크업 + 누르면 움직이는 짧은 스크립트(제품은 화면 스크립트가 dsMotion 을 부름)
// 동작 줄이기 설정이면 움직이지 않고 결과만 보임(js/motion.js · components.css 「인터랙션」). 시간 · 곡선 토큰은 Foundation › Motion
import { emptyArt } from './_illustrations.js';
import { doDont } from './_dodont.js';

const html = (code) => ({ docs: { source: { language: 'html', code } } });

export default {
  title: 'Foundation/Interaction',
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Interaction.mdx
  parameters: { docs: { source: { language: 'html' } } },
};

const el = (h, w = '560px') => { const d = document.createElement('div'); d.style.maxWidth = w; d.innerHTML = h; return d; };
const M = () => window.dsMotion;
const btn = (t, cls, attrs = '') => '<button type="button" class="btn ' + cls + '"' + attrs + '>' + t + '</button>';
const GRIP = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="6" cy="4" r="1.2"/><circle cx="10" cy="4" r="1.2"/><circle cx="6" cy="8" r="1.2"/><circle cx="10" cy="8" r="1.2"/><circle cx="6" cy="12" r="1.2"/><circle cx="10" cy="12" r="1.2"/></svg>';
const row = (h) => '<div class="sb-row">' + h + '</div>';

// 1 숫자 굴러가기: 업무 개수가 바뀌는 순간 자릿수가 굴러감. 읽는 값은 안의 숨김 글자
const kpi = (t, id) => '<div class="card" style="flex:1;gap:4px"><span class="card-title" style="font-size:var(--body-sm)">' + t + '</span><b data-kpi="' + id + '" style="font-size:28px;font-weight:700"></b></div>';
export const 숫자_굴러가기 = {
  parameters: html('<b id="wait-count"></b>\n<script>dsMotion.roll(document.getElementById("wait-count"), 12);   // 값이 바뀔 때마다 같은 함수로: 11</script>'),
  render: () => {
    const d = el('<div style="display:flex;gap:12px">' + kpi('결재 대기', 'a') + kpi('이번 주 승인', 'b') + '</div>' + row(btn('1건 승인', 'btn--primary btn--filled') + btn('처음으로', 'btn--secondary btn--transparent')), '420px');
    d.style.display = 'grid'; d.style.gap = '12px';
    const a = d.querySelector('[data-kpi="a"]'), b = d.querySelector('[data-kpi="b"]');
    let va = 12, vb = 9;
    const reset = () => { va = 12; vb = 9; M().roll(a, va); M().roll(b, vb); };
    const [go, back] = d.querySelectorAll('.btn');
    go.addEventListener('click', () => { if (va > 0) { va -= 1; vb += 1; M().roll(a, va); M().roll(b, vb); } });
    back.addEventListener('click', reset);
    requestAnimationFrame(() => M() && reset());
    return d;
  },
};

// 2 방금 바뀐 행: 저장 직후 그 행이 옅은 브랜드 바탕으로 떴다가 사라짐
const DOCS = [['DOC-2610-0013', '브레이크 캘리퍼 조립 사양서', 'B.2'], ['DOC-2610-0012', '하우징 재질 변경 검토 보고서', 'A.3'], ['DOC-2610-0011', '커넥터 핀 배열 설계 기준', 'A.1']];
const docTable = '<div class="table_list"><div class="list"><table class="grid-table" aria-label="문서 목록"><colgroup><col style="width:140px"><col><col style="width:64px"></colgroup>' +
  '<thead><tr><th>문서 번호</th><th>문서 명</th><th>버전</th></tr></thead><tbody>' +
  DOCS.map(([n, t, v]) => '<tr><td><a href="#" class="grid-custom-rows-link">' + n + '</a></td><td class="is-left">' + t + '</td><td>' + v + '</td></tr>').join('') + '</tbody></table></div></div>';
export const 방금_바뀐_행 = {
  parameters: html('<tr class="is-flash">…</tr>   <!-- 또는 dsMotion.flash(행): 저장 · 추가 직후 한 번 -->'),
  render: () => {
    const d = el(docTable + row(btn('개정 저장', 'btn--primary btn--filled')));
    d.style.display = 'grid'; d.style.gap = '12px';
    let rev = 3;
    d.querySelector('.btn').addEventListener('click', () => {
      rev += 1;
      const tr = d.querySelectorAll('tbody tr')[1];
      tr.lastElementChild.textContent = 'A.' + rev;
      M().flash(tr);
      M().announce('DOC-2610-0012 버전 A.' + rev + '로 저장되었습니다.');
    });
    return d;
  },
};

// 3 상태 칩이 바뀜: 승인 직후 칩이 한 번 튀며 새 색으로
export const 상태_칩_바뀜 = {
  parameters: html('<span class="status-chip status-chip--success is-changed">승인</span>   <!-- 또는 글자 · 색을 바꾼 뒤 dsMotion.pop(칩) -->'),
  render: () => {
    const d = el(row('<span style="font-size:var(--body-sm);color:var(--color-text-muted)">DOC-2610-0012 · 하우징 재질 변경 검토 보고서</span><span class="status-chip status-chip--warning">검토</span>') +
      row(btn('승인', 'btn--primary btn--filled') + btn('처음으로', 'btn--secondary btn--transparent')));
    d.style.display = 'grid'; d.style.gap = '12px';
    const chip = d.querySelector('.status-chip');
    const [ok, back] = d.querySelectorAll('.btn');
    ok.addEventListener('click', () => { chip.className = 'status-chip status-chip--success'; chip.textContent = '승인'; M().pop(chip); });
    back.addEventListener('click', () => { chip.className = 'status-chip status-chip--warning'; chip.textContent = '검토'; });
    return d;
  },
};

// 4 누르면 살짝 들어감: 누르는 동안 버튼 · 페이지 번호가 96%로
const PRESS = row(btn('등록', 'btn--primary btn--filled') + btn('임시 저장', 'btn--secondary btn--outlined') + btn('필터 초기화', 'btn--secondary btn--transparent')) +
  '<nav class="ui-pagination" aria-label="페이지 이동" style="justify-content:flex-start">' + [1, 2, 3].map((n) => '<button type="button" class="ui-pagination__btn' + (n === 1 ? ' is-active" aria-current="page' : '') + '">' + n + '</button>').join('') + '</nav>';
export const 누름 = {
  parameters: html('<button type="button" class="btn btn--primary btn--filled">등록</button>   <!-- 클래스 추가 없음: 누르는 동안 --scale-press -->'),
  render: () => { const d = el(PRESS); d.style.display = 'grid'; d.style.gap = '12px'; return d; },
};

// 5 탭 밑줄이 미끄러짐: js/tabs.js 가 밑줄 하나를 고른 탭 아래로 옮김
const TABS = ['기본 정보', '첨부 파일', '결재 이력', '관련 도면'];
const popTabs = '<div class="tab"><ul role="tablist" aria-label="문서 상세">' + TABS.map((t, i) => '<li role="tab" tabindex="' + (i ? -1 : 0) + '" aria-selected="' + !i + '"' + (i ? '' : ' class="is-active"') + '>' + t + '</li>').join('') + '</ul></div>';
export const 탭_밑줄 = {
  parameters: html('<script src="js/tabs.js"></script>   <!-- 고른 탭(aria-selected · .is-active)이 바뀌면 밑줄이 따라감 -->\n' + popTabs),
  render: () => {
    const d = el('<div class="pop" style="height:auto;min-width:0;overflow:visible">' + popTabs + '</div>');
    const tabs = [...d.querySelectorAll('[role="tab"]')];
    const pick = (t, focus) => { tabs.forEach((x) => { const on = x === t; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; }); if (focus) t.focus(); };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => pick(t));
      t.addEventListener('keydown', (e) => { const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (k === undefined) return; e.preventDefault(); pick(tabs[(k + tabs.length) % tabs.length], true); });
    });
    if (window.dsTabsInit) window.dsTabsInit(d);
    return d;
  },
};

// 6 저장 버튼이 체크로: 처리 중(스피너) 뒤 같은 자리에 「✓ 저장됨」, 결과 문장은 알림 자리로
export const 처리_끝_체크 = {
  parameters: html('<button type="button" class="btn btn--primary btn--filled">저장</button>\n<script>\n  // 저장 요청이 끝나면\n  dsMotion.done(button, { text: "저장됨", message: "문서가 저장되었습니다." });\n</script>'),
  render: () => {
    const d = el(row(btn('저장', 'btn--primary btn--filled', ' style="min-width:96px"')));
    const b = d.querySelector('.btn');
    b.addEventListener('click', () => {
      if (b.classList.contains('is-loading') || b.classList.contains('is-done')) return;
      b.classList.add('is-loading'); b.setAttribute('aria-busy', 'true');
      b.innerHTML = '<span class="spinner" aria-hidden="true"></span>저장 중';
      setTimeout(() => { b.textContent = '저장'; M().done(b, { text: '저장됨', message: '문서가 저장되었습니다.' }); }, M().reducedMotion() ? 0 : 900);
    });
    return d;
  },
};

// 7 다음 차이로: [다음 차이]가 다음 비교 결과 줄로 내려가고 그 줄이 한 번 테두리로 깜빡임
const PARTS = [['BRK-20417-01', '캘리퍼 바디', '1', '1'], ['BRK-20417-02', '피스톤 Ø54', '2', '2'], ['BRK-20417-03', '피스톤 실', '2', '2'], ['BRK-20417-04', '더스트 부트', '2', '2'],
  ['BRK-20417-05', '블리더 스크루', '1', '1'], ['BRK-20417-06', '패드 스프링', '2', '4'], ['BRK-20417-07', '가이드 핀', '2', '2'], ['BRK-20417-08', '핀 부트', '2', '2'],
  ['BRK-20417-09', '브래킷', '1', '1'], ['BRK-20417-10', '볼트 M12', '2', '없음'], ['BRK-20417-11', '와셔', '4', '4'], ['BRK-20417-12', '패드 센서', '없음', '1']];
const diffRow = ([n, t, a, b]) => {
  const one = a === '없음' || b === '없음';
  const cls = a === b ? '' : one ? ' class="compare-row--unassigned"' : ' class="compare-row--similar"';
  return '<tr' + cls + '><td><a href="#" class="grid-custom-rows-link">' + n + '</a></td><td class="is-left">' + t + '</td><td' + (a !== b && !one ? ' class="compare-qty"' : '') + '>' + a + ' → ' + b + '</td>' +
    '<td class="compare-cell">' + (a === b ? '' : one ? '한쪽에만 있음' : '수량 다름') + '</td></tr>';
};
const diffTable = '<div class="table_list"><div class="list" style="max-height:186px;overflow-y:auto"><table class="grid-table" id="bom-diff" aria-label="BOM 비교 결과"><colgroup><col style="width:120px"><col><col style="width:84px"><col style="width:96px"></colgroup>' +
  '<thead><tr><th>품목 번호</th><th>품목 명</th><th>수량</th><th>비교</th></tr></thead><tbody>' + PARTS.map(diffRow).join('') + '</tbody></table></div></div>';
export const 다음_차이 = {
  parameters: html('<button type="button" class="btn btn--secondary btn--outlined" data-ds-next-diff="#bom-diff">다음 차이</button>\n<span data-ds-diff-pos="#bom-diff">차이 3건</span>   <!-- js/motion.js 가 자동으로 붙음 -->'),
  render: () => {
    const d = el(diffTable + row(btn('다음 차이', 'btn--secondary btn--outlined', ' data-ds-next-diff="#bom-diff"') + '<span data-ds-diff-pos="#bom-diff" style="font-size:var(--body-sm);color:var(--color-text-muted)">차이 3건</span>'));
    d.style.display = 'grid'; d.style.gap = '12px';
    return d;
  },
};

// 8 끌어 순서 바꾸기: 손잡이를 끌면 놓을 자리에 선 · 나머지 줄이 비켜 줌, 키보드 = 손잡이에서 Alt + ↑ ↓
const APPROVERS = [['김도윤', '설계1팀', '검토'], ['이서연', '품질팀', '검토'], ['박지훈', '생산기술팀', '합의'], ['정우진', '설계1팀', '승인']];
const lineRow = ([n, dpt, role], i) => '<tr><td><button type="button" class="reorder-handle" aria-label="' + n + ' 순서 바꾸기" aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown" aria-describedby="reorder-hint">' + GRIP + '</button></td>' +
  '<td>' + (i + 1) + '</td><td>' + dpt + '</td><td>' + n + '</td><td>' + role + '</td></tr>';
const lineTable = '<div class="table_list"><div class="list"><table class="grid-table" aria-label="결재선"><colgroup><col style="width:36px"><col style="width:52px"><col><col><col style="width:72px"></colgroup>' +
  '<thead><tr><th><span class="sr-only">순서 바꾸기</span></th><th>No.</th><th>부서</th><th>이름</th><th>역할</th></tr></thead><tbody data-ds-reorder>' + APPROVERS.map(lineRow).join('') + '</tbody></table></div></div>';
export const 끌어_순서_바꾸기 = {
  parameters: html('<tbody data-ds-reorder>\n  <tr><td><button type="button" class="reorder-handle" aria-label="김도윤 순서 바꾸기" aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown">…</button></td> … </tr>\n</tbody>\n<!-- 바뀐 순서는 ds-reorder 이벤트의 detail.order -->'),
  render: () => {
    const d = el(lineTable + '<p id="reorder-hint" class="section-meta" style="margin:0">손잡이를 끌거나, 손잡이에 포커스를 두고 Alt + ↑ ↓ 로 옮깁니다.</p>', '480px');
    d.style.display = 'grid'; d.style.gap = '8px';
    const body = d.querySelector('tbody');
    body.addEventListener('ds-reorder', () => body.querySelectorAll('tr').forEach((tr, i) => { tr.children[1].textContent = i + 1; }));
    if (M()) M().reorderInit(d);
    return d;
  },
};

// 9 되돌리기 시간 막대: 삭제 뒤 확인 창 대신 [되돌리기] 토스트를 5초. 마우스 · 포커스가 있으면 멈춤
const FILES = ['부 첨부 · BRK-20417_시험성적서.pdf', '부 첨부 · BRK-20417_조립도.dwg'];
const fileRow = (t) => '<li style="display:flex;align-items:center;gap:8px;padding:6px 12px;border:1px solid var(--color-border-subtle);border-radius:var(--radius-card);font-size:var(--body-sm)">' + t + btn('삭제', 'btn--destructive btn--transparent btn--sm', ' style="margin-left:auto"') + '</li>';
export const 되돌리기_시간 = {
  parameters: html('<script>\n  // 삭제를 누르면 줄을 숨기고\n  dsMotion.undoToast({\n    message: "첨부 1건이 삭제되었습니다.",\n    onUndo: () => { /* 줄을 다시 보이고 dsMotion.flash(줄) */ },\n    onCommit: () => { /* 시간이 끝나면 서버에 삭제 요청 */ }\n  });\n</script>'),
  render: () => {
    const d = el('<ul style="list-style:none;margin:0;padding:0;display:grid;gap:4px">' + FILES.map(fileRow).join('') + '</ul>' +
      '<div class="toast-region" role="status" style="position:static;align-items:flex-start;min-height:72px"></div>', '420px');
    d.style.display = 'grid'; d.style.gap = '12px';
    const reg = d.querySelector('.toast-region');
    d.querySelectorAll('li').forEach((li) => {
      li.querySelector('.btn').addEventListener('click', () => {
        li.style.display = 'none';
        M().undoToast({ region: reg, message: '첨부 1건이 삭제되었습니다.', onUndo: () => { li.style.display = 'flex'; M().flash(li); }, onCommit: () => li.remove() });
      });
    });
    return d;
  },
};

// 10 빈 상태 배지가 한 번 움직임: 솔리드 일러스트의 이유 배지만, 나타날 때 한 번
const emptyBox = (type, t, desc) => '<div class="empty" role="status" style="padding:16px">' + emptyArt(type) + '<p class="empty__title">' + t + '</p><p class="empty__desc">' + desc + '</p></div>';
const EMPTY2 = '<div style="display:flex;gap:24px;flex-wrap:wrap">' + emptyBox('search', '검색 결과가 없습니다', '조건을 바꿔 다시 검색해 주십시오.') + emptyBox('network', '연결이 끊겼습니다', '잠시 뒤 다시 시도해 주십시오.') + '</div>';
export const 빈_상태_배지 = {
  parameters: html('<!-- 클래스 추가 없음: 솔리드 일러스트(.empty-illo)의 배지가 나타날 때 한 번 -->\n' + emptyBox('search', '검색 결과가 없습니다', '조건을 바꿔 다시 검색해 주십시오.')),
  render: () => {
    const d = el('<div data-empty>' + EMPTY2 + '</div>' + row(btn('다시 보기', 'btn--secondary btn--outlined')));
    d.style.display = 'grid'; d.style.gap = '12px';
    d.querySelector('.btn').addEventListener('click', () => { d.querySelector('[data-empty]').innerHTML = EMPTY2; });
    return d;
  },
};

// Do · Don't: 근거: Toast 「되돌리기」 · Modal 시안 C(되돌릴 수 없는 동작만 확인 창) · 규칙 「뜻은 글자로 전달합니다」
const UNDO_ICO = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 5 3.5 8.5 7 12"/><path d="M3.5 8.5H12a4.5 4.5 0 0 1 0 9H9"/></svg>';
const undoToast = '<div class="toast toast--undo" role="status" style="position:static;width:100%;box-shadow:none"><span class="toast__icon">' + UNDO_ICO + '</span><span class="toast__msg">첨부 1건이 삭제되었습니다.</span>' + btn('되돌리기', 'btn--secondary btn--transparent toast__action') + '</div>';
const confirmBox = '<div class="modal__dialog" role="dialog" aria-label="삭제 확인" style="width:100%;margin:0;box-shadow:none"><div class="modal__header"><h3 class="modal__title">첨부를 삭제하시겠습니까?</h3></div><div class="modal__body"><p>BRK-20417_조립도.dwg</p></div><div class="modal__footer">' + btn('취소', 'btn--secondary btn--transparent') + btn('삭제', 'btn--destructive btn--outlined') + '</div></div>';
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    { title: '되돌릴 수 있는 삭제는 확인 창 대신 되돌리기로 받습니다',
      do: [undoToast, '줄을 바로 지우고 [되돌리기] 토스트를 남깁니다. 실수로 눌러도 되돌릴 수 있어 묻는 단계가 필요 없습니다.'],
      dont: [confirmBox, '되돌릴 수 있는 삭제마다 확인 창을 띄우면 매번 한 번 더 눌러야 합니다. 확인 창은 되돌릴 수 없는 동작에만 씁니다(Modal 시안 C).'] },
    { title: '바뀐 결과는 글자로도 알립니다',
      do: [row('<span class="status-chip status-chip--success">승인</span><span style="font-size:var(--body-sm);color:var(--color-text-muted)">칩이 한 번 튀고 글자가 바뀝니다</span>'), '움직임은 시선만 모읍니다. 바뀐 상태는 칩 글자가 알리고, 화면 읽기 프로그램에도 같은 글자가 읽힙니다.'],
      dont: [row('<span class="status-chip status-chip--success" aria-hidden="true">&nbsp;</span><span style="font-size:var(--body-sm);color:var(--color-text-muted)">색만 바뀝니다</span>'), '색과 움직임만으로 알리면 색을 구분하기 어렵거나 동작 줄이기를 켠 사용자는 바뀐 것을 알 수 없습니다.'] },
  ]),
};

// ── 개요 격자 ─────────────────────────────────────────────
// 위 10가지를 한 화면에 비교하는 타일 격자. 타일마다 이름 · 알려 주는 것 · 사용처와 실제 컴포넌트가 계속 되풀이해 움직인다(타일마다 어긋나게 시작).
// 미리보기일 뿐이라 화면 읽기 프로그램에는 숨기고(aria-hidden · inert) 뜻은 타일 글자가 전달한다. [움직임 멈춤]으로 멈출 수 있고,
// 「동작 줄이기」 설정이면 처음부터 움직이지 않고 결과 모양만 보인다. 알림 자리(announce)를 부르지 않게 dsMotion.done · 되돌리기 시간 밖의 것은 클래스로 직접 그린다.
const CHECK_SVG = '<svg class="ds-check" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-4.9"/></svg>';
const miniTable = (rows) => '<div class="table_list"><div class="list"><table class="grid-table" aria-label="미리보기"><tbody>' + rows + '</tbody></table></div></div>';
const later = (x, fn, ms) => { x.timers.push(setTimeout(fn, ms)); };

const IX = [
  { name: '숫자 굴러가기', kind: '바뀐 곳', tells: '업무 개수가 방금 바뀌었습니다.', use: '대시보드 카드 숫자 · 결재 배지 · 검색 결과 건수', code: 'dsMotion.roll(요소, 값)',
    html: '<div class="sb-ix__pair"><span class="sb-ix__label">결재 대기</span><b class="sb-ix__num" data-n></b></div>',
    make: (s) => { const n = s.querySelector('[data-n]'); let v = 12; return { init: () => M().roll(n, 12), play: () => { v = v <= 9 ? 12 : v - 1; M().roll(n, v); }, end: () => M().roll(n, 11) }; } },
  { name: '방금 바뀐 행', kind: '바뀐 곳', tells: '저장 · 추가한 행이 어디인지입니다. 옅은 브랜드 바탕이 한 번 떴다 사라집니다.', use: '목록 표 · 편집 표 · 결재선 표', code: '.is-flash · dsMotion.flash(행)',
    html: miniTable(DOCS.map(([n, t, v]) => '<tr><td class="is-left">' + t + '</td><td>' + v + '</td></tr>').join('')),
    make: (s) => { const tr = s.querySelectorAll('tr')[1]; let rev = 3; const bump = () => { rev += 1; tr.lastElementChild.textContent = 'A.' + rev; }; return { play: () => { bump(); M().flash(tr); }, end: bump }; } },
  { name: '상태 칩 전환', kind: '바뀐 곳', tells: '상태가 바뀌었습니다. 칩이 한 번 튀며 새 색이 됩니다.', use: 'Status Chip: 결재 · 승인 · 반려 직후', code: '.status-chip.is-changed · dsMotion.pop(칩)',
    html: '<span class="status-chip status-chip--warning">검토</span>',
    make: (s) => { const chip = s.querySelector('.status-chip'); let ok = false; const set = (on) => { ok = on; chip.className = 'status-chip status-chip--' + (on ? 'success' : 'warning'); chip.textContent = on ? '승인' : '검토'; };
      return { play: () => { set(!ok); M().pop(chip); }, end: () => set(true) }; } },
  { name: '누르기', kind: '조작 반응', tells: '눌렸습니다. 누르는 동안 96%로 작아집니다.', use: 'Button · 페이지 번호', code: '클래스 추가 없음 · --scale-press',
    html: btn('등록', 'btn--primary btn--filled'),
    make: (s, x) => { const b = s.querySelector('.btn'); return { play: () => { b.classList.add('is-pressed'); later(x, () => b.classList.remove('is-pressed'), 420); } }; } },
  { name: '탭 밑줄', kind: '조작 반응', tells: '어느 탭에서 어느 탭으로 왔는지입니다. 밑줄이 다음 탭으로 미끄러집니다.', use: 'Tabs: 팝업 탭 · 패널 탭', code: '.tab-indicator (js/tabs.js)',
    html: '<div class="pop">' + popTabs + '</div>',
    make: (s) => { const tabs = [...s.querySelectorAll('[role="tab"]')]; let at = 0;
      const pick = (i) => { at = i; tabs.forEach((t, k) => { const on = k === i; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; }); };
      return { init: () => { if (window.dsTabsInit) window.dsTabsInit(s); }, play: () => pick((at + 1) % tabs.length), end: () => pick(2) }; } },
  { name: '처리 끝 체크', kind: '조작 반응', tells: '누른 동작이 끝났습니다. 버튼 자리에 「✓ 저장됨」이 잠깐 보입니다.', use: '등록 창 [저장] · [결재 요청]', code: '.btn.is-done · dsMotion.done(버튼)',
    html: btn('저장', 'btn--primary btn--filled'),
    make: (s, x) => { const b = s.querySelector('.btn'); const back = () => { b.className = 'btn btn--primary btn--filled'; b.removeAttribute('aria-busy'); b.textContent = '저장'; };
      const fin = () => { b.classList.remove('is-loading'); b.removeAttribute('aria-busy'); b.classList.add('is-done'); b.innerHTML = CHECK_SVG + '저장됨'; };
      return { play: () => { back(); b.classList.add('is-loading'); b.setAttribute('aria-busy', 'true'); b.innerHTML = '<span class="spinner" aria-hidden="true"></span>저장 중'; later(x, fin, 800); later(x, back, 2400); }, end: fin }; } },
  { name: '다음 차이', kind: '길 안내', tells: '다음 차이가 있는 줄입니다. 내려간 줄이 한 번 테두리로 깜빡이고 포커스가 해당 줄로 갑니다.', use: 'BOM Compare · 개정 비교', code: '[data-ds-next-diff] · dsMotion.nextDiff(표)',
    html: miniTable([PARTS[3], PARTS[5], PARTS[8], PARTS[9]].map(([, t, a, b]) => { const one = a === '없음' || b === '없음'; const cls = a === b ? '' : one ? ' class="compare-row--unassigned"' : ' class="compare-row--similar"'; return '<tr' + cls + '><td class="is-left">' + t + '</td><td>' + a + ' → ' + b + '</td><td class="compare-cell">' + (a === b ? '' : one ? '한쪽에만' : '수량 다름') + '</td></tr>'; }).join('')) + '<span class="sb-ix__pos" data-pos>차이 1 / 2</span>',
    make: (s, x) => { const diffs = [...s.querySelectorAll('.compare-row--similar, .compare-row--unassigned')]; const pos = s.querySelector('[data-pos]'); let at = -1;
      return { play: () => { at = (at + 1) % diffs.length; const r = diffs[at]; diffs.forEach((d) => d.classList.remove('is-hit')); void r.offsetWidth; r.classList.add('is-hit'); pos.textContent = '차이 ' + (at + 1) + ' / ' + diffs.length; later(x, () => r.classList.remove('is-hit'), 1700); } }; } },
  { name: '끌어 순서 바꾸기', kind: '길 안내', tells: '놓을 자리입니다. 선이 생기고 나머지 줄이 비켜 줍니다. 키보드는 손잡이에서 Alt + ↑ ↓입니다.', use: 'Approval Line 결재선 · 편집 표 행 순서', code: '[data-ds-reorder] · .reorder-handle',
    html: miniTable(APPROVERS.slice(0, 3).map(lineRow).join('')),
    make: (s) => { const body = s.querySelector('tbody'); let n = 0;
      const renum = () => [...body.children].forEach((tr, i) => { tr.children[1].textContent = i + 1; });
      const move = (animate) => { const rows = [...body.children]; const before = new Map(rows.map((r) => [r, r.getBoundingClientRect().top]));
        const hit = n % 2 === 0 ? rows[0] : rows[rows.length - 1];
        if (n % 2 === 0) body.insertBefore(rows[0], rows[1].nextSibling); else body.insertBefore(rows[rows.length - 1], rows[0]);
        n += 1; renum();
        if (!animate) return;
        [...body.children].forEach((r) => { const d = before.get(r) - r.getBoundingClientRect().top; if (Math.abs(d) >= 1 && r.animate) r.animate([{ transform: 'translateY(' + d + 'px)' }, { transform: 'none' }], { duration: 240, easing: 'ease-out' }); });
        M().flash(hit); };
      return { play: () => move(true), end: () => move(false) }; } },
  { name: '되돌리기 시간', kind: '길 안내', tells: '삭제를 되돌릴 수 있는 남은 시간입니다. 확인 창 대신 토스트의 막대가 줄어듭니다.', use: 'Toast: 첨부 · 관련 객체 · 결재선 행 삭제', code: '.toast--undo · dsMotion.undoToast()', period: 3800,
    html: '<div class="toast-region" data-region></div>',
    make: (s) => { const region = s.querySelector('[data-region]'); const show = (ms) => M().undoToast({ region, message: '첨부 1건이 삭제되었습니다.', ms }); return { play: () => show(2800), end: () => show(600000) }; } },
  { name: '빈 상태 배지', kind: '빈 상태', tells: '비어 있는 이유입니다. 나타날 때 이유 배지만 한 번 흔들립니다.', use: 'Empty: 솔리드 일러스트의 검색 · 네트워크 · 오류 배지', code: '클래스 추가 없음 · .empty-illo__mark',
    html: '<div data-empty></div>',
    make: (s) => { const box = s.querySelector('[data-empty]'); const draw = () => { box.innerHTML = emptyBox('search', '검색 결과가 없습니다', '조건을 바꿔 다시 검색해 주십시오.'); }; return { init: draw, play: draw, end: draw }; } },
];

export const 개요_격자 = {
  parameters: html('<!-- 이 문서 개요 전용 미리보기: 제품 화면의 움직임은 한 번만 일어나고 멈춥니다 -->'),
  render: () => {
    const reduced = !!(M() && M().reducedMotion());
    const d = document.createElement('div');
    d.className = 'sb-ix';
    d.innerHTML = '<div class="sb-ix__bar"><button type="button" class="btn btn--secondary btn--outlined sb-ix__toggle"' + (reduced ? ' hidden' : '') + '>움직임 멈춤</button>' +
      '<span class="sb-ix__note">' + (reduced ? '운영체제의 「동작 줄이기」가 켜져 있어 움직이지 않고 결과 모양만 보입니다.' : '이 개요만 비교하기 쉽게 계속 되풀이합니다. 제품 화면에서는 한 번 움직이고 멈춥니다.') + '</span></div>' +
      '<div class="sb-ix__grid">' + IX.map((t) => '<article class="sb-ix__tile"><div class="sb-ix__stage" aria-hidden="true" inert>' + t.html + '</div><div class="sb-ix__info">' +
        '<div class="sb-ix__head"><h4 class="sb-ix__name">' + t.name + '</h4><span class="sb-ix__kind">' + t.kind + '</span></div>' +
        '<p class="sb-ix__desc">' + t.tells + '</p><p class="sb-ix__use"><b>사용처</b> ' + t.use + '</p><p class="sb-ix__code"><code>' + t.code + '</code></p></div></article>').join('') + '</div>';
    const stages = d.querySelectorAll('.sb-ix__stage');
    const tiles = IX.map((t, i) => { const x = { timers: [], loop: null, period: t.period || 2800 }; x.api = t.make(stages[i], x); return x; });
    let paused = false, visible = true, dead = false;
    const stopAll = () => { dead = true; tiles.forEach((x) => { clearTimeout(x.loop); x.timers.forEach(clearTimeout); }); };
    const tick = (x) => { x.loop = setTimeout(() => { if (dead) return; if (!d.isConnected) { stopAll(); return; } if (!paused && visible) x.api.play(); tick(x); }, x.period); };
    const toggle = d.querySelector('.sb-ix__toggle');
    toggle.addEventListener('click', () => { paused = !paused; toggle.textContent = paused ? '움직임 재생' : '움직임 멈춤'; });
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; }).observe(d);
    let tries = 0;
    const start = () => {
      if (!d.isConnected) { if (++tries < 30) requestAnimationFrame(start); return; }
      tiles.forEach((x) => { if (x.api.init) x.api.init(); });
      if (reduced) { tiles.forEach((x) => { if (x.api.end) x.api.end(); }); return; }
      tiles.forEach((x, i) => { x.timers.push(setTimeout(() => { if (dead) return; x.api.play(); tick(x); }, 300 + i * 320)); });
    };
    requestAnimationFrame(start);
    return d;
  },
};
