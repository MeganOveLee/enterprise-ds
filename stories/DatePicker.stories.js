// Form/Date Picker: 문서 화면은 DatePicker.mdx. 여기 스토리는 MDX 카드 안에 들어가는 예시 · 전체 상태 · Playground
import { matrix } from './_matrix.js';
import { enablePseudo } from './_pseudo.js';
import { doDont } from './_dodont.js';
import { phone, body, iconBtn } from './_mobile.js';

const ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
const dp = (label, value = '', extra = '', cls = '') =>
  `<div class="ui-datepicker${cls}"><button type="button" class="ui-datepicker__icon">${ICON}</button>` +
  `<input class="ui-datepicker__input" aria-label="${label}" placeholder="YYYY-MM-DD" value="${value}"${extra}></div>`;
// 기간: x1 · c1 = 시작일 칸 속성 · 상자 클래스, x2 = 종료일 칸 속성
const range = (a, b, { x1 = '', c1 = '', x2 = '' } = {}) =>
  '<div class="ui-datepicker-range">' + dp('시작일', a, x1, c1) + '<span class="ui-datepicker-range__sep">~</span>' + dp('종료일', b, x2) + '</div>';
const html2 = (lines) => ({ controls: { disable: true }, docs: { source: { language: 'html', code: lines.join('\n') } } });
const ST = { default: '', error: ' aria-invalid="true"', disabled: ' disabled', readonly: ' readonly' };

export default {
  title: '공통/Form/Date Picker',
  id: 'form-date-picker',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 DatePicker.mdx
  parameters: { docs: { source: { language: 'html' } } },
  decorators: [(story, ctx) => {   // 예시는 한국어 달력으로 연다. 영어 달력 카드만 그대로
    const out = story();
    if (ctx.name.replace(/\s|_/g, '') === '영어달력') return out;
    if (typeof out === 'string') return '<div lang="ko">' + out + '</div>';
    out.lang = 'ko';
    return out;
  }],
};

// ── 예시 ──
export const 하나 = {
  render: () => `<div style="max-width:200px">${dp('납기일', '2026-10-06')}</div>`,
};

export const 기간 = {
  parameters: { docs: { description: { story: '`.ui-datepicker-range` 안의 두 칸은 서로 min/max가 걸립니다. 종료일에는 시작일보다 앞 날짜를 선택할 수 없습니다.' } } },
  render: () => `<div style="max-width:420px"><div class="ui-datepicker-range">${dp('시작일', '2026-10-06')}<span class="ui-datepicker-range__sep">~</span>${dp('종료일', '2026-10-20')}</div></div>`,
};

// 지우기(×): 조회 조건의 기간에 값이 있을 때 틀 안 맨 끝에(DS-ADR-042). data-ds-clear 또는 검색 조건 영역(.mainTable) 안이면 js/clear.js 가 붙임
export const 지우기 = {
  parameters: { docs: { source: { code: range('2026-09-01', '2026-09-30', { x1: ' data-ds-clear', x2: ' data-ds-clear' }) } } },
  render: () => '<div style="max-width:360px">' + range('2026-09-01', '2026-09-30', { x1: ' data-ds-clear', x2: ' data-ds-clear' }) + '</div>',
};
export const 고를_수_있는_범위 = {
  parameters: { docs: { description: { story: '`min` · `max` 밖의 날짜는 비활성(취소선)으로 보입니다.' } } },
  // min · max 값은 모양을 보이려는 예시(업무 규칙 아님). 범위는 화면이 정함
  render: () => `<div style="max-width:200px">${dp('희망일', '2026-10-15', ' min="2026-10-10" max="2026-10-25"')}</div>`,
};

// ── 펼친 달력: 실제 달력(js/datepicker.js)을 한 번 열어 그 모습을 옆에 고정해 둠(눌러지지 않는 그림). acts = 연 뒤 누를 머리 버튼(data-act) ──
const freeze = (el, stops, dress = (c) => { c.style.cssText = 'position:static;display:block'; }, tries = 0) => {
  const inp = el.querySelector('.ui-datepicker__input');
  if (!inp || !inp._datepicker || !inp.isConnected) {   // 달력이 칸에 연결될 때까지 기다림
    if (tries < 50) setTimeout(() => freeze(el, stops, dress, tries + 1), 100);
    return el;
  }
  const dp = inp._datepicker, slots = el.querySelectorAll('.dp-static');   // 한 문서에 예시가 여럿이라 이 칸의 달력만 다룸
  dp.open(false);
  stops.forEach((act, i) => {
    if (act) dp.popup.querySelector('[data-act="' + act + '"]').click();
    const c = dp.popup.cloneNode(true); c.removeAttribute('id'); c.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
    dress(c); slots[i].appendChild(c);
  });
  dp.close();
  return el;
};
const frozen = (field, stops, lang) => {
  const el = document.createElement('div');
  if (lang) el.lang = lang;
  el.style.cssText = 'display:flex;gap:32px;align-items:flex-start;flex-wrap:wrap';
  el.innerHTML = field + stops.map(() => '<div class="dp-static" inert aria-hidden="true" style="min-height:300px"></div>').join('');
  return freeze(el, stops);
};
const DAY_SRC = [
  '<!-- 달력은 js/datepicker.js 가 그린다. 날짜 칸의 상태 클래스 -->',
  '<button class="datepicker__day is-today" aria-current="date">     <!-- 오늘 -->',
  '<button class="datepicker__day is-selected" aria-selected="true"> <!-- 고른 날 -->',
  '<button class="datepicker__day is-in-range">                      <!-- 기간 사이 -->',
  '<button class="datepicker__day is-range-end">                     <!-- 기간의 다른 쪽 끝 -->',
  '<button class="datepicker__day is-disabled" aria-disabled="true"> <!-- 선택 가능 범위 밖 -->',
  '<button class="datepicker__day is-outside">                       <!-- 앞 · 뒤 달 -->',
].join('\n');
export const 펼친_달력 = {
  parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: DAY_SRC } } },
  render: () => frozen('<div style="width:420px">' + range('2026-10-06', '2026-10-20') + '</div>', [''], 'ko'),
};

// ── 월 · 연 판: 머리의 연도 · 월을 눌러 멀리 있는 날짜로 ──
export const 월_연_판 = {
  parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: [
    '<!-- 월 · 연 판 = 세 칸 × 네 줄. js/datepicker.js 가 그린다 -->',
    '<div class="datepicker__cells" role="grid">',
    '  <button class="datepicker__cell is-selected" aria-selected="true">12월</button> <!-- 고른 달 · 해 -->',
    '  <button class="datepicker__cell is-today" aria-current="date">10월</button>      <!-- 이번 달 · 올해 -->',
    '  <button class="datepicker__cell is-outside">2019년</button>                     <!-- 연 판의 앞뒤 10년 -->',
    '</div>',
  ].join('\n') } } },
  render: () => frozen('<div style="width:240px">' + dp('변경 완료 요청일', '2026-12-18') + '</div>', ['', 'month-view', 'year-view'], 'ko'),
};

// ── 영어 달력: lang 이 없거나 ko 가 아닐 때 ──
export const 영어_달력 = {
  parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: [
    '<div lang="ko">   <!-- 한국어: 입력칸이나 감싸는 요소 어디든 -->',
    '  <div class="ui-datepicker">…</div>',
    '</div>',
    '<div class="ui-datepicker">…</div>   <!-- 영어 -->',
  ].join('\n') } } },
  render: () => frozen('<div style="width:240px">' + dp('납기일', '2026-10-06') + '</div>', ['']),
};

// ── Do · Don't (① ②): 미리보기만 ──
const wide = (h) => '<div style="width:100%;max-width:360px">' + h + '</div>';
const noHint = (h) => h.replace(' placeholder="YYYY-MM-DD"', '');
// 기간 두 필드의 폭이 다른 잘못된 예: 시작일 필드만 좁게
const unequal = '<div class="ui-datepicker-range">' + dp('시작일', '2026-10-06', '', '" style="flex:0 0 120px') + '<span class="ui-datepicker-range__sep">~</span>' + dp('종료일', '2026-10-20') + '</div>';
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    { title: '입력 형식은 placeholder로 안내합니다',
      do: ['<div style="width:200px">' + dp('납기일') + '</div>', '빈 날짜 필드에는 placeholder로 입력 형식(YYYY-MM-DD)을 안내합니다.'],
      dont: ['<div style="width:200px">' + noHint(dp('납기일')) + '</div>', '빈 칸으로 두면 어떤 형식으로 입력해야 하는지 알 수 없습니다.'] },
    { title: '기간은 같은 폭의 두 필드를 「~」로 잇습니다',
      do: [wide(range('2026-10-06', '2026-10-20')), '시작일 · 종료일은 .ui-datepicker-range로 묶어 같은 폭으로 두고, 사이에 「~」를 둡니다.'],
      dont: [wide(unequal), '두 필드의 폭이 다르면 시작일과 종료일이 한 쌍으로 보이지 않습니다.'] },
  ]),
};

// ── 전체 상태 ── (Hovered · Focused = 문서용 정지 화면, _pseudo.js. 오류 · 비활성 · 읽기 전용 = 입력칸과 같은 규칙)
export const 전체_상태 = {
  parameters: {
    controls: { disable: true },
    docs: { source: { language: 'html', code: [
      '<!-- Hovered · Focused 는 마우스 · 키보드에 따라 CSS가 표시한다 (클래스 불필요) -->',
      '<!-- 오류 · 비활성 · 읽기 전용은 날짜 필드(input)에 속성을 붙이면 감싸는 상자가 모양을 바꾼다 -->',
      dp('납기일', '2026-10-06', ST.error),
      dp('납기일', '2026-10-06', ST.disabled),
      dp('납기일', '2026-10-06', ST.readonly),
    ].join('\n') } },
  },
  render: () => {
    enablePseudo();
    const v1 = '2026-10-06', v2 = '2026-10-20';
    return matrix(['단일 날짜', '기간'], [
      ['Default', [dp('납기일'), range('', '')]],
      ['Filled', [dp('납기일', v1), range(v1, v2)]],
      ['Hovered', [dp('납기일', v1, '', ' ps-hover'), range(v1, v2, { c1: ' ps-hover' })]],
      ['Focused', [dp('납기일', v1, '', ' ps-focus-within'), range(v1, v2, { c1: ' ps-focus-within' })]],
      ['Error', [dp('납기일', v1, ST.error), range(v1, v2, { x2: ST.error })]],
      ['Disabled', [dp('납기일', v1, ST.disabled), range(v1, v2, { x1: ST.disabled, x2: ST.disabled })]],
      ['Readonly', [dp('납기일', v1, ST.readonly), range(v1, v2, { x1: ST.readonly, x2: ST.readonly })]],
    ], { full: true });
  },
};

// ── Playground ──
export const Playground = {
  argTypes: {
    label: { control: 'text', description: '칸 이름: `aria-label`' },
    value: { control: 'text', description: '값: YYYY-MM-DD' },
    min: { control: 'text', description: '고를 수 있는 첫날: `min`' },
    max: { control: 'text', description: '고를 수 있는 마지막 날: `max`' },
    state: { control: 'inline-radio', options: ['default', 'error', 'disabled', 'readonly'], description: '상태: 날짜 칸(input)에 `aria-invalid="true"` · `disabled` · `readonly`' },
  },
  args: { label: '납기일', value: '2026-10-15', min: '2026-10-10', max: '2026-10-25', state: 'default' },
  render: (a) => '<div style="max-width:200px">' +
    dp(a.label, a.value, (a.min ? ' min="' + a.min + '"' : '') + (a.max ? ' max="' + a.max + '"' : '') + (ST[a.state] || '')) + '</div>',
};

// ── 시안: A 칸 + 펼침 달력(추천) · B 아래 시트 달력 · C 연 · 월 · 일 세 칸 ──
const OPT_A = [dp('희망 납기일', '2026-11-20')];
export const 시안_펼침_달력 = { parameters: html2(OPT_A), render: () => '<div class="sb-field">' + OPT_A.join('') + '</div>' };
// B: 칸을 누르면 화면 아래에서 달력 시트가 올라옴. 견본은 같은 달력(js/datepicker.js)을 시트 안에 옮겨 그린 정지 그림
const SHEET_SRC = ['<div class="modal modal--sheet" id="date-sheet" hidden>',
  '  <div class="modal__dialog sheet" role="dialog" aria-modal="true" aria-labelledby="date-sheet-title">',
  '    <div class="modal__header"><h2 class="modal__title" id="date-sheet-title">언제 가시나요?</h2><!-- 닫기 버튼 data-modal-close="cancel" --></div>',
  '    <div class="modal__body"><!-- js/datepicker.js 달력 --></div>',
  '    <div class="modal__footer"><button type="button" class="btn btn--primary btn--filled btn--lg" data-modal-close="save">이 날로 정하기</button></div>',
  '  </div>', '</div>'];
export const 시안_아래_시트_달력 = {
  parameters: html2(SHEET_SRC),
  render: () => {
    const el = document.createElement('div');
    el.innerHTML = phone(body('<p class="sb-label">가는 날</p>' + dp('가는 날', '2026-11-12')) +
      '<div class="modal modal--sheet"><div class="modal__dialog sheet" role="dialog" aria-labelledby="date-sheet-b-title">' +
      '<div class="modal__header"><h2 class="modal__title" id="date-sheet-b-title">언제 가시나요?</h2>' + iconBtn('close', '닫기') + '</div>' +
      '<div class="modal__body"><div class="dp-static" inert aria-hidden="true"></div></div>' +
      '<div class="modal__footer"><button type="button" class="btn btn--primary btn--filled btn--lg">이 날로 정하기</button></div></div></div>', 'sb-phone--tall');
    freeze(el, [''], (c) => { c.removeAttribute('style'); c.classList.add('datepicker--static'); });
    return el;
  },
};
// C: 연 · 월 · 일 세 칸(GOV.UK Date input). 생년월일처럼 아는 날짜, 달력 없이 숫자 자판
const part = (key, lab, value, auto, max) => '  <div class="date-input__item' + (key === 'y' ? ' date-input__item--year' : '') + '"><label for="dob-' + key + '">' + lab + '</label>' +
  '<input class="input" id="dob-' + key + '" inputmode="numeric" autocomplete="' + auto + '" maxlength="' + max + '" value="' + value + '"></div>';
const OPT_C = ['<fieldset class="date-input" aria-describedby="dob-hint">', '  <legend class="search-label">생년월일</legend>', '  <p class="date-input__hint" id="dob-hint">예: 1958 3 27</p>',
  part('y', '년', '1958', 'bday-year', 4), part('m', '월', '3', 'bday-month', 2), part('d', '일', '27', 'bday-day', 2), '</fieldset>'];
export const 시안_세_칸 = { parameters: html2(OPT_C), render: () => OPT_C.join('') };
