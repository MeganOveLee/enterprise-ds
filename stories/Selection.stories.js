// Form/Selection Controls: 문서 화면은 Selection.mdx. 여기 스토리는 MDX 카드 안에 들어가는 예시 · 전체 상태 · Playground
import { matrix } from './_matrix.js';
import { enablePseudo } from './_pseudo.js';
import { doDont } from './_dodont.js';

const ck = (t, o = '') => `<label class="checkbox"><input type="checkbox"${o}>${t}</label>`;
const rd = (n, t, o = '') => `<label class="radio"><input type="radio" name="${n}"${o}><span class="radio__mark"></span>${t}</label>`;
const sw = (t, o = '') => `<label class="switch"><input type="checkbox" role="switch"${o}>${t}</label>`;
const opt = ({ checked, disabled }) => (checked ? ' checked' : '') + (disabled ? ' disabled' : '');
const html = (lines) => ({ controls: { disable: true }, docs: { source: { language: 'html', code: lines.join('\n') } } });

export default {
  title: '공통/Form/Selection Controls',
  id: 'form-selection-controls',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Selection.mdx
  argTypes: {
    label: { control: 'text', description: '글자' },
    checked: { control: 'boolean', description: '선택됨: `checked`' },
    disabled: { control: 'boolean', description: '비활성: `disabled`' },
  },
  args: { label: '결재 포함', checked: false, disabled: false },
  parameters: { docs: { source: { language: 'html', transform: (code, ctx) => wc(ctx, code) } } },   // 「코드」에도 Windchill 이름이 나오게
};

// Windchill OOTB: 확정 화면에 있는 이름을 쓴다(고급 검색의 컨텍스트, 변경 공지 등록의 정보 전파, 공지사항 등록의 중요, 홈의 새 홈)
const isOotb = (ctx) => !!ctx && !!ctx.globals && ctx.globals.brand === 'ootb';
const WC_LABEL = [['처리 구분', '중요'], ['메일 알림 받지 않기', '그룹으로 표시 안 함'], ['메일 알림 받기', '그룹으로 표시'], ['결재 포함', '정보 전파'], ['자동 저장', '새 홈'], ['정규', '예'], ['>저장<', '>마침<']];
const wc = (ctx, out) => isOotb(ctx) ? WC_LABEL.reduce((t, [a, b]) => t.split(a).join(b), out) : out;

// ── 예시 ──
export const Checkbox = {
  render: (a, ctx) => isOotb(ctx) ? '<div class="checkbox-group" role="group" aria-label="컨텍스트">' + ck('모든 컨텍스트', ' checked') + ck('내 즐겨찾기 컨텍스트') + '</div>' : '<div class="checkbox-group" role="group" aria-label="포함 항목">' + ck(a.label, opt(a)) + ck('첨부 파일 포함', ' checked') + ck('이력 포함') + '</div>',
};

const TREE = (all) => '<div style="display:grid;gap:8px">' + ck('전체 선택', all) +
  '<div class="checkbox-group" role="group" aria-label="문서 종류" style="display:grid;gap:8px;padding-left:24px">' + ck('사양서', ' checked') + ck('도면', ' checked') + ck('시험 성적서') + '</div></div>';
export const 부분_선택 = {
  parameters: html(['<!-- 하위 항목 중 일부만 선택 = 「전체 선택」을 부분 선택으로. 속성이 없어 스크립트로 켠다: input.indeterminate = true -->', TREE(' data-ind')]),
  render: () => {
    const el = document.createElement('div');
    el.innerHTML = TREE(' data-ind');
    el.querySelector('[data-ind]').indeterminate = true;
    return el;
  },
};

// 아이콘이 있는 체크박스: 유형처럼 그림으로 먼저 알아보는 항목. 아이콘은 이 저장소에서 그린 것
const typeSvg = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const DOC = '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>', PART = '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>', CHANGE = '<path d="M4 9h13l-3-3M20 15H7l3 3"/>', ISSUE = '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16h.01"/>';
const TYPES = [['문서', DOC, true], ['부품', PART, true], ['문제 보고서', ISSUE], ['변경 요청', CHANGE], ['변경 공지', CHANGE], ['변경 임무', CHANGE]];
const ICON_LIST = '<fieldset class="checkbox-grid"><legend class="sr-only">유형</legend>\n  ' + TYPES.map(([name, icon, on]) => '<label class="checkbox"><input type="checkbox"' + (on ? ' checked' : '') + '><span class="checkbox__icon" aria-hidden="true">' + typeSvg(icon) + '</span>' + name + '</label>').join('\n  ') + '\n</fieldset>';
export const 아이콘_체크박스 = { parameters: html([ICON_LIST]), render: () => '<div style="max-width:390px">' + ICON_LIST + '</div>' };

export const Radio = {
  args: { label: '긴급' },
  render: (a, ctx) => isOotb(ctx) ? '<div class="radio-group" role="radiogroup" aria-label="중요">' + rd('g1', '정의되지 않음', ' checked') + rd('g1', '예') + rd('g1', '아니요') + '</div>'
    : `<div class="radio-group" role="radiogroup" aria-label="처리 구분">${rd('g1', '정규', ' checked')}${rd('g1', a.label, opt(a))}</div>`,
};

export const Switch = { args: { label: '자동 저장' }, render: (a, ctx) => wc(ctx, sw(a.label, opt(a))) };

// ── Do · Don't (① ② ③): 미리보기만 ──
const saveForm = (ctl) => '<div class="sb-row" style="gap:12px">' + ctl + '<button type="button" class="btn btn--primary btn--filled">저장</button></div>';
// 이름이 긴 옵션 셋. stack = 세로로 쌓은 예
const longOpts = (name, stack) => '<div style="width:100%;max-width:340px;text-align:left">' +
  '<div class="ff-field"><span class="search-label" id="' + name + '-lb">결재 방식</span><div class="radio-group" role="radiogroup" aria-labelledby="' + name + '-lb"' + (stack ? ' style="flex-direction:column;align-items:flex-start;row-gap:8px"' : '') + '>' +
  rd(name, '지정 순서대로 결재', ' checked') + rd(name, '모두에게 동시 요청') + rd(name, '합의 부서 확인 후') + '</div></div></div>';
const isLlm = (ctx) => !!ctx && !!ctx.globals && ctx.globals.brand === 'assistant';   // 앱에 없는 토글 스위치 · 부분 선택을 뺀다
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: (_, ctx) => wc(ctx, doDont([
    { title: '라벨은 긍정형으로 작성합니다',
      do: [ck('메일 알림 받기', ' checked'), '라벨은 선택했을 때 일어나는 일을 긍정형으로 씁니다.'],
      dont: [ck('메일 알림 받지 않기'), '부정형 라벨은 선택하면 꺼지는 것이라, 뜻을 한 번 더 뒤집어 읽어야 합니다.'] },
    // 근거: Carbon Checkbox(가능하면 세로) · Visa Radio(가로 배치를 피함)
    { title: '가로 한 줄은 옵션이 짧고 몇 개뿐일 때만 씁니다',
      do: [longOpts('dd-sel-a', true), '옵션 이름이 길면 세로로 쌓습니다. 옵션이 5개 이상이면 드롭다운(라디오 → 셀렉트, 체크박스 → 다중 선택)을 씁니다.'],
      dont: [longOpts('dd-sel-b', false), '옵션 이름이 길면 가로로 늘어놓지 않습니다. 세로로 쌓아야 훑어보기 쉽습니다.'] },
    // 근거: 구성 「토글 스위치」: 누르는 즉시 적용되는 설정에만, 저장해야 적용되는 값은 체크박스
    { title: '저장 버튼이 있는 폼에는 체크박스를 씁니다',
      do: [saveForm(ck('결재 포함')), '저장을 눌러야 적용되는 값은 체크박스로 받습니다.'],
      dont: [saveForm(sw('결재 포함')), '토글 스위치는 누르는 즉시 적용되는 것으로 읽힙니다.'] },
  ].filter((_, i) => isLlm(ctx) ? i === 0 : isOotb(ctx) ? i !== 1 : true))),   // Windchill 화면에는 이름이 긴 라디오 묶음이 없어 둘째 쌍을 뺀다
};

// ── 전체 상태 ──
export const 전체_상태 = {
  parameters: html([
    '<!-- Hovered · Focused 는 마우스 · 키보드에 따라 CSS가 표시한다 (클래스 불필요) -->',
    ck('결재 포함', ' checked disabled'),
    rd('d', '정규', ' checked disabled'),
    sw('자동 저장', ' checked disabled'),
  ]),
  // 행 = 상태, 열 = 종류 (상태가 7개라 열로 두면 칸이 좁아 글자가 줄바꿈됨: Input · Date Picker와 같은 방향)
  render: (_, ctx) => {
    enablePseudo();
    const na = '<span class="sb-h">없음</span>';
    // 라디오는 행마다 name 을 따로: 같은 name 이면 켠 라디오가 서로를 끔
    const row = (name, n, o) => [name, [ck('결재 포함', o), rd('st-' + n, '정규', o), sw('자동 저장', o)]];
    const rows = [
      row('Default', 'a', ''),
      row('Hovered', 'h', ' class="ps-hover"'),
      row('Pressed', 'p', ' class="ps-active"'),
      row('Focused', 'f', ' class="ps-focus-visible"'),
      row('Checked', 'b', ' checked'),
      row('Checked · Hovered', 'bh', ' checked class="ps-hover"'),
      row('Checked · Pressed', 'bp', ' checked class="ps-active"'),
      row('Checked · Focused', 'bf', ' checked class="ps-focus-visible"'),
      ['Indeterminate', [ck('결재 포함', ' data-ind'), na, na]],
      ['Indeterminate · Focused', [ck('결재 포함', ' data-ind class="ps-focus-visible"'), na, na]],
      row('Disabled', 'c', ' disabled'),
      row('Checked · Disabled', 'd', ' disabled checked'),
    ];
    const el = document.createElement('div');
    el.innerHTML = wc(ctx, isLlm(ctx) ? matrix(['.checkbox', '.radio'], rows.filter((r) => !r[0].startsWith('Indeterminate')).map(([n, c]) => [n, c.slice(0, 2)]), { full: true })
      : matrix(['.checkbox', '.radio', '.switch'], rows, { full: true }));
    el.querySelectorAll('[data-ind]').forEach((i) => { i.indeterminate = true; });
    return el;
  },
};

// ── Playground ──
export const Playground = {
  argTypes: { kind: { control: 'inline-radio', options: ['checkbox', 'radio', 'switch'], description: '종류: `.checkbox` · `.radio` · `.switch`' } },
  args: { kind: 'checkbox' },
  render: (a, ctx) => wc(ctx, a.kind === 'radio'
    ? '<div role="radiogroup" aria-label="처리 구분">' + rd('pg', a.label, opt(a)) + '</div>'
    : (a.kind === 'switch' ? sw : ck)(a.label, opt(a))),
};
