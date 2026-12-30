// 단계 줄: Overlay/Popup Window 문서(PopupWindow.mdx)의 Windchill 등록 창 예시로 보인다. 따로 메뉴를 두지 않는다. 여러 단계로 나눈 일에서 지금 어디인지 보인다. CSS는 결재 진행(.approval-flow)과 같은 것을 쓰고 단계 이름만 남긴 모양(.approval-flow--label)
import { matrix } from './_matrix.js';

const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>';
// 단계 이름 한 줄(.approval-flow--label, DS-ADR-066): 등록 창처럼 역할 · 상태 없이 단계 이름만 둘 때
const LABEL_STEPS = [['done', '속성 설정'], ['current', '구현 계획 정의'], ['', '첨부 파일 설정'], ['', '연관 선택']];
const FLOW_LABEL = '<ol class="approval-flow approval-flow--label" aria-label="등록 단계">' + LABEL_STEPS.map(([s, name]) =>
  '<li class="approval-flow__step' + (s ? ' is-' + s : '') + '"' + (s === 'current' ? ' aria-current="step"' : '') + '><span class="approval-flow__mark" aria-hidden="true">' + (s === 'done' ? CHECK : '') + '</span>' +
  '<span class="approval-flow__name">' + name + '</span></li>').join('') + '</ol>';

export default {
  title: '공통/Navigation/Steps',
  id: 'navigation-steps',
  tags: ['!dev', '!autodocs', 'device-web'],   // 메뉴에 내지 않는다(.storybook/manager.js NOT_IN). 예시는 PopupWindow.mdx 가 가져다 쓴다
  parameters: { controls: { disable: true }, docs: { source: { language: 'html' } } },
};

export const 등록_단계 = { parameters: { docs: { source: { code: FLOW_LABEL } } }, render: () => '<div style="max-width:480px">' + FLOW_LABEL + '</div>' };
export const 전체_상태 = {
  render: () => {
    const one = (s, name) => '<ol class="approval-flow approval-flow--label" aria-label="' + name + '" style="justify-content:center"><li class="approval-flow__step' + (s ? ' is-' + s : '') + '"><span class="approval-flow__mark" aria-hidden="true">' + (s === 'done' ? CHECK : '') + '</span><span class="approval-flow__name">첨부 파일 설정</span></li></ol>';
    return matrix(['단계'], [['Done', [one('done', '끝난 단계')]], ['Current', [one('current', '지금 단계')]], ['Upcoming', [one('', '남은 단계')]]]);
  },
};
