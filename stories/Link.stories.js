// Navigation/Link: 문서 화면은 Link.mdx. 여기 스토리는 MDX 카드 안에 들어가는 예시 · 전체 상태
// 그리드 링크: 표 안 링크는 모두 브랜드 글자 + 밑줄. 식별자 = .grid-custom-rows-link, 나머지(버전 이력 등) = .grid-link
// 본문 링크(.text-link): 표 밖 상세 정보 · 폼 안 글자 링크, 끝 「↗」= 다른 창. 내려받기는 .no-arrow
// 브레드크럼(.breadcrumb) 규칙은 이 문서, GNB · 페이지 헤더 안 배치는 App Shell 문서
import { matrix } from './_matrix.js';
import { windchill, isOotb } from './_windchill.js';
import { enablePseudo } from './_pseudo.js';
import { doDont } from './_dodont.js';

const idLink = (t, extra = '') => '<a href="#" class="grid-custom-rows-link' + (extra ? ' ' + extra : '') + '">' + t + '</a>';
// 버전 = 버전 이력 창을 여는 링크. 보이는 글자가 짧아 이름을 붙인다(Table 문서와 같은 방식)
const ver = (v, no, cls = 'grid-link') => '<a href="#" class="' + cls + '" aria-label="' + v + ' 버전 이력 (' + no + ')">' + v + '</a>';
const crumbs = (list) => '<div class="breadcrumb">' + list.map((c, i) => i < list.length - 1 ? '<span>' + c + '</span><span aria-hidden="true">&gt;</span>' : '<span class="crumb-current" aria-current="page">' + c + '</span>').join('') + '</div>';
const tlink = (t, extra = '') => '<a href="#" class="text-link' + (extra ? ' ' + extra : '') + '">' + t + '</a>';
const html = (lines) => ({ controls: { disable: true }, docs: { source: { language: 'html', code: lines.join('\n') } } });
const note = (t) => '<span class="sb-note">' + t + '</span>';

// Windchill OOTB: 홈 화면 표의 열 이름과 번호 모양을 쓴다
const WC = windchill([['DOC-2610-0012', '0000000042'], ['DOC-2610-0013', '0000000043'], ['B.2', 'A.2'], ['문서 번호 · 품번', '번호'], ['문서 번호', '번호'], ['문서 명', '이름'], ['브레이크 캘리퍼 조립 사양서', '고전압 배터리 팩 시험'], ['하우징 재질 변경 검토 보고서', '구동 모터 데이터시트']]);

export default {
  title: '공통/Navigation/Link',
  id: 'navigation-link',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Link.mdx
  decorators: [WC.decorator],
  parameters: { docs: { source: { language: 'html', transform: WC.transform } } },
};

// ── 예시 ──
const GRID = [idLink('DOC-2610-0012'), ver('B.2', 'DOC-2610-0012')];
const isLlm = (ctx) => !!ctx && !!ctx.globals && ctx.globals.brand === 'assistant';   // 앱 표는 번호에만 링크를 건다
export const 그리드_링크 = {
  parameters: html(GRID),
  render: (_, ctx) => { enablePseudo(); const one = isLlm(ctx) ? 1 : 2; return matrix(['식별자 링크', '일반 링크'].slice(0, one), [
    ['미리보기', GRID],
    ['선택한 행 위', ['<table class="grid-table" style="width:auto"><tbody><tr class="is-selected" aria-selected="true"><td>' + idLink('DOC-2610-0012') + '</td></tr></tbody></table>',
      '<table class="grid-table" style="width:auto"><tbody><tr class="is-selected" aria-selected="true"><td>' + ver('B.2', 'DOC-2610-0012') + '</td></tr></tbody></table>']],
    ['클래스', ['<code>.grid-custom-rows-link</code>', '<code>.grid-link</code>']],
    ['쓰임', [note('상세 팝업을 엽니다(문서 번호 · 품번)<br>브랜드 글자 · 밑줄'), note('식별자와 다른 창을 엽니다(버전 이력)<br>브랜드 글자 · 밑줄')]],
  ].map(([n, c]) => [n, c.slice(0, one)]), { full: true }); },
};

export const 본문_링크 = {
  parameters: html([tlink('PJT-2026-014 브레이크 캘리퍼 경량화 개발'), '<a href="#" class="text-link no-arrow" download>(양식) 사양서 양식.docx</a>']),
  render: () => matrix(['다른 창으로 열기', '내려받기'], [
    ['미리보기', [tlink('PJT-2026-014 브레이크 캘리퍼 경량화 개발'), tlink('(양식) 사양서 양식.docx', 'no-arrow')]],
    ['클래스', ['<code>.text-link</code>', '<code>.text-link.no-arrow</code>']],
    ['쓰임', [note('상세 정보의 관련 문서 · 품목<br>끝의 ↗는 창이 새로 열린다는 표시입니다'), note('양식 · 첨부 내려받기<br>창이 열리지 않아 화살표를 붙이지 않습니다')]],
  ], { full: true }),
};

const GNB = '<header class="gnb"><div style="display:flex;align-items:center">' + crumbs(['Home', '문서 관리', '문서 검색']) + '</div></header>';
const HEAD = '<div class="page-head" style="margin:0">' + crumbs(['Home', '문서 관리', '문서 검색']) + '</div>';
export const 위치_표시 = {
  parameters: html([crumbs(['Home', '문서 관리', '문서 검색'])]),
  // Windchill 화면에는 GNB 안 브레드크럼이 없다: 페이지 위쪽 줄에만 둔다
  render: (_, ctx) => isOotb(ctx) ? matrix(['페이지 위쪽 줄'], [
    ['미리보기', ['<div style="padding:12px 16px;background:var(--color-bg-subtle)">' + HEAD + '</div>']],
    ['쓰임', [note('흐린 글자, 현재 화면만 진하게')]],
  ], { full: true }) : matrix(['GNB 안', '페이지 헤더 안'], [
    ['미리보기', ['<div style="border:1px solid var(--color-border-base);border-radius:var(--radius-card);overflow:hidden">' + GNB + '</div>', '<div style="padding:12px 16px;background:var(--color-bg-subtle)">' + HEAD + '</div>']],
    ['쓰임', [note('항목이 모두 같은 글자이고, 현재 화면은 aria-current로 알립니다'), note('흐린 글자, 현재 화면만 진하게')]],
  ], { full: true }),
};

// ── 전체 상태: Hovered · Focused 는 상호작용 상태를 고정해 표시(_pseudo.js). 키보드 포커스 = 브랜드 테두리(글자 링크 규칙) ──
const PS = ['', 'ps-hover', 'ps-focus-visible'];
export const 전체_상태 = {
  parameters: html(GRID),
  render: (_, ctx) => {
    enablePseudo();
    // 표 칸과 같은 글자 크기(--body-sm)로 그림: 상태마다 글자 크기 · 폭은 같고, Focused는 바깥 2px 테두리만 더해짐
    const inCell = (h) => '<span style="font-size:var(--body-sm)">' + h + '</span>';
    return matrix(['Default', 'Hovered', 'Focused'], [
      ['식별자 열 <code>.grid-custom-rows-link</code>', PS.map((p) => inCell(idLink('DOC-2610-0012', p)))],
      ['일반 링크 <code>.grid-link</code>', PS.map((p) => inCell(ver('B.2', 'DOC-2610-0012', ('grid-link ' + p).trim())))],
    ].slice(0, isLlm(ctx) ? 1 : 2));
  },
};

export const 본문_링크_상태 = {
  parameters: html([tlink('PJT-2026-014 브레이크 캘리퍼 경량화 개발')]),
  render: () => {
    enablePseudo();
    return matrix(['Default', 'Hovered', 'Focused'], [
      ['다른 창으로 열기 <code>.text-link</code>', PS.map((p) => tlink('PJT-2026-014', p))],
      ['내려받기 <code>.no-arrow</code>', PS.map((p) => tlink('(양식) 사양서 양식.docx', ('no-arrow ' + p).trim()))],
    ]);
  },
};

// ── Do · Don't: 미리보기만, 코드는 위 예시 카드에 ──
// name = 문서명 칸. idLink를 넘기면 문서 번호 · 문서명이 같은 상세 창을 여는 잘못된 예가 된다
const ddTable = (name = (t) => t) => '<div class="table_list" style="width:100%"><div class="list"><table class="grid-table"><colgroup><col style="width:132px"><col><col style="width:64px"></colgroup>' +
  '<thead><tr><th>문서 번호</th><th>문서 명</th><th>버전</th></tr></thead><tbody>' +
  '<tr><td>' + idLink('DOC-2610-0013') + '</td><td class="is-left">' + name('브레이크 캘리퍼 조립 사양서') + '</td><td>' + ver('B.2', 'DOC-2610-0013') + '</td></tr>' +
  '<tr><td>' + idLink('DOC-2610-0012') + '</td><td class="is-left">' + name('하우징 재질 변경 검토 보고서') + '</td><td>' + ver('A.1', 'DOC-2610-0012') + '</td></tr></tbody></table></div></div>';
const ddStack = (h) => '<div style="display:grid;gap:8px">' + h + '</div>';
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    // 근거: W3C WCAG 3 초안(같은 곳으로 가는 이웃 링크는 하나로) · Yale Usability(같은 곳으로 가는 링크를 나란히 두지 않음)
    { title: '같은 창을 여는 링크는 행마다 하나만 둡니다',
      do: [ddTable(), '같은 창이 열리면 한 곳에만 링크를 겁니다.'],
      dont: [ddTable((t) => idLink(t)), '같은 창이 열리는 링크를 한 행에 여러 개 두지 않습니다.'] },
    // 근거: Link.mdx 구성 「본문 링크: 끝의 「↗」는 다른 창으로 열린다는 표시, 창이 열리지 않는 링크는 .no-arrow」
    { title: '↗는 다른 창으로 열 때만 붙입니다',
      do: [ddStack(tlink('PJT-2026-014 브레이크 캘리퍼 경량화 개발') + tlink('(양식) 사양서 양식.docx', 'no-arrow')), '창이 열리지 않는 링크(예: 내려받기)는 .no-arrow로 화살표를 뺍니다.'],
      dont: [ddStack(tlink('PJT-2026-014 브레이크 캘리퍼 경량화 개발') + tlink('(양식) 사양서 양식.docx')), '내려받기 링크에 「↗」를 붙이지 않습니다.'] },
  ]),
};

// ── 시안: A 올리면 밑줄(추천, 위 「본문 링크」) · B 늘 밑줄 · C 화살표 링크 ──
const UNDER = ['<p class="sb-note">첨부 파일 형식은 <a href="#" class="text-link text-link--underline no-arrow">올릴 수 있는 파일 형식</a>에서 확인할 수 있습니다.</p>'];
const ARROW = ['<a href="#" class="text-link text-link--arrow">최근 문서 전체 보기</a>'];
export const 시안_늘_밑줄 = { parameters: html(UNDER), render: () => UNDER.join('') };
export const 시안_화살표_링크 = { parameters: html(ARROW), render: () => ARROW.join('') };

// ── 바로 가기 줄: 같은 화면 안 패널로 내려가는 링크. 링크 사이 세로선은 CSS가 그림, 지금 보는 패널 = aria-current="location" (DS-ADR-058) ──
const JUMP = ['<nav class="jump-links" aria-label="바로 가기">', '  <a href="#notice" aria-current="location">공지사항</a>', '  <a href="#my-work">내 작업</a>', '  <a href="#checked-out">체크 아웃된 작업</a>', '  <a href="#updates">업데이트</a>', '</nav>'];
export const 바로_가기_줄 = { parameters: html(JUMP), render: () => JUMP.join('') };
