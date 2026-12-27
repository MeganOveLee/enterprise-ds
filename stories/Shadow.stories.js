// Foundation/Shadow: 문서 화면은 Shadow.mdx
import { mount } from './_foundation.js';

export default {
  title: '공통/Foundation/Shadow',
  id: 'foundation-shadow',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Shadow.mdx
  excludeStories: ['LAYERS'],
};
const css = (lines) => ({ docs: { source: { language: 'css', code: lines.join('\n') } } });

const btn = (label, cls) => `<button type="button" class="btn ${cls}">${label}</button>`;
const item = (label) => `<button type="button" class="ui-menu__item" role="menuitem">${label}</button>`;
const SAMPLES = [
  ['core', '카드', '<div class="card"><b>결재 대기</b><div class="fd-use">확인이 필요한 결재 5건</div></div>'],
  ['popover', '팝오버', '<div class="ui-menu__list" role="menu" aria-label="문서 등록">' + ['새 문서', '첨부 파일 추가', '이전 문서 복사'].map(item).join('') + '</div>'],
  ['modal', 'Modal', '<div class="modal__dialog"><div class="modal__header"><h2 class="modal__title">변경 내용 저장</h2></div><div class="modal__body"><p>저장하지 않은 내용이 있습니다.</p></div><div class="modal__footer">' + btn('취소', 'btn--secondary btn--transparent') + btn('저장', 'btn--primary btn--filled') + '</div></div>'],
];
export const 그림자 = {
  parameters: css(['.card { box-shadow: var(--shadow-core); }', '.ui-menu__list { box-shadow: var(--shadow-popover); }', '.modal__dialog { box-shadow: var(--shadow-modal); }']),
  render: () => mount(`<div class="fd-shadows">${SAMPLES.map(([n, role, sample]) => `
    <div class="fd-shadows__item"><div class="fd-shadows__stage">${sample}</div><b>${role}</b><code>--shadow-${n}</code></div>`).join('')}</div>`),
};

/** 위에 오는 층부터: [이름, 토큰, 값, 사용처]. 표와 그림이 같이 쓴다. 값은 css/tokens.css */
export const LAYERS = [
  ['Tooltip', 'tooltip', 1200, 'Tooltip'],
  ['Toast', 'toast', 1100, 'Toast · 끌어 놓을 자리 표시'],
  ['팝오버', 'popover', 1000, '달력 · 셀렉트 목록 · 필터 · 드롭다운 메뉴'],
  ['Modal', 'overlay', 900, 'Modal · 옆 패널'],
  ['메뉴', 'menu', 100, 'GNB 드롭다운 · 다중 선택 목록'],
  ['고정 영역', 'sticky', 20, '스크롤해도 남는 팝업 창 제목 줄 · 아래 버튼 줄'],
];
// 모양 근거: Atlassian 「Elevation」: 판을 비스듬히 쌓고, 왼쪽 모서리에 점이 달린 선으로 이름을 붙임
const [HALF_W, HALF_H, GAP, CX] = [112, 65, 36, 290];
const plane = ([name, , value], i) => {
  const cy = 10 + HALF_H + i * GAP;
  const left = CX - HALF_W;
  return {
    face: `<path class="fd-layer__face" d="M${CX} ${cy - HALF_H}L${CX + HALF_W} ${cy}L${CX} ${cy + HALF_H}L${left} ${cy}Z"/>`,
    label: `<text class="fd-layer__name" x="0" y="${cy + 4}">${name}</text><text class="fd-layer__value" x="102" y="${cy + 4}" text-anchor="end">${value}</text>
      <path class="fd-layer__line" d="M112 ${cy}H${left + 6}"/><circle class="fd-layer__dot" cx="${left + 6}" cy="${cy}" r="2.5"/>`,
  };
};
export const 겹침_순서 = {
  render: () => {
    const planes = LAYERS.map(plane);
    // 아래층부터 그려야 위층이 덮는다
    return mount(`<svg class="fd-layers" viewBox="0 0 406 ${20 + HALF_H * 2 + GAP * (LAYERS.length - 1)}" role="img" aria-label="겹치는 순서: 위에서부터 ${LAYERS.map((l) => l[0]).join(', ')}">
      ${planes.map((p) => p.face).reverse().join('')}${planes.map((p) => p.label).join('')}</svg>`);
  },
};
