// Feedback/Tooltip: 문서 화면은 Tooltip.mdx. 여기 스토리는 MDX 카드 안에 들어가는 예시 · 전체 상태 · Playground
// 문서에서는 마우스 없이도 보이게 .is-open 으로 열어 둔 예시가 있음: 제품에서는 마우스 · 키보드 포커스가 오면 열림
import { doDont } from './_dodont.js';

const svg = (d, s = 16) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const I = {
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  print: '<path d="M7 9V4h10v5M7 17H5v-6h14v6h-2M7 14h10v6H7z"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.6"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>',
};
let uid = 0;
// Tooltip 하나: 컨트롤(아이콘 버튼) + Tooltip. open = 문서에서 열어 둔 모습, bottom = 아래쪽
const tip = ({ icon = 'down', label = '첨부 받기', text = '첨부 받기', bottom = false, open = false, side = '' } = {}) => {
  const id = 'tt' + (++uid);
  return '<span class="has-tooltip"><button type="button" class="btn btn--secondary btn--transparent btn--icon" aria-label="' + label + '" aria-describedby="' + id + '">' + svg(I[icon]) + '</button>' +
    '<span class="tooltip' + (bottom ? ' tooltip--bottom' : '') + (side ? ' tooltip--' + side : '') + (open ? ' is-open' : '') + '" role="tooltip" id="' + id + '">' + text + '</span></span>';
};
// Tooltip이 들어갈 자리: 위(또는 아래)에 Tooltip 높이만큼 비워 둠. center = 표 셀 가운데(긴 Tooltip 240이 셀 안에 들어가게 셀 폭 300)
const stage = (inner, h = 120, align = 'end', center = false) => '<div style="display:flex;align-items:' + align + ';gap:8px;min-height:' + h + 'px;padding:8px 24px' + (center ? ';justify-content:center;min-width:300px' : '') + '">' + inner + '</div>';

export default {
  title: '공통/Feedback/Tooltip',
  id: 'feedback-tooltip',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs', 'device-web'],   // 쓰는 기기 = PLM 웹 (DS-ADR-055), 메뉴에는 문서 한 장만, 문서는 Tooltip.mdx
  parameters: { docs: { source: { language: 'html' } } },
};

// ── 예시 ──
export const 아이콘_버튼_설명 = {
  render: () => stage(tip({ icon: 'down', label: '첨부 받기', text: '첨부 받기', open: true }) + tip({ icon: 'print', label: '인쇄', text: '인쇄' }) + tip({ icon: 'reset', label: '검색 조건 초기화', text: '검색 조건 초기화' }), 80),
};
export const 도움말 = {
  // 셀 가운데에 둠: 왼쪽 끝에 두면 폭 240 Tooltip이 셀 밖으로 나가 왼쪽이 잘렸음
  render: () => stage(tip({ icon: 'help', label: '행 높이 도움말', text: '관련 객체 그리드는 행 높이 30을 씁니다. 편집 셀이 있는 그리드만 40입니다.', open: true }), 120, 'end', true),
};
// 위치: 대상 하나의 둘레에 열두 곳. 위치 클래스(기본 = 위 · .tooltip--bottom · --left · --right) × 맞춤 클래스(기본 = 가운데 · --start · --end)
const POS = [
  ['위 · 시작', 'tooltip--start'], ['위 · 가운데', ''], ['위 · 끝', 'tooltip--end'],
  ['아래 · 시작', 'tooltip--bottom tooltip--start'], ['아래 · 가운데', 'tooltip--bottom'], ['아래 · 끝', 'tooltip--bottom tooltip--end'],
  ['왼쪽 · 위', 'tooltip--left tooltip--start'], ['왼쪽 · 가운데', 'tooltip--left'], ['왼쪽 · 아래', 'tooltip--left tooltip--end'],
  ['오른쪽 · 위', 'tooltip--right tooltip--start'], ['오른쪽 · 가운데', 'tooltip--right'], ['오른쪽 · 아래', 'tooltip--right tooltip--end'],
];
export const 위치 = {
  parameters: { controls: { disable: true } },
  render: () => '<div class="sb-tipmap"><span class="has-tooltip sb-tipmap__target">대상 (컨트롤 · 칸 · 행)' +
    POS.map(([t, c]) => '<span class="tooltip' + (c ? ' ' + c : '') + ' is-open" role="tooltip">' + t + '</span>').join('') + '</span></div>',
};

// ── Do · Don't (① ②) ── 미리보기만, 코드는 위 예시 카드에
const ddStage = (inner) => '<div style="flex:1;display:flex;align-items:end;justify-content:center;gap:8px;min-height:104px">' + inner + '</div>';   // 가운데: 긴 Tooltip도 판 안에
const textTip = (t) => { const id = 'tt' + (++uid); return '<span class="has-tooltip"><button type="button" class="btn btn--secondary btn--outlined" aria-describedby="' + id + '">' + svg(I.print) + t + '</button><span class="tooltip is-open" role="tooltip" id="' + id + '">' + t + '</span></span>'; };
// Tooltip 안 링크: Don't 그림용. 어두운 바탕 위라 글자색은 Tooltip 글자색 그대로, 밑줄로 링크임을 표시
const linkTip = () => { const id = 'tt' + (++uid); return '<span class="has-tooltip"><button type="button" class="btn btn--secondary btn--transparent btn--icon" aria-label="행 높이 도움말" aria-describedby="' + id + '">' + svg(I.help) + '</button>' +
  '<span class="tooltip is-open" role="tooltip" id="' + id + '">편집 그리드의 행 높이는 40입니다. <a href="#" style="color:inherit;text-decoration:underline;white-space:nowrap">기준 보기</a></span></span>'; };
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    // ① 라벨 없는 아이콘 버튼 ↔ 글자가 있는 버튼에 같은 글자
    { title: '라벨 없는 아이콘 버튼에 사용합니다',
      do: [ddStage(tip({ icon: 'print', label: '인쇄', text: '인쇄', open: true })),
        '글자가 없는 아이콘 버튼에 이름을 Tooltip으로 보여 줍니다.'],
      dont: [ddStage(textTip('인쇄')),
        '보이는 글자를 Tooltip으로 되풀이하면 읽을 것만 늘어납니다.'] },
    // ② 글자만 ↔ 링크가 든 Tooltip. 근거: Atlassian Tooltip(링크 · 버튼을 넣지 않음)
    { title: 'Tooltip에는 글자만 넣습니다',
      do: [ddStage(tip({ icon: 'help', label: '행 높이 도움말', text: '편집 그리드의 행 높이는 40입니다.', open: true })),
        '짧은 설명만 적습니다. 눌러야 하는 링크나 버튼은 화면에 둡니다.'],
      dont: [ddStage(linkTip()),
        'Tooltip 안에 링크나 버튼을 넣지 않습니다.'] },
  ]),
};

// ── Playground ──
const cell = (inner, justify, bottom) => '<div style="display:flex;align-items:' + (bottom ? 'start' : 'end') + ';justify-content:' + justify + ';min-height:110px;width:300px;padding:8px 0;border-inline:1px dashed var(--color-border-strong)">' + inner + '</div>';
export const Playground = {
  argTypes: {
    text: { control: 'text', description: '설명: `.tooltip` (role="tooltip", 폭 240까지)' },
    bottom: { control: 'boolean', description: '아래쪽: `.tooltip--bottom` (위가 좁을 때)' },
    side: { control: 'inline-radio', options: ['center', 'start', 'end'], description: '가로 맞춤: center = 클래스 없음(기본) · `.tooltip--start` · `.tooltip--end` (셀 끝 컨트롤)' },
    open: { control: 'boolean', description: '열어 두기: `.is-open`(문서용입니다. 제품에서는 마우스 · 포커스로 열립니다)' },
  },
  args: { text: '첨부 받기', bottom: false, side: 'center', open: true },
  render: (a) => cell(tip({ icon: 'down', label: '첨부 받기', text: a.text, bottom: a.bottom, side: a.side === 'center' ? '' : a.side, open: a.open }), a.side === 'start' ? 'flex-start' : a.side === 'end' ? 'flex-end' : 'center', a.bottom),
};
const optSrc = (code) => ({ controls: { disable: true }, docs: { source: { language: 'html', code } } });

// ── 시안: A 어두운 바탕(추천, 위 「아이콘 버튼 설명」) · B 밝은 바탕 · C 제목 + 본문 ──
const OPT_LIGHT = tip({ icon: 'down', label: '첨부 받기', text: '첨부 받기', open: true, side: 'light' });
const OPT_RICH = tip({ icon: 'down', label: '첨부 받기', open: true, side: 'rich', text: '<strong class="tooltip__title">첨부 받기</strong><span class="tooltip__body">첨부 파일을 하나로 묶어 내려받습니다. 3개 이상이면 ZIP으로 받습니다.</span>' });
export const 시안_밝은_바탕 = { parameters: optSrc(OPT_LIGHT), render: () => '<div class="sb-stage">' + OPT_LIGHT + '</div>' };
export const 시안_제목_본문 = { parameters: optSrc(OPT_RICH), render: () => '<div class="sb-stage sb-stage--center">' + OPT_RICH + '</div>' };
