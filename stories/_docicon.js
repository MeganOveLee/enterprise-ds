// 창 제목 앞 컬러 문서 아이콘 20 (.top-title-area .doc-icon): Figma 「color/document-edit」 · 「color/document-text」
// 출처 = Fluent UI System Icons Color(MIT). 원본 그라데이션 색을 그대로 쓰고 글자색으로 칠하지 않는다
//   edit = 편집 창(등록 · 수정) · view = 보기 창(상세)
let seq = 0;   // 한 화면에 여러 번 그려져도 그라데이션 id 가 겹치지 않게
const stop = (c, at = '', o = '') => '<stop' + (at === '' ? '' : ' offset="' + at + '"') + ' stop-color="' + c + '"' + (o === '' ? '' : ' stop-opacity="' + o + '"') + '/>';
const lin = (id, x1, y1, x2, y2, stops) => '<linearGradient id="' + id + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" gradientUnits="userSpaceOnUse">' + stops + '</linearGradient>';
const rad = (id, t, at) => '<radialGradient id="' + id + '" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="' + t + '">' + stop('#4A43CB', at) + stop('#4A43CB', 1, 0) + '</radialGradient>';
const path = (d, id, o = '') => '<path d="' + d + '" fill="url(#' + id + ')"' + (o ? ' fill-opacity="' + o + '"' : '') + '/>';
const FOLD = 'M10.01 6.5V2l6 6h-4.5a1.5 1.5 0 0 1-1.5-1.5z';
const PAPER = {
  edit: 'M12 6l-2-4H5.5C4.67 2 4 2.67 4 3.5v13c0 .83.67 1.5 1.5 1.5h6l4.5-4.5V8z',
  view: 'M10 2l2 4 4 2v8.5c0 .83-.67 1.5-1.5 1.5h-9A1.5 1.5 0 0 1 4 16.5v-13C4 2.67 4.67 2 5.5 2z',
};
const PEN = 'M14.35 12H17v2.65l-3.37 3.37c-.27.29-.63.49-1.02.58l-1.5.37a.9.9 0 0 1-1.07-1.07l.37-1.5c.11-.4.3-.74.58-1.02z';
const TIP = 'M13.49 18.14c-.25.23-.56.38-.89.46l-1.5.37a.9.9 0 0 1-1.07-1.08l.37-1.5c.08-.31.23-.6.44-.86a3.5 3.5 0 0 0 2.65 2.61z';
const CAP = 'M14.54 11.82l1.27-1.27a1.9 1.9 0 1 1 2.64 2.64l-1.17 1.18z';
const RING = 'M18 13.65A3.5 3.5 0 0 1 15.34 11l-1 1A3.5 3.5 0 0 0 17 14.65z';
export const docIcon = (kind = 'edit') => {
  const n = 'ds-doc' + (++seq) + '-', d = PAPER[kind];
  const paper = path(d, n + 0) + path(d, n + 1, '.5');
  const base = lin(n + 0, 12.4, 2, 13.78, 15.48, stop('#6CE0FF') + stop('#4894FE', 1)) + rad(n + 1, 'translate(16.51 2.49) rotate(131.78) scale(9.76 5.73)', .36) +
    lin(n + 2, 13, 4.5, 11.5, 7, stop('#9FF0F9') + stop('#B3E0FF', 1));
  const body = kind === 'view'
    ? paper + path(FOLD, n + 2) + '<g fill="url(#' + n + '3)" fill-opacity=".9">' + [10, 12, 14].map((y) => '<rect x="6" y="' + y + '" width="8" height="1" rx=".5"/>').join('') + '</g>' +
      '<defs>' + base + lin(n + 3, 14, 17, 9.4, 6.51, stop('#9DEAFF') + stop('#fff', 1)) + '</defs>'
    : paper + path(d, n + 3, '.5') + path(FOLD, n + 2) + path(PEN, n + 4) + path(TIP, n + 5) + path(CAP, n + 6) + path(RING, n + 7) +
      '<defs>' + base + rad(n + 3, 'translate(15.5 16) rotate(135) scale(8.49 4.55)', .54) +
      lin(n + 4, 11.85, 13.72, 15.29, 17.15, stop('#FFA43D') + stop('#FB5937', 1)) + lin(n + 5, 9.5, 16.5, 12, 18.99, stop('#FFD394', .26) + stop('#FF921F', 1)) +
      lin(n + 6, 18.07, 10.91, 16.46, 12.46, stop('#F97DBD') + stop('#DD3CE2', 1)) + lin(n + 7, 16.24, 13.5, 13.66, 12.36, stop('#FF921F') + stop('#FFE994', 1)) + '</defs>';
  return '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">' + body + '</svg>';
};
