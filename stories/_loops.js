// 되풀이하는 움직임 견본 마크업: Foundation/Interaction 개요와 Foundation/Motion 「기다림」이 함께 쓴다. 실제 컴포넌트 클래스 그대로(가상 데이터)
import { fileIcon } from './_fileicon.js';
import { MARK_PATHS } from './_lnbicons.js';

const CHEV = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const CHECK = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-4.9"/></svg>';
const DOTS = '<i></i><i></i><i></i>';

export const answerDots = '<span class="loading loading--inline" role="status"><span class="dots-loader dots-loader--sm dots-loader--flip" aria-hidden="true">' + DOTS + '</span><span class="loading__text text-shimmer">생각하는 중 · 4초</span></span>';
export const editDots = '<button type="button" class="edit-presence" aria-expanded="false"><span class="edit-presence__dots" aria-hidden="true">' + DOTS + '</span>김도윤 님이 편집하는 중 · 3분 전<span class="edit-presence__chev" aria-hidden="true">' + CHEV + '</span></button>';
export const shimmerText = '<p class="loading__text text-shimmer">BOM 두 판을 비교하는 중입니다</p>';
export const skeleton = '<div class="sb-ix__fill" aria-busy="true"><span class="sr-only">불러오는 중</span><span class="skeleton-title" aria-hidden="true"></span><span class="skeleton-line" aria-hidden="true"></span><span class="skeleton-line" aria-hidden="true"></span></div>';
const step = (t, st) => '<li class="steps__item' + (st ? ' is-' + st : '') + '"' + (st === 'current' ? ' aria-current="step"' : '') + '><span class="steps__mark" aria-hidden="true">' + CHECK + '</span>' + t + (st === 'done' ? '<span class="sr-only"> 완료</span>' : '') + '</li>';
export const stepList = '<ol class="steps" aria-label="BOM 비교 단계">' + step('도면 파일 확인', 'done') + step('부품 214개 대조', 'current') + step('차이 3건 정리', '') + '</ol>';
const FILE = 'BRK-20417_캘리퍼.dwg';
export const uploading = '<div class="resumable"><ul class="fileList"><li class="file-item">' + fileIcon(FILE) + '<span class="file-name">' + FILE + '</span><progress max="100" value="64" aria-label="' + FILE + ' 올리는 중">64%</progress><span class="file-size">64%</span></li></ul></div>';
export const spinner = '<span class="spinner" aria-hidden="true"></span>';
export const logoLoader = '<span class="brand-loader" aria-hidden="true"><svg viewBox="0 0 130 129">' + MARK_PATHS.map((d, i) => '<path class="brand-loader__piece brand-loader__piece--' + (i + 1) + '" d="' + d + '"/>').join('') + '</svg></span>';
export const delay = '<div class="status-block status-block--delay"><div class="status-segments status-segments--delay" aria-hidden="true">' + '<span class="status-segments__bar"></span>'.repeat(5) + '</div><span class="status-text"></span></div>';
