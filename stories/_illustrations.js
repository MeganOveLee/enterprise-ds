// 빈 상태 일러스트: 그림 자산(DS-ADR-037). 두 모양을 함께 내고, 어느 쪽이 보일지는 브랜드 파일 토큰(--art-solid · --art-line)이 정한다
//   솔리드 = 키트 그림(.empty-illo, 그림은 _emptykit.js, 색은 .empty-illo__f-* · __s-* 가 그림 자산 토큰 --art-empty-* 로 칠함)
//   라인   = 선 픽토그램(48 격자 · 선 2, currentColor = .empty__icon 색)
// 크기는 배치가 정한다(components.css .empty · 표 아래 · .empty--card · .empty--page). 두 svg 모두 aria-hidden: 뜻은 제목 글자가 맡음
// 유형: 'empty'(데이터 없음) · 'search'(검색 결과 없음) · 'file'(파일 없음) · 'network'(네트워크 오류) · 'error'(서버 오류)
import { EMPTY_KIT } from './_emptykit.js';
// 라인 픽토그램: inbox · search · wifi-off · alert. file 은 라인 그림이 따로 없어 inbox 를 씀
const LINE = {
  empty: '<path d="M6 28 12 10h24l6 18v10H6z"/><path d="M6 28h11l3 5h8l3-5h11"/>',
  search: '<circle cx="21" cy="21" r="12"/><path d="m30 30 10 10"/>',
  network: '<path d="M6 18a26 26 0 0 1 36 0M12 25a17 17 0 0 1 24 0M18 32a8 8 0 0 1 12 0"/><circle cx="24" cy="38" r="1.5" fill="currentColor"/><path d="m8 8 32 32"/>',
  error: '<path d="M24 6 44 40H4z"/><path d="M24 19v10"/><circle cx="24" cy="34" r="1.5" fill="currentColor"/>',
};

/** 솔리드 일러스트 svg 하나. 감싸는 .ds-art 가 없으면 브랜드와 상관없이 늘 보임(문서의 두 모양 비교용) */
export const emptyIllo = (type = 'empty') => {
  const [viewBox, body] = EMPTY_KIT[type] || EMPTY_KIT.empty;
  return `<svg class="ds-art__solid empty-illo" viewBox="${viewBox}" fill="none" aria-hidden="true" focusable="false">${body}</svg>`;
};

/** 라인 픽토그램 svg 하나 */
export const emptyLine = (type = 'empty') =>
  `<svg class="ds-art__line" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${LINE[type] || LINE.empty}</svg>`;

/** 빈 상태 그림 자리: .empty 안 맨 앞에 둠. 솔리드 · 라인을 함께 넣고 브랜드 파일이 하나만 보이게 함 */
export const emptyArt = (type = 'empty') => `<span class="empty__icon ds-art">${emptyIllo(type)}${emptyLine(type)}</span>`;
