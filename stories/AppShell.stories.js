// Navigation/App Shell: 문서 화면은 AppShell.mdx. 모든 업무 화면이 함께 쓰는 레이아웃: GNB · LNB(레일 · 서브 패널) · 페이지 헤더 · 푸터
// LNB 레일(.main-menu) · 서브 메뉴(.ui-submenu) 마크업은 제품 마크업 그대로, 값만 DS 토큰
import { matrix } from './_matrix.js';
import { enablePseudo } from './_pseudo.js';
import { folderIcon } from './_fileicon.js';
import { doDont } from './_dodont.js';
import { lnbMask, lnbSvg, lnbLogo, lnbColor } from './_lnbicons.js';

const svg = (d, s = 16) => '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const I = {
  prev: '<path d="M15 6l-6 6 6 6"/>', next: '<path d="M9 6l6 6-6 6"/>',
  user: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18.5a6 6 0 0 1 11 0"/>',
  logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>', down: '<path d="M6 9l6 6 6-6"/>', search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  star: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z"/>',
};

const history = (x = '') =>
  '<div class="nav-history"><button type="button" class="nav-history-btn' + x + '" aria-label="뒤로">' + svg(I.prev, 14) + '</button>' +
  '<button type="button" class="nav-history-btn" aria-label="앞으로">' + svg(I.next, 14) + '</button></div>';
const crumbs = (list) => '<div class="breadcrumb">' + list.map((c, i) => i < list.length - 1 ? '<span>' + c + '</span><span aria-hidden="true">&gt;</span>' : '<span class="crumb-current" aria-current="page">' + c + '</span>').join('') + '</div>';
const count = (title, n) => '<div class="menu-container"><button type="button" class="menu-toggle" aria-haspopup="true" aria-expanded="false"><span class="title">' + title + '</span><span class="count">' + n + '</span></button></div>';
// 사용자 메뉴 버튼 = 사용자 아이콘 24(Figma GNB/Top bar › user: 원 없는 사람 윤곽)만, 이름 없음. 누르면 사용자 메뉴(화면 모드 · 로그아웃 포함)가 펼쳐짐
const userBtn = (x = '') => '<div class="menu-container"><button type="button" class="menu-toggle' + x + '" aria-label="사용자 메뉴" aria-haspopup="true" aria-expanded="false">' + lnbSvg('user', 24) + '</button></div>';
const actions = (a = 2, b = 0) => '<div class="header-actions">' + userBtn() + count('결재업무', a) + count('활동업무', b) + '</div>';   // GNB 오른쪽 = 사용자 아이콘 · 결재업무 · 활동업무

const gnb = ({ list = ['Home', '문서 관리', '문서 검색'], a = 2, b = 0 } = {}) =>
  '<header class="gnb"><div style="display:flex;align-items:center">' + history() + crumbs(list) + '</div>' + actions(a, b) + '</header>';
// 로고형 GNB: LNB 레일이 없는 화면 틀에서 GNB 왼쪽에 로고. 세 가지:
//   워드마크 = 제품 이름이 든 로고 그림 한 장(.brand-logo) + 버전: 기존 시스템 상단 바(로고 그림 + 버전 + 뒤로 · 앞으로)와 같은 구성
//   심볼 + 텍스트 = 마크 + 제품 이름 글자 + 버전: 로고 그림이 마크뿐인 제품. 글자 마크(.logo-mark)를 쓰는 제품도 같은 자리
//   심볼 = 마크만, 제품 이름은 마크의 이름(aria-label): GNB 왼쪽 자리가 좁을 때(DS 제안, 기존 시스템에 없음)
// 워드마크 예시 그림 = 가상 제품 「Enterprise PLM」의 마크 + 글자를 한 장으로 그린 것(실제 회사 로고 아님)
const wordmark = () => '<svg class="ci-mark brand-logo" width="168" height="28" viewBox="0 0 168 28" role="img" aria-label="Enterprise PLM">' +
  '<g transform="scale(.8235)">' + lnbLogo('', '').replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g>' +
  '<text x="36" y="19.5" font-size="15" font-weight="700" letter-spacing=".4" style="fill:var(--color-text-gnb);font-family:var(--font-family-accent)">Enterprise</text>' +
  '<text x="121" y="19.5" font-size="15" font-weight="700" letter-spacing=".4" style="fill:var(--color-text-gnb);font-family:var(--font-family-accent)">PLM</text></svg>';
const LOGO = {
  wordmark: () => wordmark() + '<span class="logo-version">v1.0</span>',
  symbolText: () => lnbLogo('', 'brand-logo') + '<span class="logo-text">Enterprise PLM</span><span class="logo-version">v1.0</span>',
  symbol: () => lnbLogo('Enterprise PLM', 'brand-logo'),
};
const gnbLogo = (kind = 'symbolText') =>
  '<header class="gnb"><div class="logo-container">' + LOGO[kind]() + '</div>' + actions(3, 1) + '</header>';
const frame = (h, w = '100%') => '<div style="max-width:' + w + ';border:1px solid var(--color-border-base);border-radius:var(--radius-card);overflow:hidden">' + h + '</div>';

export default {
  title: '공통/Navigation/App Shell',
  id: 'navigation-app-shell',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs', 'device-web'],   // 쓰는 기기 = PLM 웹 (DS-ADR-055), 메뉴에는 문서 한 장만, 문서는 AppShell.mdx
  parameters: { docs: { source: { language: 'html' } } },
};

// ── 예시 ──
export const 상단_바 = { parameters: { docs: { source: { code: gnb() } } }, render: () => frame(gnb()) };
export const 상단_바_로고 = { parameters: { docs: { source: { code: gnbLogo() } } }, render: () => frame(gnbLogo()) };
export const 상단_바_워드마크 = { parameters: { docs: { source: { code: gnbLogo('wordmark') } } }, render: () => frame(gnbLogo('wordmark')) };
export const 상단_바_심볼 = { parameters: { docs: { source: { code: gnbLogo('symbol') } } }, render: () => frame(gnbLogo('symbol')) };
export const 개수_배지 = {
  render: () => frame('<header class="gnb"><div class="header-actions">' + count('결재업무', 0) + count('결재업무', 3) + count('결재업무', 12) + count('결재업무', '99+') + '</div></header>'),
};
export const 페이지_머리 = {
  render: () => frame('<div style="padding:16px 24px;display:flow-root;background:var(--color-bg-subtle)"><div class="page-head" style="margin:0"><div class="page-title-area"><h1>문서 검색</h1>' +
    '<button type="button" class="favorite-icon" aria-label="즐겨찾기에 추가" aria-pressed="false" style="border:0;background:transparent;padding:0;display:inline-flex">' + svg(I.star, 18) + '</button></div>' +
    crumbs(['Home', '문서 관리', '문서 검색']) + '</div></div>'),
};
// 폴더 트리 = DS .tree: 단계는 --tree-level, 끝 항목도 꺾쇠 칸을 비워 둠. 폴더 아이콘 = 그림 자산(솔리드 · 라인, ./_fileicon.js)
const FOLDERS = [[0, '제품 문서', true], [1, '설계 문서', true, true], [2, '사양서'], [2, '시험 성적서'], [1, '품질 문서', false], [1, '양식']];
const tree = () => '<ul class="tree" role="tree" aria-label="문서 폴더">' + FOLDERS.map(([lv, t, open, on]) =>
  '<li class="tree__item" role="treeitem"' + (open !== undefined ? ' aria-expanded="' + open + '"' : '') + (on ? ' aria-selected="true"' : '') + ' style="--tree-level:' + lv + '">' +
  '<span class="tree__caret">' + (open !== undefined ? svg(open ? I.down : I.next, 12) : '') + '</span>' +
  folderIcon(!!open) + t + '</li>').join('') + '</ul>';
// PLM 웹 서브 패널에는 탭이 없다: 메뉴를 위에, 폴더 트리를 아래에 둔다
const PLM_MENU = '<div class="ui-submenu"><ul><li class="ui-submenu-flat"><a href="#" aria-current="page">문서 검색</a></li><li class="ui-submenu-flat"><a href="#">문서 일괄 등록</a></li></ul></div>';
const isPlmWeb = (ctx) => !ctx || !ctx.globals || !ctx.globals.brand || ctx.globals.brand === 'default';
const panelFor = (ctx) => panel('', '', 420, !isPlmWeb(ctx));
const panel = (tabX = '', cls = '', h = 360, tabs = true) =>
  '<aside class="main-sub' + cls + '" aria-label="문서 관리 메뉴" style="height:' + h + 'px">' +
  '<div class="main-sub-header"><h3>문서 관리</h3><button type="button" class="sub-close" aria-label="메뉴 닫기">' + svg(I.close, 16) + '</button></div>' +
  (tabs ? '<div class="main-sub-tabs" role="tablist"><button type="button" class="sub-tab" role="tab" aria-selected="false">메뉴</button><button type="button" class="sub-tab is-active' + tabX + '" role="tab" aria-selected="true">폴더</button></div>' : '') +
  '<div class="main-sub-content">' + (tabs ? '<div class="tree-section" style="margin-top:0;border-top:0">' : PLM_MENU + '<div class="tree-section">') + '<div class="tree-controls">' +
  '<select class="select" aria-label="제품군"><option>전체 제품군</option><option>제동 부품</option></select>' +
  '<div class="tree-search-wrap">' + svg(I.search, 12) + '<input class="tree-search-input" aria-label="폴더 검색" placeholder="폴더 검색"></div></div>' +
  tree() +
  '</div></div></aside>';
export const 보조_메뉴_패널 = { parameters: { docs: { source: { transform: (_, ctx) => panelFor(ctx) } } }, render: (_, ctx) => '<div style="display:flex">' + panelFor(ctx) + '</div>' };
export const 바닥 = { render: () => frame('<footer class="gnb-footer">© 2026 Enterprise PLM</footer>') };

// ── LNB 레일 · 서브 메뉴 ──
// 아이콘 = Figma 「LNB/Rail」 아이콘(./_lnbicons.js). mask 그림: 제품은 메뉴마다 그림 파일 경로를 --lnb-icon 에 넣음
// 사용자 메뉴 행 아이콘도 같은 mask 방식(--row-icon)
const railIcon = (d) => "url('data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>') + "')";
const railItem = (ic, t, { current = false, liX = '', aX = '', spanStyle = '', color = false } = {}) =>
  '<li class="' + liX.trim() + '"><div class="menu_icon_box"><div class="menu_icon" style="--lnb-icon:' + (color ? lnbColor(ic) : lnbMask(ic)) + '"><a href="#" class="' + aX.trim() + '" aria-label="' + t + '"' + (current ? ' aria-current="page"' : '') + '></a></div></div><span aria-hidden="true"' + (spanStyle ? ' style="' + spanStyle + '"' : '') + '>' + t + '</span></li>';
// 메뉴 이름이 길면 띄어쓰기에서 두 줄(「벤치마킹 관리」)
const rail = (cls = '', h = 520) =>
  '<aside class="main-menu' + cls + '" style="height:' + h + 'px"><a class="lnb-logo" href="#">' + lnbLogo('홈') + '</a><nav aria-label="주 메뉴"><ul>' +
  railItem('work', '업무 관리') + railItem('doc', '문서 관리', { current: true }) + railItem('drawing', '도면 관리') + railItem('part', '부품 관리') + railItem('bench', '벤치마킹 관리') +
  '</ul><ul>' + railItem('user', '관리자') + '</ul></nav></aside>';
export const 아이콘_메뉴 = { parameters: { docs: { source: { code: rail() } } }, render: () => '<div style="display:flex">' + rail() + '</div>' };

// ── LNB 시안 (DS-ADR-087): 고른 메뉴를 보이는 방식 셋. 레일 + 서브 패널을 붙여 둠 ──
// 1 떨어진 칸 = 변형 없음 · 2 이어진 칸 = .main-menu.lnb--joined · 3 어두운 틀 = .main-menu · .main-sub 둘 다 .lnb--dark
const lnbPair = (railCls, subCls) => rail(railCls, 440) + panel('', subCls, 440);
const lnbStory = (railCls, subCls) => ({ parameters: { docs: { source: { code: lnbPair(railCls, subCls) } } }, render: () => '<div style="display:flex">' + lnbPair(railCls, subCls) + '</div>' });
export const 시안_떨어진_칸 = lnbStory('', '');
// 컬러 아이콘 레일 (DS-ADR-095): .main-menu.lnb--color-icon + 메뉴마다 컬러 그림을 --lnb-icon 에
const railColor = (h = 440) =>
  '<aside class="main-menu lnb--color-icon" style="height:' + h + 'px"><a class="lnb-logo" href="#">' + lnbLogo('홈') + '</a><nav aria-label="주 메뉴"><ul>' +
  railItem('work', '업무 관리', { color: true }) + railItem('doc', '문서 관리', { current: true, color: true }) + railItem('drawing', '도면 관리', { color: true }) + railItem('part', '부품 관리', { color: true }) +
  railItem('change', '설계 변경', { color: true }) + railItem('project', '프로젝트', { color: true }) +
  '</ul><ul>' + railItem('user', '관리자', { color: true }) + railItem('sitemap', '사이트맵', { color: true }) + '</ul></nav></aside>';
export const 시안_컬러_아이콘 = { parameters: { docs: { source: { code: railColor() } } }, render: () => '<div style="display:flex">' + railColor() + panel('', '', 440) + '</div>' };

const subMenu = () =>
  '<div class="ui-submenu"><ul>' +
  '<li class="ui-submenu-flat"><a href="#" aria-current="page">문서 검색</a></li>' +
  '<li class="ui-submenu-flat"><a href="#">문서 등록</a></li>' +
  '<li class="ui-submenu-group"><div class="ui-submenu-title"><a href="#" aria-expanded="true" aria-controls="sm-cr">설계 변경<span>3</span></a></div>' +
  '<ul class="ui-submenu-list" id="sm-cr"><li><a href="#">변경 요청</a></li><li><a href="#">변경 지시</a></li><li><a href="#">변경 이력</a></li></ul></li>' +
  '<li class="ui-submenu-group"><div class="ui-submenu-title"><a href="#" aria-expanded="false" aria-controls="sm-tp">양식 관리<span>2</span></a></div>' +
  '<ul class="ui-submenu-list" id="sm-tp" hidden><li><a href="#">문서 양식</a></li><li><a href="#">결재선 양식</a></li></ul></li>' +
  '</ul></div>';
const subPanel = () =>
  '<aside class="main-sub" aria-label="문서 관리 메뉴" style="height:440px"><div class="main-sub-header"><h3>문서 관리</h3><button type="button" class="sub-close" aria-label="메뉴 닫기">' + svg(I.close, 16) + '</button></div>' +
  '<div class="main-sub-content">' + subMenu() + '</div></aside>';
export const 보조_메뉴 = { parameters: { docs: { source: { code: subMenu() } } }, render: () => '<div style="display:flex">' + subPanel() + '</div>' };

// ── 사용자 메뉴: GNB 사용자 아이콘을 누르면 열림 ──
const UM = {
  map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="16" cy="10" r="1.2"/><path d="M12 21a2 2 0 0 1 0-4h1.5a2.5 2.5 0 0 0 0-5"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
};
// 줄 아이콘 = mask 그림: 제품은 줄마다 그림 파일 경로를 --row-icon 에 넣음
const umRow = (ic, label, ctrl, x = '') => '<div class="section-title' + x + '" style="--row-icon:' + railIcon(UM[ic]) + '">' + label + ctrl + '</div>';
const umLang = (x = '') => '<div class="custom-select"><div class="selected' + x + '" role="button" tabindex="0" aria-haspopup="listbox" aria-expanded="false" aria-label="언어 설정: 한국어">한국어</div>' +
  '<ul class="options" role="listbox" aria-label="언어"><li role="option" aria-selected="true" class="active">한국어</li><li role="option" aria-selected="false">영어</li></ul></div>';
const umSwitch = (on = false, x = '') => '<button type="button" class="' + x.trim() + '" role="switch" aria-checked="' + on + '" aria-label="화면 모드"></button>';
const umDownload = (x = '') => '<button type="button" class="' + x.trim() + '" aria-label="뷰어 다운로드">다운로드</button>';
const umLogout = (x = '') => '<button type="button" class="logout-btn' + x + '">' + svg(I.logout, 17) + '로그아웃</button>';
const userMenu = ({ name = '김도윤', org = '설계1팀' } = {}) =>
  '<div class="dropdown-content-top">' +
  '<div class="section user-info"><div class="user-avatar">' + svg(I.user, 18) + '</div><div class="user-meta"><span>' + name + '</span><span class="user-org">' + org + '</span></div></div>' +
  '<div class="section">' +
  umRow('map', '사이트맵', '<a href="#" aria-label="사이트맵"></a>') +
  umRow('palette', '메뉴 색상 변경', '<button type="button" class="menu-color-toggle" aria-label="메뉴 색상 변경"></button>') +
  umRow('key', '비밀번호 변경', '<a href="#" aria-label="비밀번호 변경"></a>') +
  umRow('globe', '언어 설정', umLang()) +
  umRow('moon', '화면 모드', umSwitch()) +
  umRow('download', '뷰어 다운로드', umDownload()) +
  '</div><div class="section"><div class="logoutBtn">' + umLogout() + '</div></div></div>';
export const 사용자_메뉴 = { parameters: { docs: { source: { code: userMenu() } } }, render: () => '<div style="padding:8px">' + userMenu() + '</div>' };

export const 사용자_메뉴_상태 = {
  parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: '<!-- Hovered · Focused 는 마우스 · 키보드에 따라 CSS가 표시. 화면 모드 켬 = aria-checked="true" -->' } } },
  render: () => {
    enablePseudo();
    // 행 하나만 잘라 보여 줌: 규칙이 「로그아웃 버튼이 든 펼침」에만 걸리므로 빈 로그아웃 자리를 숨겨 둠
    // 카드 폭 안에 3열이 들어가게 패널 폭 220(제품 258)
    const box = (h) => '<div class="dropdown-content-top" style="border-radius:0;box-shadow:none;width:220px"><div class="section">' + h + '</div><div class="logoutBtn" hidden></div></div>';
    const foot = (h) => '<div class="dropdown-content-top" style="border-radius:0;box-shadow:none;width:220px"><div class="section"><div class="logoutBtn">' + h + '</div></div></div>';
    const link = (x) => box(umRow('map', '사이트맵', '<a href="#" class="' + x.trim() + '" aria-label="사이트맵"></a>', x.includes('hover') ? ' ps-hover' : ''));
    const dl = (x) => box(umRow('download', '뷰어 다운로드', umDownload(x)));
    const lang = (x) => box(umRow('globe', '언어 설정', umLang(x)));
    const sw = (on, x = '') => box(umRow('moon', '화면 모드', umSwitch(on, x)));
    // 행 = 항목, 열 = 상태
    return matrix(['Default', 'Hovered', 'Focused'], [
      ['행 링크', [link(''), link(' ps-hover'), link(' ps-focus-visible')]],
      ['내려받기', [dl(''), dl(' ps-hover'), dl(' ps-focus-visible')]],
      ['언어', [lang(''), '없음', lang(' ps-focus-visible')]],
      ['화면 모드 · 끔', [sw(false), '없음', sw(false, ' ps-focus-visible')]],
      ['화면 모드 · 켬', [sw(true), '없음', sw(true, ' ps-focus-visible')]],
      ['로그아웃', [foot(umLogout()), foot(umLogout(' ps-hover')), foot(umLogout(' ps-focus-visible'))]],
    ]);
  },
};

// ── Windchill 배치: 글자 탭 레일(.main-menu--tabs) · 사이드 패널(.browse-panel) · 헤더 바. 레일은 화면 왼쪽에 있고, 탭을 누르면 레일 왼쪽으로 패널이 펼쳐진다(Figma 「LNB/Rail: Windchill」)
const sel = (label, opts, pick) => '<select class="select" aria-label="' + label + '">' + opts.map((o) => '<option' + (o === pick ? ' selected' : '') + '>' + o + '</option>').join('') + '</select>';
const WI = { clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>', doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', folder: '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>' };
const TAB_ICON = {
  sidebar: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
  pin: '<path d="M12 17v5M9 10.8V6h6v4.8l2 2.2V15H7v-2z"/>',
  files: '<path d="M20 7h-3a2 2 0 0 1-2-2V2"/><path d="M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2z"/><path d="M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8"/>',
  box: '<path d="M21 8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
  folderOpen: '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.2 10H20a2 2 0 0 1 1.9 2.5l-1.5 6a2 2 0 0 1-1.9 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.7.9l.8 1.2a2 2 0 0 0 1.7.9H18a2 2 0 0 1 2 2v2"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
};
const railTab = (t, open) => '<button type="button" class="rail-tab" aria-expanded="' + !!open + '">' + t + '</button>';
const tabRail = (open = '') =>
  '<aside class="main-menu main-menu--tabs" aria-label="사이드바 탭">' +
  '<button type="button" class="rail-tool" aria-label="사이드바 펼치기">' + svg(TAB_ICON.sidebar, 16) + '</button>' +
  '<button type="button" class="rail-tool" aria-label="레일 고정">' + svg(TAB_ICON.pin, 16) + '</button>' +
  railTab('검색(S)', open === '검색') + '<span class="rail-tab-sep" aria-hidden="true"></span>' + railTab('찾아보기(W)', open === '찾아보기') +
  '<span class="rail-fill"></span>' + railTab('탐색기', open === '탐색기') + '</aside>';
const SIDE_TOOLS = [[WI.clock, '최근'], [WI.list, '목록'], [TAB_ICON.files, '사본'], [WI.doc, '문서'], [TAB_ICON.box, '부품'], [WI.folder, '폴더'], [TAB_ICON.folderOpen, '열린 폴더'], [I.star, '즐겨찾기'], [lnbSvg('part', 16), '설정'], [TAB_ICON.more, '더 보기']];
const browsePanel = () =>
  '<aside class="browse-panel" aria-label="찾아보기"><div class="browse-panel__frame">' +
  '<div class="tab tab--box"><ul role="tablist" aria-label="사이드바"><li role="tab" aria-selected="false">검색(S)</li><li role="tab" aria-selected="true" class="is-active">찾아보기(W)</li></ul></div>' +
  '<div class="browse-panel__body"><div class="browse-panel__tools">' +
  SIDE_TOOLS.map(([ic, t], i) => '<button type="button" class="btn btn--secondary btn--transparent btn--icon btn--sm"' + (i === 0 ? ' aria-pressed="true"' : '') + ' aria-label="' + t + '">' + (ic.startsWith('<svg') ? ic : svg(ic, 16)) + '</button>').join('') +
  '</div><section class="side-card"><h3 class="side-card__head">바로가기</h3><div class="side-card__body"><ul class="ui-submenu-list">' +
  ['공지사항', '내 작업', '체크 아웃된 작업', '최근 수정한 문서', '부품 목록', '문서 목록'].map((t, i) => '<li><a href="#"' + (i === 1 ? ' aria-current="page"' : '') + '>' + t + '</a></li>').join('') +
  '</ul></div></section></div></div></aside>';
// 검색 탭을 펼친 패널: 상자 탭 아래 세그먼트 탭(.tab--pill)으로 검색 기록과 고급 검색을 바꾸고, 그 아래 최근 검색 목록(.search-history)
const SIDE_HIST = [['공지사항', '키워드=공지사항; 유형=문서, 문제 보고서, 변경 요청, 변경 공지, 부품'], ['브레이크 캘리퍼', '키워드=브레이크 캘리퍼; 유형=부품'], ['DOC-2610', '키워드=DOC-2610; 유형=문서; 수정한 날짜=최근 30일']];
const HIST_PEN = '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M13 20h7"/>';
const searchPanel = () =>
  '<aside class="browse-panel" aria-label="검색"><div class="browse-panel__frame">' +
  '<div class="tab tab--box"><ul role="tablist" aria-label="사이드바"><li role="tab" aria-selected="true" class="is-active">검색(S)</li><li role="tab" aria-selected="false">찾아보기(W)</li></ul></div>' +
  '<div class="browse-panel__body">' +
  '<div class="tab tab--pill"><ul role="tablist" aria-label="검색"><li role="tab" tabindex="0" aria-selected="true" class="is-active">검색 기록 및 저장된 검색</li><li role="tab" tabindex="-1" aria-selected="false">고급 검색</li></ul></div>' +
  '<ul class="search-history" aria-label="최근 검색">' +
  SIDE_HIST.map(([name, text], i) => '<li class="search-history__item"><a class="search-history__link" href="#" title="' + text + '"' + (i === 0 ? ' aria-current="true"' : '') + '>' + text + '</a>' +
    '<button type="button" class="btn btn--secondary btn--transparent btn--icon" aria-label="' + name + ' 검색 조건 편집">' + svg(HIST_PEN, 16) + '</button></li>').join('') +
  '</ul></div></div></aside>';
const headerBar = () =>
  '<header class="gnb"><div class="logo-container">' + lnbLogo('', 'brand-logo') + '<span class="logo-text">Enterprise PLM</span><span class="logo-version">v1.0</span></div>' +
  '<div class="header-actions">' +
  '<div class="menu-container"><button type="button" class="menu-toggle menu-toggle--alert" aria-label="알림 1건">' + svg(TAB_ICON.bell, 20) + '<span class="count">1</span></button></div>' +
  '<div class="menu-container">' + sel('작업 범위', ['브레이크 캘리퍼 외 2', '전장 부품 외 1']) + '</div>' +
  '<div class="menu-container"><input class="input" aria-label="검색" placeholder="검색..."></div>' +
  '<div class="menu-container"><button type="button" class="btn btn--secondary btn--outlined" aria-haspopup="true" aria-expanded="false">빠른 링크' + svg(I.down, 14) + '</button></div>' +
  '</div></header>';
const H = 420;
const tall = (h) => h.replace('<aside class="main-menu main-menu--tabs"', '<aside style="height:' + H + 'px" class="main-menu main-menu--tabs"');
const pageTitle = '<div class="page-head"><div class="page-title-area"><h2>공지사항</h2></div></div>';
export const 페이지_제목 = { parameters: { docs: { source: { code: pageTitle } } }, render: () => frame(pageTitle) };
export const 헤더_바 = { parameters: { docs: { source: { code: headerBar() } } }, render: () => frame(headerBar()) };
export const 글자_탭_레일 = { parameters: { docs: { source: { code: tabRail() } } }, render: () => '<div style="display:flex">' + tall(tabRail()) + '</div>' };
export const 사이드_패널 = { parameters: { docs: { source: { code: browsePanel() + '\n' + tabRail('찾아보기') } } }, render: () => '<div style="display:flex;height:' + H + 'px;max-width:640px">' + browsePanel() + tall(tabRail('찾아보기')) + '</div>' };
export const 사이드_패널_검색 = { parameters: { docs: { source: { code: searchPanel() + '\n' + tabRail('검색') } } }, render: () => '<div style="display:flex;height:' + H + 'px;max-width:640px">' + searchPanel() + tall(tabRail('검색')) + '</div>' };
export const 글자_탭_상태 = {
  parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: '<!-- 펼친 탭 = aria-expanded="true". Hovered · Focused 는 마우스 · 키보드에 따라 CSS가 표시 -->' } } },
  render: () => {
    enablePseudo();
    const one = (x, open, name) => '<aside class="main-menu main-menu--tabs" aria-label="글자 탭 예시: ' + name + '" style="height:auto;display:inline-flex">' + railTab('검색(S)', open).replace('class="rail-tab"', 'class="rail-tab' + x + '"') + '</aside>';
    return matrix(['글자 탭'], [['Default', [one('', false, 'Default')]], ['Hovered', [one(' ps-hover', false, 'Hovered')]], ['Focused', [one(' ps-focus-visible', false, 'Focused')]], ['Expanded', [one('', true, 'Expanded')]]]);
  },
};

// LNB 레일 · 서브 메뉴 상태: Hovered · Focused 는 정지 화면 클래스(.ps-*)
export const 메뉴_상태 = {
  parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: '<!-- 지금 화면 = a 에 aria-current="page". Hovered · Focused 는 마우스 · 키보드에 따라 CSS가 표시 -->' } } },
  render: () => {
    enablePseudo();
    // 상태마다 영역 이름을 따로: 같은 이름 없는 영역이 여러 개면 화면 읽기에서 구분이 안 됨(접근성 검사 landmark-unique)
    const one = (o) => '<aside class="main-menu" aria-label="LNB 레일 예시: ' + o.name + '" style="height:auto;width:60px;border:0"><nav aria-label="주 메뉴 예시: ' + o.name + '"><ul>' + railItem('doc', '문서 관리', o) + '</ul></nav></aside>';
    const flat = (o) => '<div class="ui-submenu" style="width:200px;padding:0;text-align:start"><ul><li class="ui-submenu-flat"><a href="#" class="' + (o.aX || '') + '"' + (o.current ? ' aria-current="page"' : '') + '>문서 검색</a></li></ul></div>';
    const list = (o) => '<div class="ui-submenu" style="width:200px;padding:0;text-align:start"><ul class="ui-submenu-list" style="margin-left:0"><li><a href="#" class="' + (o.aX || '') + '"' + (o.current ? ' aria-current="page"' : '') + '>변경 요청</a></li></ul></div>';
    return matrix(['LNB 레일', '서브 메뉴', '3단계 메뉴'], [
      ['Default', [one({ name: 'Default' }), flat({}), list({})]],
      ['Hovered', [one({ name: 'Hovered', liX: 'ps-hover', aX: 'ps-hover' }), flat({ aX: 'ps-hover' }), list({ aX: 'ps-hover' })]],
      ['Focused', [one({ name: 'Focused', aX: 'ps-focus-visible' }), flat({ aX: 'ps-focus-visible' }), list({ aX: 'ps-focus-visible' })]],
      ['Current', [one({ name: '현재 화면', current: true }), flat({ current: true }), list({ current: true })]],
    ]);
  },
};

// ── 전체 상태 ──
export const 전체_상태 = {
  parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: '<!-- Hovered · Pressed · Focused 는 마우스 · 키보드에 따라 CSS가 표시한다 (클래스 불필요) -->' } } },
  render: () => {
    enablePseudo();
    const nh = (x) => '<button type="button" class="nav-history-btn' + x + '" aria-label="뒤로">' + svg(I.prev, 14) + '</button>';
    const wrapGnb = (h) => '<div class="gnb" style="height:auto;padding:4px;border:0;display:inline-flex">' + h + '</div>';
    const close = (x) => '<div class="main-sub-header" style="height:auto;padding:0;border:0"><button type="button" class="sub-close' + x + '" aria-label="메뉴 닫기">' + svg(I.close, 16) + '</button></div>';
    const tab = (x, on) => '<div class="main-sub-tabs" style="border:0;width:72px"><button type="button" class="sub-tab' + (on ? ' is-active' : '') + x + '">폴더</button></div>';
    const row = (x) => [wrapGnb('<div class="nav-history" style="margin:0">' + nh(x) + '</div>'), wrapGnb(userBtn(x)), close(x), tab(x, false)];
    return matrix(['뒤로 · 앞으로', '사용자 메뉴', '패널 닫기', '패널 탭'], [
      ['Default', row('')],
      ['Hovered', row(' ps-hover')],
      ['Pressed', [wrapGnb('<div class="nav-history" style="margin:0">' + nh(' ps-active') + '</div>'), '없음', '없음', '없음']],
      ['Focused', row(' ps-focus-visible')],
      ['Selected', ['없음', '없음', '없음', tab('', true)]],
    ]) + '<p class="sb-note" style="margin:8px 0 0">Focused는 입력 필드와 같은 테두리와 바깥 링으로 표시합니다. 패널 탭의 상태는 Tabs 문서와 같습니다. 사용자 메뉴 · 업무 개수 버튼(.menu-toggle)은 Hovered 모양 없이 Focused만 있습니다.</p>';
  },
};

// ── Playground ──
export const Playground = {
  argTypes: {
    path: { control: 'text', description: '위치: 「›」 없이 쉼표로 구분 (마지막 = 지금 화면, aria-current="page")' },
    approvals: { control: 'text', description: '결재업무 개수: `.menu-toggle .count`' },
    activities: { control: 'text', description: '활동업무 개수' },
  },
  args: { path: 'Home, 문서 관리, 문서 검색', approvals: '2', activities: '0' },
  parameters: { docs: { source: { transform: (_, { args }) => gnb({ list: String(args.path).split(',').map((x) => x.trim()).filter(Boolean), a: args.approvals, b: args.activities }) } } },
  render: (a) => frame(gnb({ list: String(a.path).split(',').map((x) => x.trim()).filter(Boolean), a: a.approvals, b: a.activities })),
};

// ── Do · Don't (② ③): 미리보기만, 코드는 위 예시 카드에 ──
const ddBar = (h) => '<div style="width:100%;border:1px solid var(--color-border-base);border-radius:var(--radius-card);overflow:hidden"><header class="gnb"><div></div>' + h + '</header></div>';
const ddCounts = (a) => '<div class="header-actions">' + userBtn() + count('결재업무', a) + count('활동업무', 3) + '</div>';
// 레일 조각: 같은 메뉴 셋, 가운데 긴 이름만 줄바꿈 ↔ 말줄임. 영역 이름은 미리보기마다 따로(접근성 검사 landmark-unique)
const ddRail = (name, spanStyle = '') => '<div style="border:1px solid var(--color-border-base);border-radius:var(--radius-card);overflow:hidden">' +
  '<aside class="main-menu" aria-label="LNB 레일 예시: ' + name + '" style="height:auto;border:0"><nav aria-label="주 메뉴 예시: ' + name + '"><ul>' +
  railItem('doc', '문서 관리') + railItem('bench', '벤치마킹 관리', { spanStyle }) + railItem('drawing', '도면 관리') + '</ul></nav></aside></div>';
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    { title: '카운트 배지는 99+까지 표시합니다',
      do: [ddBar(ddCounts('99+')), '100 이상은 99+로 표시해 배지 폭을 일정하게 둡니다.'],
      dont: [ddBar(ddCounts('1284')), '숫자를 그대로 쓰면 배지가 길어져 GNB 오른쪽 배치가 흔들립니다.'] },
    { title: '긴 메뉴 이름은 두 줄로 나눕니다',
      do: [ddRail('두 줄'), 'LNB 레일 메뉴 이름이 길면 띄어쓰기에서 두 줄로 나눕니다. 두 줄까지 표시합니다.'],
      dont: [ddRail('말줄임', 'display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'), '한 줄로 자르면 「벤치마…」처럼 이름 끝이 보이지 않아 메뉴를 구분하기 어렵습니다.'] },
  ]),
};
