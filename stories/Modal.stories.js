// Overlay/Modal: 문서 화면은 Modal.mdx. Figma 이름 = Modal(🗣️ Feedback Components 4060:886), DS 클래스 = .modal
// 같은 페이지 위에 뜨는 확인 창. 열기 · 닫기 · 포커스 가두기 · Esc = js/modal.js(.storybook/preview-head.html 에서 일반 스크립트로 불러옴)
// 예시는 크기를 정한 틀(frame) 안에 그림: 틀에 transform 을 두면 position: fixed 인 덮개가 화면 전체가 아니라 틀 안만 덮음
// 늘 열려 있는 예시(정지 그림)은 문서 화면을 막지 않도록 aria-modal 을 빼고 그림. 실제 마크업(aria-modal · hidden)은 「코드 보기」
import { matrix } from './_matrix.js';
import { enablePseudo } from './_pseudo.js';
import { doDont } from './_dodont.js';

const svg = (d, s = 16) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const I = {
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  minus: '<path d="M6 12h12"/>',
};
const btn = (t, cls, attrs = '') => '<button type="button" class="btn ' + cls + '"' + attrs + '>' + t + '</button>';

// ── 확인 창 조각 ──
const TEXT = { title: '저장하지 않은 내용이 있습니다', desc: '저장하지 않고 나가면 바뀐 내용이 사라집니다.' };
// 버튼 3개: 순서 [저장 안 함] [취소] [저장], 열 때 포커스 = [취소] (A · 2번). ps = 정지 그림용 상태 클래스
const FOOT = (ps = {}) =>
  btn('저장 안 함', 'btn--destructive btn--outlined' + (ps.discard || ''), ' data-modal-close="discard"') +
  btn('취소', 'btn--secondary btn--transparent' + (ps.cancel || ''), ' data-modal-close="cancel" data-modal-initial') +
  btn('저장', 'btn--primary btn--filled' + (ps.save || ''), ' data-modal-close="save"');
const CLOSE = (ps = '') => '<button type="button" class="btn btn--secondary btn--transparent btn--icon' + ps + '" data-modal-close="cancel" aria-label="닫기">' + svg(I.close, 16) + '</button>';
// 창(.modal__dialog): live = 실제로 여닫는 창(aria-modal), 아니면 정지 그림
const dialog = ({ id, title = TEXT.title, desc = TEXT.desc, close = true, foot = FOOT(), live = false, style = '' }) =>
  '<div class="modal__dialog" role="dialog"' + (live ? ' aria-modal="true"' : '') + ' aria-labelledby="' + id + '-title" aria-describedby="' + id + '-desc"' + (style ? ' style="' + style + '"' : '') + '>' +
  '<div class="modal__header"><h2 class="modal__title" id="' + id + '-title">' + title + '</h2>' + (close ? CLOSE() : '') + '</div>' +
  '<div class="modal__body"><p id="' + id + '-desc">' + desc + '</p></div>' +
  '<div class="modal__footer">' + foot + '</div></div>';
const modal = (o) => '<div class="modal" id="' + o.id + '"' + (o.live ? ' hidden' : '') + '>' + dialog(o) + '</div>';

// 「코드 보기」: 실제로 쓰는 마크업(닫힌 상태 · aria-modal)
const CODE = ({ title = TEXT.title, desc = TEXT.desc, close = true } = {}) => [
  '<!-- 여는 버튼: 바뀐 내용이 있을 때 화면 스크립트가 window.modalOpen(\'unsaved-modal\', 이 버튼): 또는 data-modal-open="unsaved-modal" -->',
  '<div class="modal" id="unsaved-modal" hidden>',
  '  <div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="unsaved-modal-title" aria-describedby="unsaved-modal-desc">',
  '    <div class="modal__header">',
  '      <h2 class="modal__title" id="unsaved-modal-title">' + title + '</h2>',
  close ? '      <button type="button" class="btn btn--secondary btn--transparent btn--icon" data-modal-close="cancel" aria-label="닫기"><svg …/></button>' : null,
  '    </div>',
  '    <div class="modal__body"><p id="unsaved-modal-desc">' + desc + '</p></div>',
  '    <div class="modal__footer">',
  '      <button type="button" class="btn btn--destructive btn--outlined" data-modal-close="discard">저장 안 함</button>',
  '      <button type="button" class="btn btn--secondary btn--transparent" data-modal-close="cancel" data-modal-initial>취소</button>',
  '      <button type="button" class="btn btn--primary btn--filled" data-modal-close="save">저장</button>',
  '    </div>',
  '  </div>',
  '</div>',
  '<script>',
  '  document.getElementById(\'unsaved-modal\').addEventListener(\'modal:close\', (e) => {',
  '    // e.detail.action = \'discard\'(저장 안 함) · \'cancel\'(취소 · Esc · 닫기) · \'save\'(저장)',
  '  });',
  '</script>',
].filter((l) => l !== null).join('\n');

// ── 뒤 화면: 등록 창(Popup Window) 한 장. 확인 창은 이 창의 닫기를 누를 때 뜸 ──
const field = (label, control, id, col2 = false) =>
  '<div class="ff-field' + (col2 ? ' col-2' : '') + '"><label class="search-label" for="' + id + '">' + label + '</label><div class="td">' + control + '</div></div>';
const registerWindow = (u, { live = false } = {}) =>
  '<div class="pop" style="height:100%;min-width:0">' +
  '<div class="top"><div class="top-title-area"><span class="doc-type-badge">' + svg(I.doc, 16) + '</span><h3>문서 등록</h3></div>' +
  '<div class="top-btn-area">' + btn('임시 저장', 'btn--secondary btn--outlined') + btn('등록', 'btn--primary btn--filled') +
  '<button type="button" class="pop-close" aria-label="닫기"' + (live ? ' data-demo-close="' + u + '"' : '') + '>' + svg(I.close, 16) + '</button></div></div>' +
  '<div class="contents"><div class="seach_arm"><div class="leftbt"><button type="button" class="section-toggle" aria-expanded="true" aria-label="기본 정보 접기">' + svg(I.minus, 16) + '</button><h4>기본 정보</h4></div></div>' +
  '<div class="pro_table"><div class="form-grid-2">' +
  field('문서 명', '<input class="input" id="' + u + '-name" value="브레이크 캘리퍼 조립 사양서" data-saved="" placeholder="문서 명 입력">', u + '-name') +
  field('작업현황', '<select class="select" id="' + u + '-state"><option>작업 중</option><option>검토 중</option></select>', u + '-state') +
  field('설명', '<textarea class="textarea" id="' + u + '-desc" rows="3" data-saved="" placeholder="문서의 목적 · 변경 내용 입력">조립 순서와 체결 토크 기준</textarea>', u + '-desc', true) +
  '</div></div></div></div>';

// 틀: 제품의 창 한 장 크기. transform 으로 덮개(fixed)를 틀 안에 가둠
const frame = (inner, h = 400) =>
  '<div style="position:relative;max-width:760px;height:' + h + 'px;overflow:hidden;transform:translateZ(0);border:1px solid var(--color-border-base);border-radius:var(--radius-card)">' + inner + '</div>';

let uid = 0;   // 한 문서 화면에 같은 예시가 여러 번 그려질 수 있어 id 를 겹치지 않게
const next = () => 'mdl' + (++uid);

export default {
  title: '공통/Overlay/Modal',
  id: 'overlay-modal',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Modal.mdx
  parameters: { docs: { source: { language: 'html' } } },
};

// ── 예시 ──
// 정지 그림: 등록 창 위에 확인 창이 열린 모습. 열린 직후라 포커스가 [취소]에 있음
export const 저장하지_않고_나가기 = {
  parameters: { docs: { source: { code: CODE() } } },
  render: () => {
    enablePseudo();
    const u = next();
    return frame(registerWindow(u) + modal({ id: u + '-modal', foot: FOOT({ cancel: ' ps-focus-visible' }) }), 400);
  },
};

// 직접 열어 보기: 등록 창의 닫기를 누르면 바뀐 내용이 있을 때만 확인 창을 엶. 고른 버튼은 아래 줄에 표시
const RESULT = {
  discard: '[저장 안 함]: 저장하지 않고 등록 창을 닫습니다.',
  cancel: '[취소]: 확인 창만 닫고 등록 창으로 돌아갑니다. 입력한 내용은 그대로입니다.',
  save: '[저장]: 저장한 뒤 등록 창을 닫습니다.',
};
let demoReady = false;
const wireDemo = () => {
  if (demoReady) return;
  demoReady = true;
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-demo-close]');
    if (!b) return;
    const u = b.getAttribute('data-demo-close');
    const box = document.getElementById(u + '-box');
    const out = document.getElementById(u + '-out');
    const dirty = box && Array.from(box.querySelectorAll('[data-saved]')).some((el) => el.value !== el.getAttribute('data-saved'));
    if (dirty && window.modalOpen) window.modalOpen(u + '-modal', b);
    else if (out) out.textContent = '바뀐 내용이 없어 확인 창 없이 등록 창을 닫습니다(예시에서는 닫지 않습니다).';
  });
  document.addEventListener('modal:close', (e) => {
    const out = document.getElementById(e.target.id.replace(/-modal$/, '') + '-out');
    if (out) out.textContent = RESULT[e.detail.action] || '';
  });
};
export const 직접_열어_보기 = {
  parameters: { docs: { source: { code: CODE() } } },
  render: () => {
    wireDemo();
    const u = next();
    return '<div id="' + u + '-box">' + frame(registerWindow(u, { live: true }) + modal({ id: u + '-modal', live: true }), 400) +
      '<p class="sb-note" id="' + u + '-out" role="status" style="margin:8px 0 0;min-height:1.6em"></p></div>';
  },
};

// ── Do · Don't: 미리보기만. 창만 그림(덮개 없이) ──
const mini = (o) => dialog({ id: next(), style: 'width:100%;margin:0;align-self:flex-start;box-shadow:none', ...o });   // 위 정렬(가운데 맞춤 margin:auto 를 풂): 두 칸 높이가 달라도 창 위치가 맞게
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: (_, ctx) => doDont([
    // 근거: Polaris Modal · KRDS 모달 · Cloudscape Unsaved changes: 버튼 이름은 「확인 · 예」 대신 동작 이름
    { title: '버튼 이름은 누르면 일어나는 동작으로 짓습니다',
      do: [mini({}), '누르면 일어나는 일을 버튼 이름으로 짓습니다(예: [저장 안 함] · [저장]). 제목을 다시 읽지 않아도 고를 수 있습니다.'],
      dont: [mini({ foot: btn('아니요', 'btn--destructive btn--outlined') + btn('취소', 'btn--secondary btn--transparent') + btn('예', 'btn--primary btn--filled') }),
        '[예] · [아니요]는 제목이 질문이 아니면 무엇에 답하는지 알 수 없습니다.'] },
    // 근거: 구성 「본문」 · Popup Window(등록 · 상세 = 새 창) · js/modal.js(Esc = 취소)
    { title: '확인 창에서는 묻고 답만 받습니다',
      do: [mini({ title: '문서를 삭제하시겠습니까?', desc: '삭제한 문서는 되돌릴 수 없습니다.', foot: btn('취소', 'btn--secondary btn--transparent') + btn('삭제', 'btn--destructive btn--filled') }),
        '본문에는 「삭제한 문서는 되돌릴 수 없습니다」처럼 버튼을 누르면 일어날 일만 간단히 적습니다.'],
      dont: [mini({ title: '문서를 삭제하시겠습니까?', desc: '<label class="search-label" style="display:block;margin-bottom:4px">삭제 사유</label><textarea class="textarea" rows="2" aria-label="삭제 사유" style="width:100%"></textarea>',
        foot: btn('취소', 'btn--secondary btn--transparent') + btn('삭제', 'btn--destructive btn--filled') }),
        '삭제 사유처럼 기록으로 남길 내용은 확인 창에서 받지 않습니다.'] },
  ].slice(ctx && ctx.globals && ctx.globals.brand === 'assistant' ? 1 : 0)),
};

// ── 전체 상태: 창 안의 버튼(닫기 · 푸터 버튼 3개). 모양 · 상태는 Button 과 같음 ──
export const 전체_상태 = {
  parameters: { controls: { disable: true }, docs: { source: { code: '<!-- 닫기 = .btn--secondary.btn--transparent.btn--icon · 푸터 = [저장 안 함] destructive outlined · [취소] secondary transparent · [저장] primary filled. Hovered · Focused 는 CSS가 표시 -->' } } },
  render: () => {
    enablePseudo();
    const row = (x) => [CLOSE(x), btn('저장 안 함', 'btn--destructive btn--outlined' + x), btn('취소', 'btn--secondary btn--transparent' + x), btn('저장', 'btn--primary btn--filled' + x)];
    return matrix(['닫기', '저장 안 함', '취소', '저장'], [
      ['Default', row('')],
      ['Hovered', row(' ps-hover')],
      ['Pressed', row(' ps-active')],
      ['Focused', row(' ps-focus-visible')],
    ]);
  },
};

// ── Playground ──
export const Playground = {
  argTypes: {
    title: { control: 'text', description: '제목: `.modal__title` (aria-labelledby). 짧은 상태 문장 또는 질문' },
    description: { control: 'text', description: '본문: `.modal__body p` (aria-describedby). 버튼을 누르면 일어날 일을 간단히' },
    close: { control: 'boolean', description: '닫기 버튼(✕): `.btn--icon` · `data-modal-close="cancel"`. 누르면 [취소]와 같습니다' },
  },
  args: { title: TEXT.title, description: TEXT.desc, close: true },
  parameters: { docs: { source: { transform: (_, { args }) => CODE({ title: args.title, desc: args.description, close: args.close }) } } },
  render: (a) => {
    const u = next();
    return frame(registerWindow(u) + modal({ id: u + '-modal', title: a.title, desc: a.description, close: a.close }), 400);
  },
};

// 위험 · 오류 아이콘: 채운 모양 + 흰 표시(Figma 작은 창 시안과 같음). 색은 .modal__icon(--color-icon-danger)
const MARK = ' style="stroke:var(--color-icon-on-color)" stroke-width="2.2"';
const WARN_FILL = '<path d="M12 3.5l9.5 16.5h-19z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/><path d="M12 10v4M12 17h.01"' + MARK + '/>';
const ALERT = '<circle cx="12" cy="12" r="9.5" fill="currentColor" stroke="none"/><path d="M12 7.5v5.5M12 16.5h.01"' + MARK + '/>';
// 작은 창 셋 (DS-ADR-092): 제목 16 반굵게 · 오른쪽 닫기 · 머리와 본문 사이 선 없음 · 취소 · 닫기는 글자 버튼
// 위험 · 오류 = 제목 앞 빨간 아이콘 20(타일 없음). 해결 버튼(최신 내용 불러오기)은 닫기 뒤 맨 오른쪽
const iconDialog = (id, { icon, title, desc, foot }) => '<div class="modal__dialog modal__dialog--danger" role="alertdialog" aria-labelledby="' + id + '-title" aria-describedby="' + id + '-desc">' +
  '<div class="modal__header"><span class="modal__icon" aria-hidden="true">' + svg(icon, 20) + '</span><h2 class="modal__title" id="' + id + '-title">' + title + '</h2>' + CLOSE() + '</div>' +
  '<div class="modal__body"><p id="' + id + '-desc">' + desc + '</p></div>' +
  '<div class="modal__footer">' + foot + '</div></div>';
const dangerDialog = (id) => iconDialog(id, { icon: WARN_FILL, title: '결재선 Template 삭제',
  desc: '「설계 변경 기본 결재선」을 삭제합니다. 삭제하면 되돌릴 수 없습니다.',
  foot: btn('취소', 'btn--secondary btn--transparent', ' data-modal-close="cancel" data-modal-initial') + btn('삭제', 'btn--destructive btn--filled', ' data-modal-close="delete"') });
const errorDialog = (id) => iconDialog(id, { icon: ALERT, title: '저장하지 못했습니다',
  desc: '다른 사람이 먼저 저장했습니다. 최신 내용을 불러온 뒤 다시 저장해 주십시오.',
  foot: btn('닫기', 'btn--secondary btn--transparent', ' data-modal-close="cancel" data-modal-initial') + btn('최신 내용 불러오기', 'btn--primary btn--filled', ' data-modal-close="reload"') });
const inputDialog = (id) => '<div class="modal__dialog" role="dialog" aria-labelledby="' + id + '-title">' +
  '<div class="modal__header"><h2 class="modal__title" id="' + id + '-title">결재선 이름 입력</h2>' + CLOSE() + '</div>' +
  '<div class="modal__body"><div class="ff-field"><label class="search-label" for="' + id + '-name">결재선 이름<span class="required" aria-hidden="true"></span></label>' +
  '<div class="td"><input class="input" id="' + id + '-name" aria-required="true" value="설계 변경 기본 결재선"></div></div></div>' +
  '<div class="modal__footer">' + btn('취소', 'btn--secondary btn--transparent', ' data-modal-close="cancel"') + btn('저장', 'btn--primary btn--filled', ' data-modal-close="save"') + '</div></div>';
export const 시안_위험_동작_확인 = {
  parameters: { docs: { source: { code: '<div class="modal" id="delete-template" hidden>\n  ' + dangerDialog('delete-template').replace('role="alertdialog"', 'role="alertdialog" aria-modal="true"') + '\n</div>' } } },
  render: () => '<div class="sb-frame"><div class="modal">' + dangerDialog(next()) + '</div></div>',
};
export const 작은_창_입력 = {
  parameters: { docs: { source: { code: '<div class="modal" id="line-name" hidden>\n  ' + inputDialog('line-name').replace('role="dialog"', 'role="dialog" aria-modal="true"') + '\n</div>' } } },
  render: () => '<div class="sb-frame"><div class="modal">' + inputDialog(next()) + '</div></div>',
};
export const 작은_창_오류 = {
  parameters: { docs: { source: { code: '<div class="modal" id="save-error" hidden>\n  ' + errorDialog('save-error').replace('role="alertdialog"', 'role="alertdialog" aria-modal="true"') + '\n</div>' } } },
  render: () => '<div class="sb-frame"><div class="modal">' + errorDialog(next()) + '</div></div>',
};

// 보내기 전 확인: 제목은 질문, 본문은 받는 사람 · 바뀌는 값 · 보낼 글. 보낼 글은 이 창에서 고칠 수 있음
const sendDialog = (id) => '<div class="modal__dialog" role="dialog" aria-labelledby="' + id + '-title">' +
  '<div class="modal__header"><h2 class="modal__title" id="' + id + '-title">일정 변경 요청을 보내시겠어요?</h2>' + CLOSE() + '</div>' +
  '<div class="modal__body"><div class="form-grid-2">' +
  '<div class="ff-field col-2"><label class="search-label" for="' + id + '-to">받는 사람</label><div class="td"><input class="input" id="' + id + '-to" value="박서연" readonly></div></div>' +
  '<div class="ff-field col-2"><label class="search-label" for="' + id + '-due">바꿀 마감일</label><div class="td"><div class="ui-datepicker"><button type="button" class="ui-datepicker__icon" aria-label="바꿀 마감일 달력">' + svg('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>') + '</button><input class="ui-datepicker__input" id="' + id + '-due" value="2026-10-16"></div></div></div>' +
  '<div class="ff-field col-2"><label class="search-label" for="' + id + '-msg">요청 내용</label><div class="td"><textarea class="textarea" id="' + id + '-msg" rows="4">시험 성적서가 10월 15일에 나옵니다. 확인한 뒤 검토를 마칠 수 있게 마감일을 늦춰 주세요.</textarea></div></div></div></div>' +
  '<div class="modal__footer">' + btn('취소', 'btn--secondary btn--transparent', ' data-modal-close="cancel"') + btn('보내기', 'btn--primary btn--filled', ' data-modal-close="send"') + '</div></div>';
export const 보내기_전_확인 = {
  parameters: { docs: { source: { code: '<div class="modal" id="send-request" hidden>\n  ' + sendDialog('send-request').replace('role="dialog"', 'role="dialog" aria-modal="true"') + '\n</div>' } } },
  render: () => '<div class="sb-frame" style="min-height:470px"><div class="modal">' + sendDialog(next()) + '</div></div>',
};
