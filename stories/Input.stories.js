// Form/Input: 문서 화면은 Input.mdx. 여기 스토리는 MDX 카드 안에 들어가는 예시 표 · 전체 상태 · Playground
import { matrix } from './_matrix.js';
import { enablePseudo } from './_pseudo.js';
import { doDont } from './_dodont.js';

// cls = 문서용 정지 상태 클래스(ps-hover · ps-focus, _pseudo.js)
const field = ({ kind, state, value, placeholder, cls = '' }) => {
  const c = cls ? ' ' + cls : '';
  const a = ` aria-label="${placeholder || '입력'}"` +
    (state === 'error' ? ' aria-invalid="true"' : '') +
    (state === 'disabled' ? ' disabled' : '') +
    (state === 'readonly' ? ' readonly' : '');
  // 네이티브 select는 readonly가 안 됨 → 값만 보여 줄 때는 readonly input (DS-ADR-017)
  if (kind === 'select' && state === 'readonly') return `<input class="input${c}"${a} value="${value || '설계 변경'}">`;
  // 값이 없으면 빈 값 옵션 「선택」 = placeholder(보조 글자색, Figma Select placeholder Default)
  if (kind === 'select') return `<select class="select${c}"${a}>${value ? `<option>${value}</option>` : '<option value="">선택</option>'}<option>설계 변경</option></select>`;
  if (kind === 'textarea') return `<textarea class="textarea${c}"${a} rows="3" placeholder="${placeholder}">${value}</textarea>`;
  return `<input class="input${c}"${a} placeholder="${placeholder}" value="${value}">`;
};

const note = (t) => '<span class="sb-note">' + t + '</span>';
const code = (t) => '<code>' + t + '</code>';
const html = (lines) => ({ controls: { disable: true }, docs: { source: { language: 'html', code: lines.join('\n') } } });

export default {
  title: '공통/Form/Input',
  id: 'form-input',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Input.mdx
  render: (args) => `<div style="max-width:280px">${field(args)}</div>`,
  argTypes: {
    kind: { control: 'inline-radio', options: ['input', 'select', 'textarea'], description: '종류: `.input` · `.select` · `.textarea`' },
    state: { control: 'inline-radio', options: ['default', 'error', 'disabled', 'readonly'], description: '상태: 오류 = `aria-invalid="true"`. 셀렉트에서 readonly를 고르면 readonly 텍스트 필드로 그립니다(셀렉트에는 readonly가 없습니다)' },
    value: { control: 'text', description: '값' },
    placeholder: { control: 'text', description: 'placeholder: 입력 전 안내 글자' },
  },
  args: { kind: 'input', state: 'default', value: '', placeholder: '부품 번호 입력' },
  parameters: { docs: { source: { language: 'html', transform: (code, ctx) => wc(ctx, code) } } },   // 「코드」에도 Windchill 이름이 나오게
};

// ── 예시 ──
// Windchill OOTB: 확정 화면(공지사항 · 변경 공지 등록, 고급 검색, 홈의 표)에 있는 필드 이름으로 바꾼다
const isOotb = (ctx) => !!ctx && !!ctx.globals && ctx.globals.brand === 'ootb';
const WC_LABEL = [['라벨은 필드 위에 둡니다', '라벨을 placeholder로 대신하지 않습니다'], ['라벨(.search-label)을 필드 위에 두고', '라벨(.search-label)을 따로 두고'],
  ['문서 명을 입력해 주십시오', '제목을 입력해 주십시오'], ['문서 분류를 선택해 주십시오', '유형을 선택해 주십시오'], ['문서 명', '제목'],
  ['문서 번호 입력', '번호 입력'], ['예: DOC-2610-0013', '예: 0000000042'], ['문서 번호', '번호'], ['DOC-2610', '0000000042'], ['문서 찾기', '번호 찾기'],
  ['/제품 문서/설계 문서', '공지사항'], ['문서 분류', '유형'],
  ['부품 번호 입력', '테이블에서 검색'], ['부품 찾기', '검색'], ['>부품<', '>표 검색<'], ['부품 번호', '번호'],
  ['상세 화면 · 결재가 끝난 문서', '등록 창의 제품 · 유형'], ['변경 사유', '진행 사유'], ['작업현황', '상태'], ['>승인<', '>완료됨<'], ['>반려<', '>취소됨<']];
const wc = (ctx, out) => isOotb(ctx) ? WC_LABEL.reduce((t, [a, b]) => t.split(a).join(b), out) : out;
const isLlm = (ctx) => !!ctx && !!ctx.globals && ctx.globals.brand === 'assistant';   // 앱에 없는 종류 · 상태를 뺀다
const KIND = [
  field({ kind: 'input', state: 'default', value: '', placeholder: '부품 번호 입력' }),
  field({ kind: 'select', state: 'default', value: '', placeholder: '구분' }),
  field({ kind: 'textarea', state: 'default', value: '', placeholder: '변경 사유' }),
];
export const Kind = {
  parameters: html(KIND),
  render: (_, ctx) => isLlm(ctx) ? matrix(['한 줄 입력', '선택'], [
    ['미리보기', [field({ kind: 'input', state: 'default', value: '', placeholder: '서버 주소 입력' }), KIND[1]]],
    ['클래스', [code('.input'), code('.select')]],
    ['쓰임', [note('설정의 서버 주소 · 아이디'), note('정해진 목록에서 하나 선택')]],
  ], { full: true }) : matrix(['한 줄 입력', '선택', '여러 줄 입력'], [
    ['미리보기', KIND],
    ['클래스', [code('.input'), code('.select'), code('.textarea')]],
    ['쓰임', [note('글자 · 숫자를 직접 입력<br>부품 번호 · 이름 · 검색어'), note('정해진 목록에서 하나 선택<br>구분 · 상태'), note('여러 줄을 입력: 사유 · 비고<br>기본 높이 180, rows를 주면 rows 값의 줄 수만큼 높아집니다<br>높이는 세로로만 늘릴 수 있습니다')]],
  ], { full: true }),
};

const LOCKED = [
  field({ kind: 'input', state: 'disabled', value: 'BRK-20417', placeholder: '부품 번호' }),
  field({ kind: 'input', state: 'readonly', value: 'BRK-20417', placeholder: '부품 번호' }),
];
// 고르는 칸만 라벨색: 칸이 많은 검색 조건에서 라벨은 평소 보조 글자색, 지금 고르는 칸의 라벨만 라벨색(.form-grid--focus-label)
const LABEL_FOCUS = [
  '<div class="form-grid-2 form-grid--focus-label">',
  '  <div class="ff-field"><label class="search-label" for="in-lf-no">문서 번호</label><div class="td"><input class="input" id="in-lf-no" value="DOC-2610"></div></div>',
  '  <div class="ff-field"><label class="search-label" for="in-lf-name">문서 명</label><div class="td"><input class="input" id="in-lf-name" placeholder="문서 명 입력"></div></div>',
  '  <div class="ff-field"><label class="search-label" for="in-lf-state">작업현황</label><div class="td"><select class="select" id="in-lf-state"><option>전체</option><option selected>검토 중</option></select></div></div>',
  '</div>',
];
export const 라벨_고르는_칸 = {
  parameters: html(LABEL_FOCUS),
  render: () => '<div class="sb-field--wide">' + LABEL_FOCUS.join('') + '</div>',
};

// 지우기(×): 조회 조건 칸에 값이 있을 때만(DS-ADR-042). data-ds-clear 를 달면 js/clear.js 가 버튼을 붙임
const CLEAR = [
  '<div class="form-grid-2">',
  '  <div class="ff-field"><label class="search-label" for="in-clear-no">문서 번호</label><div class="td"><input class="input" id="in-clear-no" value="DOC-2610" data-ds-clear></div></div>',
  '  <div class="ff-field"><label class="search-label" for="in-clear-name">문서 명</label><div class="td"><input class="input" id="in-clear-name" placeholder="문서 명 입력" data-ds-clear></div></div>',
  '</div>',
];
export const 지우기 = {
  parameters: html(CLEAR),
  render: (_, ctx) => wc(ctx, '<div style="max-width:480px">' + CLEAR.join('') + '</div>'),
};
// Do · Don't 그림용: 읽기 전용 칸에는 스크립트가 붙이지 않아 Don't 는 버튼을 직접 그림
const CLEAR_X = '<button type="button" class="field-clear" aria-label="문서 분류 지우기"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><circle class="field-clear__dot" cx="8" cy="8" r="8"/><path class="field-clear__x" d="M5.4 5.4l5.2 5.2M10.6 5.4l-5.2 5.2"/></svg></button>';

// ── 칸 뒤 아이콘 버튼 · 묶음 제목 (DS-ADR-056) ──
const SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>';
const ACTION = [
  '<div class="form-grid-2">',
  '  <div class="ff-field"><label class="search-label" for="in-act-part">부품</label><div class="td"><span class="field-action-wrap"><input class="input" id="in-act-part" placeholder="부품 번호 입력"><button type="button" class="field-action" aria-label="부품 찾기">' + SEARCH + '</button></span></div></div>',
  '  <div class="ff-field"><label class="search-label" for="in-act-doc">문서 번호</label><div class="td"><span class="field-action-wrap"><input class="input" id="in-act-doc" value="DOC-2610" data-ds-clear><button type="button" class="field-action" aria-label="문서 찾기">' + SEARCH + '</button></span></div></div>',
  '</div>',
];
export const 칸_뒤_버튼 = {
  parameters: html(ACTION),
  render: (_, ctx) => wc(ctx, '<div style="max-width:480px">' + ACTION.join('') + '</div>'),
};

const GROUPS = [['최근 본 보기', ['내 작업', '이번 주 변경']], ['모든 보기', ['전체', '작업 중', '승인']]];
const GROUP_SRC = [
  '<select class="select" id="in-view">',
  ...GROUPS.map(([g, os]) => '  <optgroup label="' + g + '">' + os.map((o) => '<option>' + o + '</option>').join('') + '</optgroup>'),
  '</select>',
  '',
  '<!-- js/select.js 가 그린 목록: 묶음마다 role=group, 제목 줄은 누르지 않음 -->',
  '<div class="ui-select__group" role="group" aria-labelledby="…-grp-0"><div class="ui-select__group-label" id="…-grp-0" role="presentation">최근 본 보기</div><div class="ui-select__option" role="option">내 작업</div> …</div>',
];
let gi = 0;
const openGroups = () => '<div class="ui-select"><div class="ui-select__trigger is-open" role="combobox" tabindex="0" aria-haspopup="listbox" aria-expanded="true" aria-label="보기 열린 모습"><span class="ui-select__value">전체</span><span class="ui-select__chevron">' + CHEV + '</span></div>' +
  '<div class="ui-select__menu show" role="listbox" aria-label="보기 열린 모습">' +
  GROUPS.map(([g, os], k) => '<div class="ui-select__group" role="group" aria-labelledby="in-grp-' + k + '"><div class="ui-select__group-label" id="in-grp-' + k + '" role="presentation">' + g + '</div>' +
    os.map((o) => '<div class="ui-select__option' + (o === '전체' ? ' is-selected' : '') + '" role="option" aria-selected="' + (o === '전체') + '">' + o + '</div>').join('') + '</div>').join('') + '</div></div>';
export const 묶음_제목 = {
  parameters: html(GROUP_SRC),
  render: () => {
    const el = document.createElement('div');
    const id = 'in-grp-live-' + (gi++);
    el.innerHTML = matrix(['눌러 보기', '열린 모습'], [
      ['미리보기', ['<div style="width:220px;text-align:left"><select class="select" id="' + id + '" aria-label="보기">' + GROUPS.map(([g, os]) => '<optgroup label="' + g + '">' + os.map((o) => '<option' + (o === '전체' ? ' selected' : '') + '>' + o + '</option>').join('') + '</optgroup>').join('') + '</select></div>',
        '<div style="width:220px;min-height:250px;text-align:left">' + openGroups() + '</div>']],
    ], { full: true });
    setTimeout(() => { const sel = el.querySelector('#' + id); if (sel && window.buildCustomSelect) window.buildCustomSelect(sel); }, 0);
    return el;
  },
};

export const Locked = {
  parameters: html(LOCKED),
  render: (_, ctx) => wc(ctx, matrix(['비활성', '읽기 전용'], [
    ['미리보기', LOCKED],
    ['속성', [code('disabled'), code('readonly')]],
    ['쓰임', [
      note('지금 입력할 수 없는 필드: 조건이 맞으면 활성<br>Tab 순서에서 빠지고, 값은 제출되지 않습니다'),
      note('값을 표시만 하는 필드: 상세 화면 · 결재가 끝난 문서<br>Tab으로 이동해 값을 복사할 수 있고, 값은 제출됩니다'),
    ]],
  ], { full: true })),
};

// ── 셀렉트 목록: js/select.js 가 select 를 같은 목록(.ui-select)으로 바꿈. 왼쪽 = 눌러 보기, 오른쪽 = 열린 모습(정지 화면) ──
const SEL_OPTS = ['전체', '작업 중', '검토 중', '승인', '반려'];
const CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
const openList = (id, pick, act) => '<div class="ui-select"><div class="ui-select__trigger is-open" role="combobox" tabindex="0" aria-haspopup="listbox" aria-expanded="true" aria-controls="' + id + '-list" aria-labelledby="' + id + '-lb" aria-activedescendant="' + id + '-opt-' + act + '">' +
  '<span class="ui-select__value">' + SEL_OPTS[pick] + '</span><span class="ui-select__chevron">' + CHEV + '</span></div>' +
  '<div class="ui-select__menu show" role="listbox" id="' + id + '-list" aria-labelledby="' + id + '-lb">' +
  SEL_OPTS.map((o, i) => '<div class="ui-select__option' + (i === pick ? ' is-selected' : '') + (i === act ? ' is-active' : '') + '" role="option" id="' + id + '-opt-' + i + '" aria-selected="' + (i === pick) + '">' + o + '</div>').join('') + '</div></div>';
const SEL_SRC = [
  '<!-- 불러오기만 하면 화면의 보이는 단일 select 가 모두 같은 목록으로 바뀝니다. 바꾸지 않을 select 는 class="no-ui" -->',
  '<script src="js/select.js"></script>',
  '',
  '<label class="search-label" for="state">작업현황</label>',
  '<select class="select" id="state">' + SEL_OPTS.map((o) => '<option>' + o + '</option>').join('') + '</select>',
  '',
  '<!-- 바뀐 뒤(스크립트가 그림): 원래 select 는 숨어서 값 · 폼 제출 · change 를 그대로 맡음 -->',
  '<div class="ui-select">',
  '  <div class="ui-select__trigger" role="combobox" tabindex="0" aria-haspopup="listbox" aria-expanded="false" aria-controls="…-list" aria-labelledby="state-label">',
  '    <span class="ui-select__value">전체</span><span class="ui-select__chevron">…</span>',
  '  </div>',
  '  <div class="ui-select__menu" role="listbox" id="…-list">',
  '    <div class="ui-select__option is-selected" role="option" aria-selected="true">전체</div> …',
  '  </div>',
  '  <select class="select ui-select__native" id="state" aria-hidden="true" tabindex="-1">…</select>',
  '</div>',
];
export const 선택_목록 = {
  parameters: html(SEL_SRC),
  render: (_, ctx) => {
    const el = document.createElement('div');
    el.innerHTML = wc(ctx, matrix(['눌러 보기', '열린 모습'], [
      ['미리보기', ['<div class="form-grid-2" style="grid-template-columns:1fr;width:220px;text-align:left"><div class="ff-field"><label class="search-label" for="in-sel-live">작업현황</label><div class="td">' +
        '<select class="select" id="in-sel-live">' + SEL_OPTS.map((o) => '<option>' + o + '</option>').join('') + '</select></div></div></div>',
        '<div class="form-grid-2" style="grid-template-columns:1fr;width:220px;min-height:208px;text-align:left"><div class="ff-field"><span class="search-label" id="in-sel-open-lb">작업현황</span><div class="td">' + openList('in-sel-open', 2, 3) + '</div></div></div>']],
      ['쓰임', [note('누르거나 ↓ · Enter로 열고, ↑↓로 옮겨 Enter로 고릅니다<br>Esc를 누르면 고르지 않고 닫힙니다<br>글자를 입력하면 그 글자로 시작하는 항목으로 갑니다'), note('고른 항목은 옅은 브랜드 바탕이고 오른쪽에 ✓가 붙습니다')]],
    ], { full: true }));
    setTimeout(() => { const sel = el.querySelector('#in-sel-live'); if (sel && window.buildCustomSelect) window.buildCustomSelect(sel); }, 0);
    return el;
  },
};

// ── Do · Don't (① ~ ④) ──
const ff = (label, ctl, id, req = false) => '<div class="form-grid-2" style="grid-template-columns:1fr;width:220px;text-align:left"><div class="ff-field"><label class="search-label" for="' + id + '">' + label + (req ? '<span class="required" aria-hidden="true"></span>' : '') + '</label><div class="td">' + ctl + '</div></div></div>';
const one = (ctl) => '<div style="width:220px">' + ctl + '</div>';
const pair = (a, b) => '<div style="display:grid;gap:12px">' + a + b + '</div>';
// 라벨 글자에 별표 · (필수)를 직접 쓴 잘못된 예: .required 없이
const rawLabel = (label, ctl, id) => '<div class="form-grid-2" style="grid-template-columns:1fr;width:220px;text-align:left"><div class="ff-field"><label class="search-label" for="' + id + '">' + label + '</label><div class="td">' + ctl + '</div></div></div>';
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: (_, ctx) => wc(ctx, doDont([
    { title: '라벨은 필드 위에 둡니다',
      do: [ff('문서 번호', '<input class="input" id="dd-no" placeholder="예: DOC-2610-0013">', 'dd-no'),
        '라벨(.search-label)을 필드 위에 두고 for · id로 연결합니다. placeholder는 입력 예시에만 씁니다.'],
      dont: [one('<input class="input" aria-label="문서 번호" placeholder="문서 번호">'),
        'placeholder를 라벨 대신 쓰면 입력을 시작하는 순간 사라져, 무엇을 입력하는 필드인지 알 수 없습니다.'] },
    { title: '필수 표시는 .required 한 가지로 통일합니다',
      do: [pair(ff('문서 명', '<input class="input" id="dd-rq1" aria-required="true">', 'dd-rq1', true), ff('문서 분류', '<input class="input" id="dd-rq2" aria-required="true">', 'dd-rq2', true)),
        '필수 필드는 모두 라벨 뒤 .required로 표시하고, 필드에는 aria-required를 붙입니다.'],
      dont: [pair(rawLabel('문서 명 *', '<input class="input" id="dd-rq3">', 'dd-rq3'), rawLabel('문서 분류 (필수)', '<input class="input" id="dd-rq4">', 'dd-rq4')),
        '별표와 「(필수)」를 섞어 사용하면 같은 뜻이 서로 다른 표시로 보입니다.'] },
    { title: '여러 줄 입력은 텍스트 영역으로 받습니다',
      do: [ff('변경 사유', '<textarea class="textarea" id="dd-why" rows="3">고객 요청으로 브래킷 홀 위치를 2mm 옮기고, 도면 주석을 함께 고칩니다.</textarea>', 'dd-why'),
        '길이가 정해지지 않은 입력(사유 · 설명)은 텍스트 영역(.textarea)으로 받습니다.'],
      dont: [ff('변경 사유', '<input class="input" id="dd-why2" value="고객 요청으로 브래킷 홀 위치를 2mm 옮기고, 도면 주석을 함께 고칩니다.">', 'dd-why2'),
        '한 줄 필드에 긴 글을 넣으면 앞뒤가 가려져, 입력한 내용을 한눈에 확인할 수 없습니다.'] },
    { title: '오류는 빨간 테두리와 오류 문구로 함께 표시합니다',
      do: [ff('문서 명', '<input class="input" id="dd-nm" aria-invalid="true" aria-describedby="dd-nm-err"><span class="field-error-msg" id="dd-nm-err">문서 명을 입력해 주십시오</span>', 'dd-nm'),
        '필드에 aria-invalid를 붙여 빨간 테두리로 표시하고, 아래에 오류 문구(.field-error-msg)를 aria-describedby로 연결해 함께 둡니다.'],
      dont: [pair(ff('문서 명', '<input class="input" id="dd-nm2" aria-invalid="true">', 'dd-nm2'),
          ff('문서 분류', '<input class="input" id="dd-nm3" aria-describedby="dd-nm3-err"><span class="field-error-msg" id="dd-nm3-err">문서 분류를 선택해 주십시오</span>', 'dd-nm3')),
        '테두리만 있으면 무엇을 고칠지 알 수 없고, 문구만 있으면 어느 필드의 오류인지 찾기 어렵습니다.'] },
    { title: '읽기 전용 필드에는 ×를 붙이지 않습니다',
      do: [ff('문서 분류', '<input class="input" id="dd-ro1" value="/제품 문서/설계 문서" readonly>', 'dd-ro1'),
        '읽기 전용 필드와 등록 폼의 필드는 값만 보입니다. ×는 조회 조건 필드에 붙입니다.'],
      dont: [ff('문서 분류', '<span class="field-clear-wrap"><input class="input" id="dd-ro2" value="/제품 문서/설계 문서" readonly>' + CLEAR_X + '</span>', 'dd-ro2'),
        '지울 수 없는 값에 ×가 있으면 지울 수 있는 것처럼 읽힙니다.'] },
  ])),
};

export const 전체_상태 = {
  parameters: html([
    '<!-- Hovered · Focused 는 마우스 · 키보드에 따라 CSS가 표시한다 (클래스 불필요) -->',
    '<!-- select는 readonly가 안 된다: 값만 보여 줄 때는 readonly input -->',
    field({ kind: 'input', state: 'error', value: 'BRK-20417', placeholder: '부품 번호 입력' }) + '   <!-- 오류 -->',
    field({ kind: 'input', state: 'disabled', value: 'BRK-20417', placeholder: '부품 번호 입력' }),
    field({ kind: 'input', state: 'readonly', value: 'BRK-20417', placeholder: '부품 번호 입력' }),
    field({ kind: 'input', state: 'default', value: '', placeholder: '아이디', cls: 'input--lg' }) + '   <!-- 큰 필드 -->',
    field({ kind: 'select', state: 'default', value: '' }) + '   <!-- 빈 값 옵션 = placeholder -->',
  ]),
  render: (_, ctx) => {
    enablePseudo();
    const st = [['Default', 'default', ''], ['Filled', 'default', 'v'], ['Hovered', 'default', 'v', 'ps-hover'], ['Focused', 'default', 'v', 'ps-focus'],
      ['Error', 'error', 'v'], ['Disabled', 'disabled', 'v'], ['Readonly', 'readonly', 'v']].filter((s) => !isLlm(ctx) || !['Error', 'Readonly'].includes(s[0]));
    // 셀렉트는 js/select.js 가 .ui-select 로 바꾸므로, Hovered · Focused 는 바뀐 트리거에 상태 클래스를 붙여 그림
    const trig = (cls) => '<div class="ui-select"><div class="ui-select__trigger ' + cls + '" role="combobox" tabindex="-1" aria-haspopup="listbox" aria-expanded="false" aria-label="상태 예시"><span class="ui-select__value">' + val.select + '</span><span class="ui-select__chevron">' + CHEV + '</span></div></div>';
    const val = { input: 'BRK-20417', lg: 'kim.minsu', select: '설계 변경', textarea: '홀 위치 2mm 이동' };
    const ph = { input: '부품 번호 입력', lg: '아이디', select: '', textarea: '변경 사유' };
    // 열 = 종류. 큰 필드(.input--lg) = Figma Text Field Size=Large
    const kinds = isLlm(ctx) ? ['input', 'select'] : isOotb(ctx) ? ['input', 'select', 'textarea'] : ['input', 'lg', 'select', 'textarea'];   // Windchill 화면에는 큰 필드가 없다
    const head = { input: '.input', lg: '.input.input--lg', select: '.select', textarea: '.textarea' };
    const na = '<span class="sb-h">없음</span>';
    const rows = st.map(([name, state, v, cls]) =>
      [name, kinds.map((k) => (k === 'select' && state === 'readonly' ? na
        : k === 'select' && cls ? trig(cls)
        : k === 'lg' ? field({ kind: 'input', state, value: v ? val.lg : '', placeholder: ph.lg, cls: 'input--lg' + (cls ? ' ' + cls : '') })
        : field({ kind: k, state, value: v ? val[k] : '', placeholder: ph[k] || name, cls })))]);
    return matrix(kinds.map((k) => head[k]), rows, { full: true }) + (isLlm(ctx) ? '' :
      '<p class="sb-note" style="margin:8px 0 0">셀렉트에는 Readonly가 없습니다(네이티브 select에는 readonly가 적용되지 않습니다). 값만 표시할 때는 readonly 텍스트 필드를 씁니다.</p>');
  },
};

// 셀렉트 옵션 행 상태: Figma Option Type=Text(Selected × State)와 짝. 열린 목록 안 한 행만 정지 화면으로
const optCell = (text, { cls = '', sel = false, dis = false } = {}) =>
  '<div class="ui-select__menu show" role="listbox" aria-label="옵션 상태 예시" style="position:static;box-shadow:none;width:200px;min-width:0;margin:0 auto;text-align:left">' +
  '<div class="ui-select__option' + (sel ? ' is-selected' : '') + (cls ? ' ' + cls : '') + '" role="option" aria-selected="' + sel + '"' + (dis ? ' aria-disabled="true"' : '') + '>' + text + '</div></div>';
export const 옵션_상태 = {
  parameters: html([
    '<!-- 상태는 select.js 가 붙인다: 고른 항목 .is-selected + aria-selected="true" · 지금 가리키는 항목(마우스 · 키보드) .is-active · 막힌 항목 aria-disabled="true" -->',
    '<div class="ui-select__option is-selected" role="option" aria-selected="true">검토 중</div>',
    '<div class="ui-select__option" role="option" aria-selected="false" aria-disabled="true">폐기</div>',
  ]),
  render: () => {
    enablePseudo();
    return matrix(['고르지 않은 항목', '고른 항목 (.is-selected)'], [
      ['Default', [optCell('작업 중'), optCell('검토 중', { sel: true })]],
      ['Hovered', [optCell('작업 중', { cls: 'ps-hover' }), optCell('검토 중', { sel: true, cls: 'ps-hover' })]],
      ['Pressed', [optCell('작업 중', { cls: 'ps-active' }), optCell('검토 중', { sel: true, cls: 'ps-active' })]],
      ['가리키는 항목 (.is-active)', [optCell('작업 중', { cls: 'is-active' }), optCell('검토 중', { sel: true, cls: 'is-active' })]],
      ['Disabled', [optCell('폐기', { dis: true }), optCell('폐기', { sel: true, dis: true })]],
    ], { full: true });
  },
};

// ── Playground ──
export const Playground = {};

// ── 기본: 필드 둘(문서 번호 · 문서 분류) ──
const optPair = (id, lab, ctl) => '  <div class="ff-field"><label class="search-label" for="' + id + '">' + lab + '</label><div class="td">' + ctl + '</div></div>';
const KINDS2 = '<option>설계 문서</option><option>시험 문서</option><option>회의록</option>';
const OPT_A = ['<div class="form-grid-2">',
  optPair('in-a-no', '문서 번호', '<input class="input" id="in-a-no" placeholder="문서 번호 입력" value="DOC-2610">'),
  optPair('in-a-kind', '문서 분류', '<select class="select" id="in-a-kind">' + KINDS2 + '</select>'), '</div>'];
export const 시안_윤곽_칸 = { parameters: html(OPT_A), render: () => '<div class="sb-field--wide">' + OPT_A.join('') + '</div>' };
// Windchill 등록 창: 라벨이 필드 왼쪽(.ff-field--inline). 읽기 전용인 유형, 필수인 제목
const wcField = (id, lab, ctl, req) => '<div class="ff-field ff-field--inline"><label class="search-label" for="' + id + '">' + lab + (req ? '<span class="required" aria-hidden="true"></span>' : '') + '</label><div class="td">' + ctl + '</div></div>';
const WC_BASIC = [wcField('in-wc-type', '유형', '<input class="input" id="in-wc-type" readonly value="공지사항">', true), wcField('in-wc-title', '제목', '<input class="input" id="in-wc-title" aria-required="true">', true)];
export const Windchill_기본 = { parameters: html(WC_BASIC), render: () => '<div style="max-width:560px">' + WC_BASIC.join('') + '</div>' };
// 걸린 조건(DS-ADR-085): 표를 거르는 셀렉트에 data-ds-filter. 첫 값(전체)이 아니면 select.js가 상자에 .is-applied
const FILTER_OPTS = ['전체', '미결', '진행 중', '완료'];
const filterSel = (pick) => '<select class="select" data-ds-filter aria-label="보기">' + FILTER_OPTS.map((o) => '<option' + (o === pick ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>';
export const 걸린_조건 = {
  parameters: html([filterSel('미결')]),
  render: () => matrix(['전체', '값을 고름'], [['미리보기', [filterSel('전체'), filterSel('미결')]]], { full: true }),
};
// 잠긴 칸 위계: 1 = 기존 시스템(비활성 바탕이 읽기 전용보다 짙음) · 2 = 폼을 .form-disabled--subtle로 묶어 비활성을 읽기 전용보다 옅게(추천, DS-ADR-082)
// 열 = 상태(빈 칸 · 값을 넣은 칸 · 입력 중 · 읽기 전용 · 비활성 칸 · 비활성 셀렉트). 편집할 수 있는 세 상태를 함께 두어 잠긴 칸과 견준다
// 비활성 칸은 안내 글자 없이 값만 둔다(안내 글자는 입력할 수 있는 칸으로 읽힘). 입력 중 = 정지 포커스(ps-focus, _pseudo.js)
const LOCK_CELLS = [
  field({ kind: 'input', state: '', value: '', placeholder: '문서 명 입력' }),
  field({ kind: 'input', state: '', value: '캘리퍼 조립도', placeholder: '문서 명' }),
  field({ kind: 'input', state: '', value: '캘리퍼 조립', placeholder: '문서 명', cls: 'ps-focus' }),
  field({ kind: 'input', state: 'readonly', value: 'DOC-2610', placeholder: '문서 번호' }),
  field({ kind: 'input', state: 'disabled', value: '최초 등록', placeholder: '개정 사유' }),
  field({ kind: 'select', state: 'disabled', value: '순차 결재', placeholder: '결재 방식' }),
];
const LOCK_CODE = LOCK_CELLS.map((c) => c.replace(' ps-focus', ''));
const lockTable = (bg, dark) => matrix(['빈 필드', '값을 넣은 필드', '입력 중', '읽기 전용', '비활성 필드', '비활성 셀렉트'], [
  ['미리보기', LOCK_CELLS],
  ['바탕', [code('--color-bg-input'), code('--color-bg-input'), code('--color-bg-input'), code('--color-bg-readonly'), code(bg) + (dark ? '<br>' + note('다크 ' + code(dark)) : ''), code(bg) + (dark ? '<br>' + note('다크 ' + code(dark)) : '')]],
], { full: true });
const LOCK_2 = ['<form class="form-disabled--subtle">', ...LOCK_CODE.map((c) => '  ' + c), '</form>'];
export const 잠긴_위계_짙게 = { parameters: html(LOCK_CODE), render: () => { enablePseudo(); return lockTable('--color-bg-disabled'); } };
export const 잠긴_위계_옅게 = { parameters: html(LOCK_2), render: () => { enablePseudo(); return '<div class="form-disabled--subtle">' + lockTable('--color-bg-muted', '--color-bg-base') + '</div>'; } };

// ── 뷰 박스: 긴 읽기 전용 본문 + 오른쪽 위 크게 보기 아이콘 버튼 (DS-ADR-072) ──
const EXPAND_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
const VIEWBOX = [
  '<div class="form-grid-2">',
  '  <div class="ff-field col-2"><label class="search-label" for="in-view">변경 사유</label>',
  '    <div class="td"><div class="view-box">',
  '      <textarea class="textarea" id="in-view" readonly>제동 브래킷 두께를 3.0에서 3.5로 올립니다.\n시험 3회에서 피로 수명이 기준 아래로 나왔고, 협력사 공정 능력 검토 결과 같은 금형으로 대응할 수 있습니다.\n도면 DWG-20417 Rev.B에 반영하고 이전 개정은 배포 대상에서 뺍니다.</textarea>',
  '      <button type="button" class="btn btn--secondary btn--transparent btn--icon view-box__expand" aria-label="변경 사유 크게 보기">' + EXPAND_ICON + '</button>',
  '    </div></div></div>',
  '</div>',
];
export const 내용_보기_상자 = {
  parameters: html(VIEWBOX),
  render: (_, ctx) => wc(ctx, '<div style="max-width:560px">' + VIEWBOX.join('') + '</div>'),
};

// 여러 줄 입력(.textarea): 라벨은 위, rows 로 처음 높이를 정함
const MULTI = '<div class="form-grid-2"><div class="ff-field col-2"><label class="search-label" for="multi-reason">변경 사유</label><div class="td"><textarea class="textarea" id="multi-reason" rows="4" placeholder="변경 사유 입력">하우징 홀 위치가 커넥터와 맞지 않아 2mm 옮깁니다.\n도면 주석도 함께 수정합니다.</textarea></div></div></div>';
export const 여러_줄_입력 = { parameters: html([MULTI]), render: () => '<div style="max-width:480px">' + MULTI + '</div>' };
