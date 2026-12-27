// Foundation/Spacing · Radius · Size: 문서 화면은 Spacing.mdx. 여기 스토리는 MDX 카드 안에 들어가는 단계 표 (그림자는 Shadow.stories.js)
import { mount } from './_foundation.js';

export default {
  title: '공통/Foundation/Spacing · Radius · Size',
  id: 'foundation-spacing-·-radius-·-size',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Spacing.mdx
};
const css = (lines) => ({ docs: { source: { language: 'css', code: lines.join('\n') } } });

export const 간격 = {
  parameters: css(['.card { padding: var(--spacing-24); }', '.form-grid-2 { gap: var(--spacing-16) var(--spacing-24); }']),
  render: () => mount([
    [2, '두 줄로 쌓인 글 사이'],
    [4, '버튼의 아이콘과 글자 사이'],
    [8, '버튼 사이 · 검색 조건의 라벨과 입력 필드 사이'],
    [12, '버튼 좌우 여백'],
    [16, '등록 창의 위아래 항목 사이'],
    [24, '카드 안 여백 · 카드 사이'],
    [32, '홈 인사말 아래 · 팝업 창 탭의 좌우 여백'],
    [48, '빈 상태의 위아래 여백'],
  ].map(([n, use]) => `
    <div class="fd-row fd-row--center fd-item">
      <code>--spacing-${n}</code><span class="fd-val" data-read="width"></span>
      <div><div class="fd-sw fd-bar" style="width:var(--spacing-${n})"></div><div class="fd-use" style="font-size:var(--body-sm);margin-top:4px">${use}</div></div>
    </div>`).join('')),
};

export const 모서리 = {
  parameters: css(['/* 컴포넌트에는 역할 토큰을 쓰고, 역할이 가리키는 단계는 토큰 파일에서 바꿉니다 */', '.btn   { border-radius: var(--radius-btn); }    /* 기본 = var(--radius-md) */', '.input { border-radius: var(--radius-input); }  /* 기본 = var(--radius-md) */', ':root.theme-ootb { --radius-btn: var(--radius-none); --radius-input: var(--radius-none); }']),
  render: () => mount(`
    <section class="fd-group"><p class="fd-group__head">단계<span>세 제품이 같은 값을 씁니다.</span></p><div class="fd-group__body">
    <div class="fd-boxes">${[
      ['none', '목록 표의 기본 · Windchill OOTB의 모든 역할'], ['sm', '체크박스 · 목록 행 · 스켈레톤의 기본'], ['md', '버튼 · 입력 필드 · 영역 · 팝오버의 기본'], ['lg', '카드의 기본'], ['rounded', '상태 칩 · 스위치'],
    ].map(([n, use]) => `
      <div class="fd-item">
        <div class="fd-sw fd-box" style="border-radius:var(--radius-${n})"></div>
        <span class="fd-name">--radius-${n}</span><span class="fd-val" data-read="radius"></span>
        <span class="fd-val">${use}</span>
      </div>`).join('')}</div>
    </div></section>
    <section class="fd-group"><p class="fd-group__head">역할<span>컴포넌트에는 역할 토큰을 씁니다.</span></p><div class="fd-group__body">
    <div class="fd-row fd-head" style="padding-top:0;align-items:center"><span>토큰 · 기본 단계</span><span>현재 값</span><span>쓰는 곳</span></div>
    ${[
      ['btn', 'md', '모든 버튼 · 페이지 번호 · 달력 화살표'],
      ['input', 'md', '입력 필드 · 셀렉트 · 여러 줄 입력 · 날짜 · 다중 선택'],
      ['checkbox', 'sm', '체크박스'],
      ['chip', 'rounded', '상태 칩 · 버전 표시'],
      ['item', 'sm', '목록과 메뉴의 행'],
      ['card', 'lg', '카드 · Alert · Toast'],
      ['panel', 'md', '검색 조건 · 등록 창 섹션 · 첨부'],
      ['table', 'none', '목록 표'],
      ['popover', 'md', '달력 · 드롭다운 · Tooltip · Modal'],
      ['skeleton', 'sm', '스켈레톤의 줄과 블록'],
    ].map(([n, base, use]) => `
      <div class="fd-row fd-row--center fd-item">
        <span><code>--radius-${n}</code><span class="fd-val">기본 ${base}</span></span>
        <span class="fd-val" data-read="radius"></span>
        <div style="display:flex;align-items:center;gap:12px">
          <div class="fd-sw" style="width:56px;height:28px;flex-shrink:0;background:var(--color-bg-brand-subtle);border:1px solid var(--color-border-brand);border-radius:var(--radius-${n})"></div>
          <span class="fd-use">${use}</span></div>
      </div>`).join('')}
    <p class="fd-use" style="margin:12px 0 0">라디오 · 스피너 · 스위치 · 카운트 배지는 역할 토큰이 없고, 세 제품 모두 둥근 모양입니다.</p>    </div></section>
  `),
};

export const 높이 = {
  parameters: css(['.input, .select { height: var(--size-input); }', '.btn { min-height: var(--size-btn); }', '.btn--sm { min-height: var(--size-btn-sm); }', '/* LLM 어시스턴트: 작은 버튼만 다릅니다 */', ':root.theme-assistant { --size-btn-sm: 24px; }']),
  render: () => mount([
    ['size-input', '입력 필드 · 셀렉트 · 날짜 선택'],
    ['size-btn', '버튼 · 아이콘 버튼의 가로와 세로'],
    ['size-btn-sm', '작은 버튼. 카드 헤더 · 알림 닫기 · 첨부 삭제'],
  ].map(([n, use]) => `
    <div class="fd-row fd-row--center fd-item">
      <code>--${n}</code><span class="fd-val" data-read="height"></span>
      <div style="display:flex;align-items:center;gap:12px">
        <div class="fd-sw" style="height:var(--${n});width:120px;border:1px dashed var(--color-border-brand);background:var(--color-bg-brand-subtle);border-radius:var(--radius-input)"></div>
        <span class="fd-use">${use}</span></div>
    </div>`).join('')),
};
