// LLM 어시스턴트 부품 마크업 2(가상 데이터): 창 · 첫 화면 · 알림 · 답변 속 카드 · 창 · 설정 · 간트차트. 대화의 기본 부품은 _chat.js
// 모양과 이름의 원본 = Figma UI Kit 「LLM Input · Feedback · Display · Navigation Components」 페이지. CSS = css/blocks/assistant.css
import { fileIcon } from './_fileicon.js';

const svg = (d, w = 1.6) => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const I = {
  pen: '<path d="M20 12v7a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19V6a1.5 1.5 0 0 1 1.5-1.5H12"/><path d="M9.5 14.5l.8-3.3 8-8a1.8 1.8 0 0 1 2.5 2.5l-8 8z"/>',
  gear: '<path d="M12 3l2 .3.7 2.2 1.6.9 2.2-.5 1.4 1.5-.9 2.1.4 1.8 1.9 1.2-.5 2-2.3.4-1 1.5.4 2.3-1.8 1-1.8-1.5h-1.9L10.3 21l-1.9-.9.2-2.3-1.1-1.4-2.3-.3-.6-2 1.8-1.4.2-1.8-1.1-2 1.3-1.6 2.2.3 1.5-1L11 3.2z"/><circle cx="12" cy="12" r="3"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  down: '<path d="M6 9.5l6 6 6-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.1"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>',
  drawing: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M13 19v-5h8"/>',
  swap: '<path d="M4 8h15l-3.5-3.5M20 16H5l3.5 3.5"/>',
  redo: '<path d="M20 11a8 8 0 1 0-2.3 6.7M20 5v6h-6"/>',
  folder: '<path d="M4 19V5h5l2 2.5h7V11M4 19l3-8h14l-3 8z"/>',
  box: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  minus: '<path d="M6 12h12"/>', plus: '<path d="M6 12h12M12 6v12"/>',
  end: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  ok: '<circle cx="12" cy="12" r="9"/><path d="m8 12.4 2.7 2.6L16 9.6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  hand: '<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8c0 4-2 6.5-5.5 6.5-3 0-4.3-1.5-5.5-4l-1.7-3.3a1.4 1.4 0 0 1 2.4-1.4L8 14"/>',
  link: '<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5"/><path d="M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  max: '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  bars: '<path d="M4 20h16M7 16v-5M12 16V5M17 16V9"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>',
  gantt: '<path d="M4 6h9M8 12h9M12 18h8"/>',
};
const btn = (label, kind = 'secondary btn--outlined', icon = '', attrs = '') => '<button type="button" class="btn btn--' + kind + '"' + attrs + '>' + (icon && svg(I[icon])) + label + '</button>';
const small = (label, icon) => btn(label, 'secondary btn--outlined btn--sm', icon);
const text = (label) => btn(label, 'secondary btn--transparent');
const primary = (label, attrs) => btn(label, 'primary btn--filled', '', attrs);
const strong = (label) => btn(label, 'secondary btn--filled chat-btn-strong');
const iconBtn = (icon, label, attrs = '') => '<button type="button" class="btn btn--secondary btn--transparent btn--icon" aria-label="' + label + '"' + attrs + '>' + svg(I[icon]) + '</button>';
const link = (label) => '<a href="#" class="grid-link">' + label + '</a>';
const exportBtn = (label, name) => '<button type="button" class="btn btn--secondary btn--transparent btn--sm">' + fileIcon(name) + label + '</button>';
const preview = '<span class="chat-preview" role="img" aria-label="미리보기">' + svg(I.box) + '</span>';
export const row = (...items) => '<div class="sb-llm-row">' + items.join('') + '</div>';

// ── 창 ──
const MARK = 'M64.7 60.2c3-.1 5 2.5 5 5 0 .7-.2 1.9-.7 2.5-2.2 2.4-4.9 4.7-7.3 7L46.1 89.3c-1.7-1.4-3.4-2.9-4.8-4.5 1.1-.8 2.7-2.3 3.8-3.3l6.2-5.5 4.3-3.7c1-1 2.8-2.5 2.2-4-.2-.6-1-.9-1.6-1.1-7.5.7-15.5 2-23.1 2.8-.2-2-.8-4.3-1.1-6.7 2.6-.2 5.3-.5 7.9-.8 8.2-.6 16.6-1.6 24.8-2.3zM62 25.5h.1c.2.1 10.2 22.8 10.6 24.3.6 2.3-.9 4.7-3.4 5.3-.9.2-1.9.2-2.8-.2-1.4-.5-5.5-3-7.1-4l-14.4-8.3-5.9-3.4c1.4-1.5 2.9-3.3 4.5-4.9 3.2 2.1 6.6 4.1 9.8 6.2 2.3 1.4 4.6 2.9 7 4.3 2 1.1 2.7.8 3.7-1-1.6-3.9-3.6-7.9-5.3-11.8-.7-1.7-1.5-3.6-2.4-5.2 2.1-.6 3.4-1 5.5-1.3zM82 27.9c1 .3 3.6 1.7 4.5 2.2-.2.7-.3 1.4-.5 2.1-.6 3.8-1.6 7.6-2.1 11.4-.1.4.3 1.1.7 1.4 1.3 1.1 2.5-.3 3.4-1.1 2.2-2.1 5.1-4.1 7.2-6.4 1 1.3 1.7 2.2 2.6 3.6-1.3 1-2.7 2.4-3.9 3.6l-6 5.7c-1.1 1-2.5 2.5-3.7 3.3-2.9 2-6.7-1.1-6.5-4 .2-2.3.9-5.2 1.4-7.4.9-4.8 1.9-9.6 2.9-14.4zM103.4 56.5c.4.4.3 3.5.4 4.2-2.8.2-6 .9-8.8 1.1-.7.1-2.2.2-2.6.9-.5.6-.5 1.8.3 2.3 3.1 2 6.4 4.2 9.6 6.1-.4.8-1.2 3.2-1.6 4.2-.8-.6-3.2-2-4.2-2.5l-7.4-4.4c-1.5-.9-3-1.7-4.4-2.8-2.5-2-1.9-6.5 1.4-7.4.9-.2 1.7-.3 2.6-.4 4.9-.4 9.8-1 14.7-1.3zM77.3 67.4c.8-.1 1.6 0 2.4.3.6.3 1.1.7 1.4 1.2.8 1.2 2.9 6.3 3.6 8 1.7 3.9 3.8 8.2 5.3 12.1l-4.1 2.8c-.6-1.7-5.2-12.4-6.3-13.4-.2-.2-.5-.3-.9-.3-.7 0-1.2.6-1.6 1.1-.4.7-1.1 5-1.3 6.1l-2 10.8c-1.9.3-3.8.4-5.7.5.6-2.2 1-4.9 1.5-7.1l2.3-11.4c.4-2.1.8-4.2 1.2-6.3.5-2.5 1.5-3.9 4.2-4.4z';
const mark = '<svg class="chat-mark" viewBox="30 23 76 76" aria-hidden="true"><path d="' + MARK + '"/></svg>';
export const menubar = (open = '') => '<div class="chat-menubar" role="menubar">' + ['파일', '편집', '보기', '설정', '도움말'].map((t) => '<button type="button" class="chat-menubar__item" role="menuitem" aria-haspopup="menu" aria-expanded="' + (t === open) + '">' + t + '</button>').join('') + '</div>';
export const header = (settings = false) => '<header class="chat-header">' + mark + '<div class="chat-header__name"><b>Assistance</b><span>사내 LLM · 모델 이름</span></div>' + iconBtn('pen', '새 대화') + iconBtn('gear', '설정', ' aria-pressed="' + settings + '"') + '</header>';
const MENUS = {
  파일: [['새 대화'], ['파일 PDF 내보내기'], ['파일 첨부…'], 0, ['종료']],
  편집: [['실행 취소', 'Ctrl+Z', 1], ['다시 실행', 'Ctrl+Y', 1], 0, ['잘라내기', 'Ctrl+X', 1], ['복사', 'Ctrl+C', 1], ['붙여넣기', 'Ctrl+V'], ['모두 선택', 'Ctrl+A']],
  보기: [['대화 확대', 'Ctrl++'], ['대화 축소', 'Ctrl+-'], ['기본 배율 (100%)', 'Ctrl+0'], 0, ['설정 패널 표시']],
  설정: [['LLM 및 MCP 설정…']],
  도움말: [['MCP 도움말'], ['단축키']],
  '유사 부품': [['3D 보기'], ['기준 부품과 비교'], 0, ['도면 상세 보기']],
};
export const menu = (name) => '<div class="chat-menu" role="menu" aria-label="' + name + '">' + MENUS[name].map((m) => m ? '<button type="button" class="chat-menu__item" role="menuitem"' + (m[2] ? ' disabled' : '') + '>' + m[0] + (m[1] ? '<span class="chat-menu__key">' + m[1] + '</span>' : '') + '</button>' : '<hr class="chat-menu__line">').join('') + '</div>';
export const zoom = () => '<button type="button" class="zoom-control" aria-haspopup="true" aria-expanded="false" aria-label="글자 크기 100%">100%' + svg(I.down) + '</button>';
export const zoomMenu = () => '<div class="zoom-menu" role="group" aria-label="글자 크기">' + iconBtn('minus', '축소') + '<output>100%</output>' + iconBtn('plus', '확대') + '<button type="button" class="btn btn--secondary btn--transparent btn--sm">재설정</button></div>';
export const divider = () => '<div class="sb-llm-split"><div class="chat-scroll" tabindex="0" role="region" aria-label="대화">' + ('<p>대화 내용</p>').repeat(9) + '</div><div class="splitter" role="separator" aria-orientation="vertical" aria-label="설정 패널 폭" tabindex="0"></div><div class="chat-scroll" tabindex="0" role="region" aria-label="설정 패널">' + ('<p>설정 패널</p>').repeat(9) + '</div></div>';

export const scrollArea = () => '<div class="sb-llm-split"><div class="chat-scroll" tabindex="0" role="region" aria-label="대화">' + ('<p>대화 내용</p>').repeat(9) + '</div></div>';

// ── 첫 화면 ──
export const welcome = () => '<div class="chat-welcome">' + mark + '<h2>무엇을 도와드릴까요?</h2><p>문서 · 부품 · 도면 일을 물어보세요</p></div>';
export const suggest = () => '<ul class="chat-suggest">' + [['file', '문서 목록 보여줘'], ['gear', '부품 번호로 유사 부품 찾기'], ['drawing', '도면 목록 보여줘'], ['swap', '설계 변경 요청 목록 보여줘']].map(([i, t]) => '<li><button type="button" class="chat-suggest__item">' + svg(I[i]) + t + '</button></li>').join('') + '</ul>';

// ── 알림 ──
export const inlineNotice = (action = true) => '<div class="chat-inline-notice" role="status">' + svg(I.info) + '<p>' + (action ? 'MCP 서버에 연결되지 않았어요.' : '이미지(PNG, JPEG, GIF, BMP, TIFF, WebP), PDF, STEP, IGES, DWG, DXF, Creo 파일을 첨부할 수 있습니다.') + '</p>' + (action ? strong('연결 설정') : '') + iconBtn('x', '알림 닫기') + '</div>';
export const errorCard = () => '<section class="chat-error" role="alert"><b>답변을 끝까지 만들지 못했습니다.</b><p>LLM 설정을 확인하세요.</p><div class="chat-error__actions">' + strong('연결 설정') + btn('다시 시도', 'secondary btn--outlined', 'redo') + '</div></section>';
export const notice = (stopped = false) => stopped ? '<p class="chat-notice chat-notice--stopped" role="status">답변이 중지되었습니다</p>' : '<p class="chat-notice" role="status">저장된 대화를 불러왔습니다. (2026-12-24 16:50)</p>';
export const disclaimer = () => '<p class="chat-disclaimer">Assistance는 실수할 수 있어요. 중요한 정보는 확인하세요.</p>';

// ── 첨부 ──
const fileCard = (name, info, actions) => '<div class="chat-attachment"><span class="chat-attachment__icon">' + fileIcon(name) + '</span><span class="chat-attachment__text"><b>' + name + '</b><span>' + info + '</span></span>' + actions + '</div>';
export const attachFile = () => fileCard('시험 성적서.pdf', '242KB · 3쪽', small('열기', 'folder') + iconBtn('x', '첨부 빼기'));
export const attachImage = () => '<div class="chat-attachment chat-attachment--image">' + iconBtn('x', '첨부 빼기') + preview + '</div>';
const sent = (media, t) => '<div class="chat-message">' + media + '<p class="chat-message__text">' + t + '</p></div>';
const media = '<span class="chat-preview chat-message__media" role="img" aria-label="보낸 그림">' + svg(I.box) + '</span>';
export const sentImage = () => sent(media, '이 그림에 있는 부품 찾아줘');
export const sentFile = () => sent(fileCard('시험 성적서.pdf', '242KB · 3쪽', small('열기', 'folder')), '성적서 요약해줘');

// ── 답변에 딸린 것 ──
export const choices = () => '<div class="chat-choices" role="group" aria-label="확인할 프로젝트"><span>눌러서 선택</span>' + ['브레이크 캘리퍼 경량화 개발', '모터 마운트 진동 개선', '방열판 구조 변경'].map((t) => '<button type="button" class="chat-choice">' + t + '</button>').join('') + '</div>';
export const follow = () => '<div class="chat-follow" role="group" aria-label="후속 질문">' + ['승인된 문서만 보여줘', '최근에 수정한 순서로 보여줘'].map((t) => '<button type="button" class="chat-follow__item">' + t + '</button>').join('') + '</div>';
export const answerText = (t, extra = '') => '<article class="chat-answer"><div class="chat-answer__body"><p>' + t + '</p>' + extra + '</div></article>';
const values = (rows) => '<dl class="chat-values">' + rows.map(([l, v, cls]) => '<div' + (cls ? ' class="' + cls + '"' : '') + '><dt>' + l + '</dt><dd>' + v + '</dd></div>').join('') + '</dl>';
export const done = () => '<article class="chat-answer chat-done"><h3 class="chat-done__title">' + svg(I.ok) + '문서를 삭제했습니다</h3>' + values([['문서', '0000000261 (시험 성적서)']]) + '</article>';
export const jump = () => '<button type="button" class="chat-jump" aria-label="맨 아래로">' + svg(I.end) + '</button>';

// ── 답변 속 표 ──
const DOCS = [['0000000261', '시험 성적서.pdf', '2026-12-01', 'A.1'], ['0000000301', '설정 안내서.pptx', '2026-12-09', 'A.1'], ['0000000382', '부품 목록.xlsx', '2026-12-15', 'A.2']];
const idLink = (t) => '<a href="#" class="grid-custom-rows-link">' + t + '</a>';
const file = (name, after = '') => '<span class="chat-file">' + fileIcon(name) + name + after + '</span>';
const table = (head, rows, attrs = []) => '<div class="list"><table class="grid-table grid-table--message"><thead><tr>' + head.map((h) => '<th scope="col">' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map((r, i) => '<tr' + (attrs[i] || '') + '>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const panel = (title, body, { right = '', tools = '', foot = '' } = {}) => '<section class="table-panel chat-panel"><header class="table-panel__head"><h3 class="table-panel__title">' + title + '</h3>' + (right ? '<div class="table-panel__actions">' + right + '</div>' : '') + '</header>' +
  (tools ? '<div class="table-panel__toolbar">' + tools + '</div>' : '') + body + (foot ? '<footer class="table-panel__footer">' + foot + '</footer>' : '') + '</section>';
const empty = (t) => '<p class="chat-panel__empty">' + t + '</p>';
const docRows = DOCS.map(([no, name, date, ver]) => [idLink(no), file(name), date, ver]);
const DOC_HEAD = ['번호', '이름', '수정일', '버전'];
const two = (a, b) => '<span class="chat-two"><a href="#">' + a + '</a><span>' + b + '</span></span>';
export const docPanel = () => panel('문서 목록 (24건)', table(DOC_HEAD, docRows), { foot: '전체 24건 중 3건' + small('모두 보기', 'max') });
export const taskPanel = () => panel('태스크 목록 (3건)', table(['태스크명', '담당자', '상태', '계획 시작일'], [['1. 개념 설계', '김도윤', '진행 중', '2026-10-26'], ['1.1 핵심 기술 정의', '김도윤', '완료', '2026-10-26'], ['1.2 주요 모듈 구성안', '이서연', '지연', '2026-11-09']]),
  { tools: btn('간트차트 열기', 'secondary btn--outlined', 'gantt') + btn('브라우저에서 열기') + '완료 1건 · 지연 1건', foot: '총 3건' });
export const shapePanel = () => panel('형상 목록 (2건)', table(['형상', '부품명', '외곽 치수', '부피'], [['브래킷', 'BRK-20417.PRT'], ['브래킷 커버', 'BRK-20418.PRT']].map(([n, no]) => [preview, two(n, no), '120 x 40 x 8', '0.06'])));
export const textPanel = () => panel('월별 설계 변경 건수', table(['월', '건수'], [['8월', '7'], ['9월', '5'], ['10월', '4']]), { right: exportBtn('Excel', 'a.xlsx') });
export const emptyPanel = () => panel('문서 목록 (0건)', empty('찾은 항목 없음'));
export const relatedPanel = () => panel('관련 문서 (1건)', table(['번호', '이름', '버전', '<span class="sr-only">연결 해제</span>'], [[...docRows[0].filter((_, i) => i !== 2), '<a href="#" class="grid-link" role="button" aria-label="0000000261 연결 해제">연결 해제</a>']]), { right: small('문서 연결', 'link') });
export const relatedEmpty = () => panel('관련 도면 (0건)', empty('연결된 항목 없음'));

// 트리: [이름, 종류, 아래 항목, 고름]
const tree = (nodes, root = '', label = '') => '<ul ' + (root ? 'class="' + root + '" role="tree" aria-label="' + label + '"' : 'role="group"') + '>' + nodes.map(([name, kind, kids, on]) => '<li role="treeitem"' + (kids ? ' aria-expanded="true"' : '') + (root.includes('pick') || on !== undefined ? ' aria-selected="' + !!on + '"' : '') + '><span class="chat-tree__row">' + (kids ? svg(I.down) : '') + '<span class="chat-tree__name">' + name + (kind ? '<small>' + kind + '</small>' : '') + '</span></span>' + (kids ? tree(kids) : '') + '</li>').join('') + '</ul>';
const FOLDER = (on) => [['Default', '', [['Document', '', [['기술문서', '', null, on && false], ['품질문서', '', null, on && false]], on], ['Drawing_PART', '', null, on && false]]]];
export const folderPanel = () => panel('작업폴더 목록', tree(FOLDER(), 'chat-tree', '작업폴더'));
export const modelTree = () => panel('모델 트리', tree([['BRACKET_ASSY.ASM', '어셈블리', [['BRACKET.PRT', '부품', [['돌출 1', '피처'], ['구멍 1', '피처']]], ['COVER.PRT', '부품'], ['BOLT_M6.PRT', '부품']]]], 'chat-tree', '모델 트리'), { right: small('트리 복사', 'copy') });

// 포인트 차트: 같은 상자에서 차트와 표를 바꿔 봄
const POINTS = [[10, 5], [24, 12], [38, 9], [52, 20]];
export const pointPanel = (chart = true) => {
  const px = (x) => 32 + (x - 5) / 50 * 360, py = (y) => 172 - (y - 4) / 17 * 164;
  const toggle = '<div class="chat-view" role="group" aria-label="보기">' + [['bars', '차트로 보기', chart], ['grid', '표로 보기', !chart]].map(([i, l, on]) => '<button type="button" aria-label="' + l + '" aria-pressed="' + on + '">' + svg(I[i], 2) + '</button>').join('') + '</div>';
  const plot = '<figure class="chat-chart"><span>X별 Y</span><svg viewBox="0 0 400 196" role="img" aria-label="X와 Y 좌표 네 개를 찍은 차트">' +
    [5, 10, 15, 20].map((y) => '<line x1="32" x2="392" y1="' + py(y).toFixed(1) + '" y2="' + py(y).toFixed(1) + '"/><text x="0" y="' + (py(y) + 4).toFixed(1) + '">' + y + '</text>').join('') +
    [20, 40].map((x) => '<line x1="' + px(x) + '" x2="' + px(x) + '" y1="4" y2="176"/><text x="' + px(x) + '" y="192" text-anchor="middle">' + x + '</text>').join('') +
    POINTS.map(([x, y]) => '<circle cx="' + px(x).toFixed(1) + '" cy="' + py(y).toFixed(1) + '" r="4"/>').join('') + '</svg><figcaption><i class="chat-chart__key"></i>포인트 (4개)</figcaption></figure>';
  return panel('포인트 위치 (X-Y 평면)', chart ? plot : table(['ID', 'X', 'Y'], POINTS.map((p, i) => [i + 1, ...p])), { right: toggle + (chart ? exportBtn('PowerPoint', 'a.pptx') : exportBtn('Excel', 'a.xlsx')) });
};

// ── 상세 카드 ──
const move = (path) => path + link('위치 변경');
const DETAIL = {
  part: ['부품 · KR-PT-00130', '브래킷 어셈블리', '', [['버전', 'A.2 (Design)'], ['수정일', '2026-12-14 02:00'], ['폴더 위치', move('/Default/Drawing_PART'), 'is-wide is-last']]],
  document: ['문서 · 0000000261', '시험 성적서', btn('문서 삭제', 'destructive btn--outlined', 'trash'), [['버전', 'A.1'], ['수정일', '2026-12-14 02:00'], ['폴더 위치', move('/Default/Document'), 'is-wide is-last']]],
  drawing: ['도면 · BRK-20417.DRW', '브래킷 조립도', preview, [['버전', 'A.1'], ['수정일', '2026-12-14 02:00'], ['폴더 위치', move('/Default/Drawing'), 'is-wide is-last']]],
  cad: ['파트 · BRK-20417.PRT', '브래킷', small('유사부품') + preview, [['버전', 'A.1'], ['CAD 유형', 'CADCOMPONENT'], ['수정일', '2026-12-14 02:00', 'is-last'], ['폴더 위치', '/Default/Drawing', 'is-last']]],
  ecr: ['ECR · ECR-0003', '두께 변경 요청', '', [['설명', '두께 2에서 3으로', 'is-wide is-last']]],
  ecn: ['ECN · ECN-0007', '두께 변경 적용', '', [['버전', 'A'], ['분류', '설계'], ['복잡도', '보통'], ['필요일', '2026-12-30'], ['설명', '두께 3 적용', 'is-wide is-last']]],
  project: ['프로젝트 · PJT-2026-014', '브레이크 캘리퍼 경량화 개발', btn('간트차트 열기', 'secondary btn--outlined', 'gantt'), [['상태', '지연'], ['PM', '김도윤'], ['계획 시작일', '2026-07-01'], ['계획 종료일', '2026-12-18'], ['진척률', '58%', 'is-last'], ['기간[업무일]', '170[120]', 'is-last']]],
  task: ['태스크 · PJT-2026-014', '주요 모듈 구성안', '<span class="chat-detail__state">진행 중</span>', [['프로젝트명', '브레이크 캘리퍼 경량화 개발'], ['PM', '김도윤'], ['담당자', '이서연'], ['기간(공수)', '-'], ['계획 시작일', '2026-11-09'], ['계획 종료일', '2026-12-04'], ['실제 시작일', '-', 'is-last'], ['진척률 (실제/계획)', '80% / 100%', 'is-last']]],
};
export const detail = (type) => { const [cap, title, right, rows] = DETAIL[type]; return '<section class="chat-detail"><header class="chat-detail__head"><div class="chat-detail__title"><span>' + cap + '</span><h3>' + title + '</h3></div>' + right + '</header>' + values(rows) + '</section>'; };
export const pick = (label, on, kind = '') => '<button type="button" class="filter-chip' + (kind ? ' filter-chip--' + kind : '') + '" aria-pressed="' + !!on + '">' + (kind ? '<i aria-hidden="true"></i>' : '') + label + '</button>';
export const similar = () => '<section class="chat-similar"><h3>유사 부품</h3><div class="chat-similar__base">' + preview + '<span class="chat-two"><b><span class="chat-similar__tag">기준</span>BRK-20417.PRT</b><span>버전 A.1 · 유사 부품 3건</span></span>' + pick('크기 포함', true) + pick('형상만') + '</div>' +
  '<ol class="chat-similar__list">' + [['브래킷 커버', 'BRK-20418.PRT', '97%'], ['모터 브래킷', 'BRK-20533.PRT', '91%'], ['센서 고정판', 'BRK-20611.PRT', '84%']].map(([n, no, s]) => '<li>' + preview + two(n, no) + '<span class="chat-similar__score" aria-label="유사도 ' + s + '">' + s + '</span>' + small('3D 보기') + small('비교') + '</li>').join('') + '</ol></section>';

// ── 창 ── 문서에는 늘 열린 모습으로 그려 aria-modal 을 뺌. 실제로 여닫을 때는 .modal 로 감쌈
const dialog = (kind, title, body, foot, sub = '') => '<div class="modal__dialog chat-dialog chat-dialog--' + kind + '" role="dialog" aria-label="' + title + '"><header class="chat-dialog__head"><h2>' + title + '</h2>' + (sub ? '<span>' + sub + '</span>' : '') + iconBtn('x', '닫기', ' data-modal-close="cancel"') + '</header>' +
  '<div class="chat-dialog__body">' + body + '</div>' + (foot ? '<footer class="chat-dialog__foot">' + foot + '</footer>' : '') + '</div>';
const ASK = {
  new: ['지금 대화를 지우고 새로 시작할까요?', '지운 대화는 되돌릴 수 없습니다.', () => text('취소') + strong('새로 시작')],
  delete: ['문서를 삭제할까요?', '0000000261 시험 성적서.pdf 문서를 삭제합니다. 삭제한 문서는 되돌릴 수 없습니다.', () => text('취소') + btn('삭제', 'destructive btn--filled')],
  busy: ['다른 작업은 끝난 뒤에 할 수 있습니다', '답변을 만드는 동안에는 이 일을 할 수 없습니다.', () => primary('확인')],
};
export const askDialog = (type) => dialog('ask', ASK[type][0], '<p>' + ASK[type][1] + '</p>', ASK[type][2]());
export const approveDialog = () => dialog('ask', '이 작업을 실행할까요?', '<div class="chat-request"><b>문서 목록 조회</b><dl><dt>이름</dt><dd>브래킷</dd><dt>상태</dt><dd>승인</dd></dl></div><p>' + link('자세히 보기') + '</p><p class="chat-dialog__caution">「이후 자동 승인」을 누르면 이 MCP 서버의 도구를 묻지 않고 실행합니다. 생성, 수정, 삭제 도구도 포함됩니다.</p>', text('거절') + btn('이후 자동 승인') + primary('이번만 승인'));
let seq = 0;
export const linkDialog = (state = 'ok') => {
  const name = 'chat-link-' + (++seq);
  const rows = DOCS.map(([no, f, date, ver], i) => ['<label class="radio"><input type="radio" name="' + name + '" aria-label="' + f + ' 선택"' + (i === 0 ? ' checked' : i === 1 ? ' disabled' : '') + '><span class="radio__mark"></span></label>', no, file(f, i === 1 ? ' · 연결됨' : ''), date, ver]);
  const body = { ok: () => table(['<span class="sr-only">선택</span>', ...DOC_HEAD], rows, [' class="is-selected" aria-selected="true"', ' aria-disabled="true"']),
    loading: () => '<div class="chat-dialog__wait" role="status"><span class="loading loading--inline"><span class="spinner spinner--sm" aria-hidden="true"></span><span class="loading__text">문서 목록을 불러오는 중</span></span></div>',
    error: () => '<div class="chat-dialog__wait" role="alert"><b>문서 목록을 불러오지 못했습니다</b><span>Windchill에서 목록을 받지 못했습니다. 잠시 뒤 다시 시도하세요.</span>' + btn('다시 시도') + link('오류 내용 보기') + '</div>' }[state]();
  return dialog('link', '문서 연결', body, '<span>' + (state === 'ok' ? 1 : 0) + '개 선택됨</span>' + text('취소') + primary('연결', state === 'ok' ? '' : ' disabled'), '부품 KR-PT-00130 · 브래킷 어셈블리');
};
export const folderDialog = () => dialog('folder', '폴더 이동', tree(FOLDER(true), 'chat-tree chat-tree--pick', '옮길 폴더'), '<span>1개 선택됨</span>' + text('취소') + primary('확인'), '문서 0000000261 · 시험 성적서');
export const listDialog = () => dialog('list', '문서 목록 (24건)', table(DOC_HEAD, docRows), '<span>총 24건</span>', '검색 위치: /Default/Document');
export const keysDialog = () => dialog('keys', '키보드 단축키', '<dl class="chat-keys">' + [['보내기', 'Enter'], ['줄바꿈', 'Shift', 'Enter'], ['붙여넣기', 'Ctrl', 'V'], ['대화 확대', 'Ctrl', '+'], ['대화 축소', 'Ctrl', '-'], ['기본 배율', 'Ctrl', '0']].map(([l, ...k]) => '<div><dt>' + l + '</dt><dd>' + k.map((t) => '<kbd>' + t + '</kbd>').join('+') + '</dd></div>').join('') + '</dl>', primary('확인'));
export const helpDialog = () => dialog('help', 'MCP 도움말', '<div class="chat-tabs" role="tablist" aria-label="MCP 서버">' + ['Creo MCP', '작업공간 MCP', 'Windchill MCP'].map((t, i) => '<button type="button" role="tab" aria-selected="' + !i + '">' + t + '</button>').join('') + '</div><dl class="chat-tools-help">' +
  [['model_info', '현재 Creo 모델 정보와 미리보기 이미지를 함께 표시합니다.'], ['new_part', '지정한 이름으로 새 Part를 만듭니다.', 'model_name: 생성할 모델 이름'], ['model_save', '현재 열려 있는 모델을 저장합니다.']].map(([n, d, a]) => '<dt>' + n + '</dt><dd>' + d + '</dd>' + (a ? '<dd>Args: ' + a + '</dd>' : '')).join('') + '</dl>');

// ── 설정 패널 ──
const field = (label, value, { select = false, browse = false, password = false } = {}) => { const id = 'chat-set-' + (++seq); return '<div class="chat-setting__field"><label for="' + id + '">' + label + '</label><div>' + (select ? '<select class="select" id="' + id + '"><option>' + value + '</option></select>' : '<input class="input" id="' + id + '" type="' + (password ? 'password' : 'text') + '" value="' + value + '">') + (browse ? btn('찾아보기') : '') + '</div></div>'; };
export const llmCard = (external = false) => '<section class="chat-setting"><h3>LLM 서비스</h3>' + field('서비스', external ? 'OpenAI (ChatGPT 모델)' : '사내 LLM', { select: true }) +
  (external ? '<p class="chat-setting__warning">외부 서비스를 선택하면 대화 내용이 회사 밖으로 전송됩니다.</p>' : '') +
  field('API 기본 주소', external ? 'https://api.example.com/v1' : 'http://llm.example.local/v1') + field(external ? 'API 키 (필수)' : 'API 키 (서버에서 요구하는 경우)', '', { password: true }) + field('모델 ID', external ? '외부 모델 이름' : '모델 이름', { select: true }) + btn('모델 목록 불러오기') +
  '<div class="chat-setting__pair">' + field('컨텍스트 (토큰)', external ? '128000' : '8192') + field('최대 출력 (토큰)', external ? '4096' : '2048') + '</div><div class="chat-setting__row">' + btn('연결 테스트') + primary('설정 저장') + '</div>' + (external ? '<p role="status">연결 성공 · 1.2초</p>' : '') + '</section>';
const TOOLS = [['model_info', '현재 모델 정보를 봅니다.'], ['new_part', '새 Part를 만듭니다.'], ['model_save', '모델을 저장합니다.']];
export const toolList = () => '<ul class="chat-tool-list">' + TOOLS.map(([n, d]) => '<li><b>' + n + '</b><span>' + d + '</span></li>').join('') + '</ul>';
const fold = (title, body, open = true) => '<details class="chat-fold"' + (open ? ' open' : '') + '><summary>' + svg(I.down) + title + '</summary><div class="chat-fold__body">' + body + '</div></details>';
export const mcpCard = (kind = 'local') => {
  const on = kind === 'connected', remote = kind === 'remote', name = 'chat-mcp-' + (++seq);
  const method = '<div class="chat-setting__method" role="radiogroup" aria-label="연결 방식">' + [['로컬 Python (stdio)', !remote], ['원격 Streamable HTTP', remote]].map(([l, c]) => '<label class="radio"><input type="radio" name="' + name + '"' + (c ? ' checked' : '') + '><span class="radio__mark"></span>' + l + '</label>').join('') + '</div>';
  const info = method + (remote ? field('MCP 서버 주소', 'http://mcp.example.local/mcp') + field('인증 토큰 (선택, Bearer)', '', { password: true })
    : field('Python 실행 파일', 'C:\\mcp\\python.exe', { browse: true }) + field('MCP 스크립트 (.py)', 'C:\\mcp\\creo_mcp.py', { browse: true }) + field('추가 인수 (선택)', '') + '<p class="chat-setting__help">서버를 실행할 Python과 스크립트를 선택하세요.</p>') +
    '<label class="checkbox"><input type="checkbox" checked>앱 시작 시 마지막 MCP 서버에 자동 연결</label>';
  return '<section class="chat-setting chat-server"><div class="chat-setting__row chat-status--' + (on ? 'on' : 'off') + '"><i class="chat-status__dot" aria-hidden="true"></i><span class="chat-server__name">' + (remote ? 'Windchill MCP' : 'Creo MCP') + '</span>' + (on ? btn('연결 해제') : primary('연결')) + '</div>' +
    '<div class="chat-setting__row"><span class="chat-server__state">' + (on ? '연결됨 · 도구 3개' : '연결 안 됨') + '</span><button type="button" class="chat-server__permission" aria-haspopup="menu" aria-expanded="false">도구 권한: 매번 묻기' + svg(I.down) + '</button></div>' +
    fold('연결 정보', info, !on) + btn('연결 테스트') + (on ? '<p role="status">테스트 성공 · 로컬 Python · 도구 3개</p>' + fold('도구 목록', toolList()) : '') + '</section>';
};
export const permissionMenu = () => '<div class="chat-menu chat-menu--choice" role="menu" aria-label="도구 권한"><p class="chat-menu__label">도구 권한</p>' + [['hand', '매번 묻기', '도구를 실행하기 전에 승인 창을 띄웁니다.', true], ['ok', '자동 승인', '이 서버의 도구를 묻지 않고 실행합니다.', false]].map(([i, t, d, on]) => '<button type="button" class="chat-menu__option" role="menuitemradio" aria-checked="' + on + '">' + svg(I[i]) + '<span><b>' + t + '</b><small>' + d + '</small></span>' + svg(I.check, 2) + '</button>').join('') + '</div>';
export const dataCard = () => '<section class="chat-setting"><h3>데이터</h3><p class="chat-setting__help">설정과 완료한 대화는 현재 Windows 사용자 기준으로 암호화해 저장합니다. 다른 PC나 계정으로 복사하면 읽을 수 없습니다.</p>' + btn('저장 폴더 열기') + '</section>';

// ── 간트차트 ── 막대 = [왼쪽, 위, 폭, 진척률, 종류]
const bar = (x, y, w, ratio, kind) => { const h = kind === 'group' ? 10 : 14; return '<g class="gantt-bar gantt-bar--' + kind + '"><rect class="gantt-bar__all" x="' + (x + .5) + '" y="' + (y + .5) + '" width="' + (w - 1) + '" height="' + (h - 1) + '"/>' + (ratio ? '<rect class="gantt-bar__done" x="' + x + '" y="' + y + '" width="' + Math.round(w * ratio) + '" height="' + h + '"/>' : '') + '</g>'; };
export const ganttBars = () => '<div class="sb-llm-bars">' + [['상위 태스크 · 72%', .72, 'group'], ['대기', 0, 'wait'], ['진행 중 · 45%', .45, 'progress'], ['완료', 1, 'done'], ['지연 · 80%', .8, 'late']].map(([l, r, k]) => '<span>' + l + '</span><svg width="200" height="14" role="img" aria-label="' + l + '">' + bar(0, 0, 200, r, k) + '</svg>').join('') + '</div>';
const TASKS = [['1. 개념 설계', '-', '72%', 'is-group is-late'], ['1.1 핵심 기술 정의', '김도윤', '100%', ''], ['1.2 주요 모듈 구성안', '이서연', '80%', 'is-late'], ['2. 기본 설계', '-', '28%', 'is-group'], ['2.1 프레임 구조 설계', '한지민', '45%', '']];
const timeline = () => {
  const W = 704, weeks = ['10/19', '10/26', '11/2', '11/9', '11/16', '11/23', '11/30', '12/7', '12/14'];
  return '<div class="gantt__time" tabindex="0" role="region" aria-label="기간 막대"><svg width="' + W + '" height="196" role="img" aria-label="태스크 다섯 개의 기간과 진척률"><rect class="gantt__band" width="' + W + '" height="46"/>' +
    [['2026년 10월', 6], ['2026년 11월', 150], ['2026년 12월', 480]].map(([t, x]) => '<text class="is-month" x="' + x + '" y="16">' + t + '</text>').join('') +
    weeks.map((t, i) => '<text x="' + (4 + i * 78) + '" y="38">' + t + '</text><path class="gantt__grid" d="M' + (i * 78 + .5) + ' 46V196"/>').join('') +
    '<path class="gantt__grid gantt__grid--head" d="M0 45.5H' + W + '"/>' + [1, 2, 3, 4, 5].map((i) => '<path class="gantt__grid" d="M0 ' + (45.5 + i * 30) + 'H' + W + '"/>').join('') +
    bar(77, 56, 570, .83, 'group') + bar(77, 84, 209, 1, 'done') + '<text x="298" y="96">10/26 ~ 11/13</text>' + bar(231, 114, 286, .8, 'late') + '<text class="is-late" x="536" y="126">23일 지연</text>' + bar(539, 146, 150, .28, 'group') + bar(539, 174, 150, .45, 'progress') +
    '<path class="gantt__link" d="M286 91.5H292.5V106.5H222.5V121.5H230M226 118l4 3.5-4 3.5M517 121.5H528.5V181.5H538M534 178l4 3.5-4 3.5"/></svg></div>';
};
export const ganttHead = () => '<header class="gantt__head"><div><h2>브레이크 캘리퍼 경량화 개발</h2><p><span>2026-10-26 ~ 2027-02-19</span><span>평균 진척률 58% · 태스크 5건</span></p></div>' + btn('엑셀 저장') + '</header>';
export const ganttTools = () => '<div class="gantt__tools"><div class="gantt__group" role="group" aria-label="눈금"><span>눈금</span>' + pick('일') + pick('주', true) + pick('월') + '</div><div class="gantt__group" role="group" aria-label="상태"><span>상태</span>' + pick('전체', true) + pick('지연 1', false, 'late') + pick('진행 중 2', false, 'progress') + pick('완료 1', false, 'done') + '</div>' + pick('선후행 연결선', true) + '<input type="search" class="input" aria-label="태스크 검색" placeholder="태스크명 · 담당자 검색"></div>';
export const ganttMain = () => '<div class="gantt__main"><table class="gantt__tasks"><thead><tr><th scope="col">태스크명</th><th scope="col">담당자</th><th scope="col">진척</th></tr></thead><tbody>' + TASKS.map(([n, who, p, cls]) => '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + n + '</td><td>' + who + '</td><td>' + p + '</td></tr>').join('') + '</tbody></table><div class="splitter" role="separator" aria-orientation="vertical" aria-label="표 폭" tabindex="0"></div>' + timeline() + '</div>';
const key = (label, kind, ratio = 0) => '<span><svg viewBox="0 0 16 12" aria-hidden="true">' + (kind === 'group' ? '<rect class="gantt-bar__' + (ratio ? 'done' : 'all') + '" y="' + (ratio ? 4 : 2) + '" width="16" height="' + (ratio ? 4 : 8) + '"/>' : '<rect class="gantt-bar__all" x=".5" y=".5" width="15" height="11"/>') + '</svg>' + label + '</span>';
export const ganttLegend = () => '<footer class="gantt__legend">' + [['대기', 'wait'], ['진행 중', 'progress'], ['완료', 'done'], ['지연', 'late'], ['상위 태스크', 'group'], ['실적', 'group', 1]].map(([l, k, r]) => key(l, k, r).replace('<svg ', '<svg class="gantt-bar--' + k + '" ')).join('') + '<span>행이나 막대를 누르면 대화에 태스크 상세가 열립니다.</span></footer>';
export const gantt = (...parts) => '<section class="gantt" aria-label="간트차트">' + parts.join('') + '</section>';
