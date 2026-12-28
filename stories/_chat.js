// LLM 어시스턴트 부품 마크업(가상 데이터). 부품 문서와 소개 카드의 대화 예시가 같이 쓴다. CSS = css/blocks/assistant.css
import { fileIcon } from './_fileicon.js';

const svg = (d, w = 1.6) => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const I = {
  tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.4 2.7 2.6L16 9.6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  danger: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.4v.1"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  redo: '<path d="M20 11a8 8 0 1 0-2.3 6.7M20 5v6h-6"/>',
  up: '<path d="M7 10.5V20H4.5A1.5 1.5 0 0 1 3 18.5V12a1.5 1.5 0 0 1 1.5-1.5zM7 10.5 11 3a2.5 2.5 0 0 1 2.5 2.5V9h5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.3 20H7"/>',
  edit: '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/>',
  attach: '<path d="M21 11.5 12.5 20a5 5 0 0 1-7-7L14 4.5a3.5 3.5 0 0 1 5 5L10.5 18a2 2 0 0 1-3-3L15 7.5"/>',
  send: '<path d="M12 19V5M6 11l6-6 6 6"/>',
};
const dots = (motion) => '<span class="dots-loader dots-loader--sm dots-loader--' + motion + '" aria-hidden="true"><i></i><i></i><i></i></span>';
const DOTS = dots('flip');
const iconBtn = (icon, label, attrs = '') => '<button type="button" class="btn btn--secondary btn--transparent btn--icon" aria-label="' + label + '"' + attrs + '>' + icon + '</button>';

// ── 사용자 메시지 ──
const smallIcon = (icon, label) => iconBtn(svg(icon), label).replace('btn--icon', 'btn--icon btn--sm');
export const message = (text, { hover = false } = {}) => '<div class="chat-message"><p class="chat-message__text">' + text + '</p></div>' +
  '<div class="chat-message-actions' + (hover ? ' ps-hover' : '') + '"><time datetime="2026-11-20T14:05">3분 전</time>' + smallIcon(I.redo, '다시 시도') + smallIcon(I.edit, '편집') + smallIcon(I.copy, '복사') + '</div>';
export const messageEdit = (text) => '<div class="chat-message chat-message--editing"><textarea class="chat-message__edit" rows="2" aria-label="메시지 편집">' + text + '</textarea></div>' +
  '<div class="chat-message-actions chat-message-actions--edit"><button type="button" class="btn btn--secondary btn--outlined">취소</button><button type="button" class="btn btn--primary btn--filled">보내기</button></div>';

// ── 도구 호출 ──
const step = (icon, title, body) => '<li class="chat-tool__step"><span class="chat-tool__icon">' + svg(I[icon]) + '</span><b class="chat-tool__title">' + title + '</b><div class="chat-tool__body">' + body + '</div></li>';
const row = (icon, name, value, head = false) => '<div class="chat-tool__row' + (head ? ' chat-tool__row--head' : '') + '">' + icon + '<span>' + name + '</span><span>' + value + '</span></div>';
const request = step('check', '요청 확인', '이름: 브래킷<br>상태: 승인');
const found = step('search', '부품 목록을 찾았습니다', '<div class="chat-tool__result">' + row(svg(I.search), '브래킷', '3개 결과', true) +
  [['브래킷 어셈블리', 'KR-PT-00130'], ['브래킷 커버', 'KR-PT-00134'], ['브래킷 고정 볼트', 'KR-PT-00138']].map(([n, v]) => row('', n, v)).join('') + '</div>');
const failed = step('danger', '실행 실패', '<div class="chat-tool__result">서버가 응답하지 않습니다. 연결 상태를 확인하세요.</div>');
export const tool = ({ state = 'done', open = false } = {}) => {
  const line = { done: '부품 목록 조회 · 2초', running: '부품 목록 조회 중 · 1초', failed: '부품 목록 조회 · 5초' }[state];
  return '<details class="chat-tool' + (state === 'failed' ? ' chat-tool--failed' : '') + '"' + (open ? ' open' : '') + '><summary class="chat-tool__line"' + (state === 'running' ? ' aria-busy="true"' : '') + '>' +
    '<span class="chat-tool__icon">' + (state === 'running' ? DOTS : svg(I.tool)) + '</span><span' + (state === 'running' ? ' class="text-shimmer"' : '') + '>' + line + '</span>' + (state === 'failed' ? '<span class="chat-tool__state">실패</span>' : '') + '</summary>' +
    '<ol class="chat-tool__steps">' + request + (state === 'failed' ? failed : state === 'done' ? found : '') + '</ol></details>';
};

// ── 답변 ──
const PARTS = [['브래킷 어셈블리', 'KR-PT-00130', 'B.2', '2026-11-20'], ['브래킷 커버', 'KR-PT-00134', 'A.3', '2026-11-18'], ['브래킷 고정 볼트', 'KR-PT-00138', 'A.1', '2026-11-10']];
const partsTable = '<section class="table-panel"><header class="table-panel__head"><h3 class="table-panel__title">부품 목록 (3건)</h3></header>' +
  '<div class="list"><table class="grid-table grid-table--message"><thead><tr><th>번호</th><th>이름</th><th>버전</th><th>수정일</th></tr></thead><tbody>' +
  PARTS.map(([name, no, ver, date]) => '<tr><td><a href="#" class="grid-custom-rows-link">' + no + '</a></td>' + [name, ver, date].map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div></section>';
export const answerActions = ({ liked = false } = {}) => '<div class="chat-answer__actions">' + iconBtn(svg(I.copy), '복사') + iconBtn(svg(I.redo), '다시 만들기') +
  iconBtn(svg(liked ? I.up.replace('/>', ' fill="currentColor"/>') : I.up), '좋아요', ' aria-pressed="' + liked + '"') + iconBtn('<span class="chat-answer__down">' + svg(I.up) + '</span>', '싫어요', ' aria-pressed="false"') +
  '<span class="chat-answer__sep" aria-hidden="true"></span>' +
  '<button type="button" class="btn btn--secondary btn--transparent">' + fileIcon('a.docx') + 'Word</button><button type="button" class="btn btn--secondary btn--transparent">' + fileIcon('a.pdf') + 'PDF</button>' +
  '<button type="button" class="btn btn--secondary btn--transparent chat-answer__source">' + svg(I.tool) + '출처 1</button></div>';
export const answer = ({ liked = false } = {}) => '<article class="chat-answer"><div class="chat-answer__body"><p>승인된 브래킷 부품은 <b>3건</b>입니다. 가장 최근에 수정한 부품은 브래킷 어셈블리입니다.</p>' + partsTable + '</div>' + answerActions({ liked }) + '</article>';
export const answerWaiting = ({ motion = 'flip', text = '생각하는 중 · 4초', body = '' } = {}) => '<article class="chat-answer" aria-busy="true"><span class="loading loading--inline" role="status">' + dots(motion) + '<span class="loading__text text-shimmer">' + text + '</span></span>' +
  (body ? '<div class="chat-answer__body"><p>' + body + '</p></div>' : '') + '</article>';
const bone = '<span class="skeleton-block" aria-hidden="true"></span>';
export const listSkeleton = () => '<div class="chat-skeleton" role="status" aria-label="목록을 불러오는 중"><div class="chat-skeleton__head">' + bone.repeat(2) + '</div>' + ('<div class="chat-skeleton__row">' + bone.repeat(3) + '</div>').repeat(4) + '</div>';

// ── 입력 필드 ──
export const sendButton = ({ busy = false, disabled = false } = {}) => busy ? '<button type="button" class="chat-send" aria-label="응답 중지"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="2" fill="currentColor"/></svg></button>'
  : '<button type="button" class="chat-send" aria-label="보내기"' + (disabled ? ' disabled' : '') + '>' + svg(I.send, 2) + '</button>';
export const composer = ({ value = '', busy = false, files = '' } = {}) => '<form class="chat-composer">' + (files ? '<div class="chat-attachments">' + files + '</div>' : '') + '<textarea class="chat-composer__field" rows="2" aria-label="메시지" placeholder="메시지 보내기">' + value + '</textarea>' +
  '<div class="chat-composer__tools">' + iconBtn(svg(I.attach), '파일 첨부') +
  sendButton({ busy, disabled: !(value || files) }) + '</div></form>';

// ── 연결 상태 ──
const STATUS = { on: ['PLM 서버', '· 도구 12개'], busy: ['PLM 서버', '연결 중…'], failed: ['PLM 서버', '연결 실패'], off: ['서버 연결 안 됨', ''] };
export const status = (s = 'on') => '<button type="button" class="chat-status chat-status--' + s + '"><i class="chat-status__dot" aria-hidden="true"></i><b>' + STATUS[s][0] + '</b>' + (STATUS[s][1] ? '<span>' + STATUS[s][1] + '</span>' : '') + '</button>';

export const chat = (inner) => '<div class="chat">' + inner + '</div>';
