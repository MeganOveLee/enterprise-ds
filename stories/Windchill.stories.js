// Windchill/Windchill 화면: 문서는 Windchill.mdx. 화면 조각은 Screens.stories.js 의 windchill 묶음(가상 데이터)
// 레일 = 글자 탭(.main-menu--tabs), 사이드바 = .browse-panel, 본문 = 탭 상자 안에 쌓인 표 패널
import { windchill as W } from './Screens.stories.js';

export default {
  title: 'Windchill/Windchill 화면',
  id: 'windchill-화면',
  globals: { brand: 'ootb' },   // 제품 화면은 브랜드를 고정한다
  tags: ['!dev', '!autodocs', 'device-web'],   // 메뉴에는 문서 한 장만, 문서는 Windchill.mdx
  parameters: { layout: 'fullscreen' },
};

export const 홈 = {
  parameters: W.src(W.body()),
  render: () => W.frame(W.screen()),
};
// 레일의 「찾아보기」 탭을 눌러 사이드바(상자 탭 · 아이콘 줄 · 바로가기 카드)가 펼쳐진 모습
export const 사이드바 = {
  parameters: W.src(W.side()),
  render: () => W.frame(W.screen('찾아보기')),
};
// 단계 안내 · 접는 섹션 폼 · 아래 버튼 줄. 1단계 속성 설정만 그림
export const 문서_등록 = {
  parameters: W.src(W.registerPop()),
  render: () => W.frame(W.screen() + '<div class="scr-dim"></div><div class="scr-window scr-window--narrow">' + W.registerPop() + '</div>'),
};
