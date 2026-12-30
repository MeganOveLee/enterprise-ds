// Foundation/Spacing · Radius · Size: 문서 화면은 Spacing.mdx. 여기 스토리는 MDX 카드 안에 들어가는 단계 표 (그림자는 Shadow.stories.js)
import { mount } from './_foundation.js';
import { drawDims, between, height, box, textBox } from './_dims.js';

export default {
  title: '공통/Foundation/Spacing · Radius · Size',
  id: 'foundation-spacing-·-radius-·-size',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Spacing.mdx
};
const css = (lines) => ({ docs: { source: { language: 'css', code: lines.join('\n') } } });

const PLUS = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const BTN = (inner, cls = '') => `<button type="button" class="btn btn--secondary btn--outlined${cls}">${inner}</button>`;
const FIELD = (label) => `<label class="dm-field"><span>${label}</span><input class="input" type="text"></label>`;
// 토큰 이름 · 잰 값 · 치수선을 그린 실제 컴포넌트 · 쓰는 곳
const ROW = (token, axis, sample, use) => `
    <div class="fd-row fd-row--center fd-item">
      <code>--${token}</code><span class="fd-val" data-dm-val></span>
      <div class="dm-row"><div class="dm-row__sample"><div class="dm dm--${axis}" data-dm="${token}">${sample}</div></div><span class="fd-use">${use}</span></div>
    </div>`;
// 테두리 안쪽에서 padding 만큼의 자리
const inner = (el) => { const r = box(el); const c = getComputedStyle(el); const n = (k) => parseFloat(c[k]); return { r, n, l: r.left + n('borderLeftWidth'), t: r.top + n('borderTopWidth'), ri: r.right - n('borderRightWidth'), b: r.bottom - n('borderBottomWidth') }; };
// 칠하는 면은 테두리 안쪽에 두고, 치수선은 테두리 바깥에서 잰다(edge)
const sides = (el) => { const { r, n, l, t, ri, b } = inner(el); const z = { axis: 'x', y: t, h: b - t, edge: r.top }; return [{ ...z, x: l, w: n('paddingLeft') }, { ...z, x: ri - n('paddingRight'), w: n('paddingRight') }]; };
const ends = (el) => { const { r, n, l, t, ri, b } = inner(el); const z = { axis: 'y', x: l, w: ri - l, edge: r.right }; return [{ ...z, y: t, h: n('paddingTop') }, { ...z, y: b - n('paddingBottom'), h: n('paddingBottom') }]; };
const fill = (z, el) => { const r = box(el); return { ...z, y: r.top + 1, h: r.height - 2, edge: r.top }; };

export const 간격 = {
  parameters: css(['.card { padding: var(--spacing-24); }', '.form-grid-2 { gap: var(--spacing-16) var(--spacing-24); }']),
  render: () => drawDims(mount([
    ['2', 'y', '두 줄로 쌓인 글 사이', '<div class="dm-stack" style="gap:var(--spacing-2)"><span>캘리퍼 하우징</span><span class="fd-use">BRK-20417</span></div>'],
    ['4', 'x', '버튼의 아이콘과 글자 사이', BTN(PLUS + '추가')],
    ['8', 'x', '버튼 사이 · 검색 조건의 라벨과 입력 필드 사이', '<div class="button_group">' + BTN('취소') + BTN('저장') + '</div>'],
    ['12', 'x', '버튼 좌우 여백', BTN('저장')],
    ['16', 'y', '등록 창의 위아래 항목 사이', '<div class="dm-stack" style="gap:var(--spacing-16)">' + FIELD('제목') + FIELD('사업구분') + '</div>'],
    ['24', 'xy', '카드 안 여백 · 카드 사이', '<div class="card"><div>결재 대기 5건</div></div>'],
    ['32', 'y', '홈 인사말 아래 · 팝업 창 탭의 좌우 여백', '<div class="dm-stack" style="gap:var(--spacing-32)"><b>김도윤 님, 반갑습니다</b><div class="dm-block"></div></div>'],
    ['48', 'y', '빈 상태의 위아래 여백', '<div class="empty"><div>결과가 없습니다</div></div>'],
  ].map(([n, axis, use, sample]) => ROW(`spacing-${n}`, axis, sample, use)).join('')), {
    'spacing-2': (d) => { const [a, b] = d.querySelectorAll('.dm-stack > span'); return [between(box(a), box(b), 'y')]; },
    'spacing-4': (d) => [between(box(d.querySelector('svg')), textBox(d.querySelector('.btn')), 'x')].map((z) => fill(z, d.querySelector('.btn'))),
    'spacing-8': (d) => { const [a, b] = d.querySelectorAll('.btn'); return [between(box(a), box(b), 'x')]; },
    'spacing-12': (d) => sides(d.querySelector('.btn')),
    'spacing-16': (d) => { const [a, b] = d.querySelectorAll('.dm-field'); return [between(box(a), box(b), 'y')]; },
    'spacing-24': (d) => [...sides(d.querySelector('.card')), ...ends(d.querySelector('.card'))],
    'spacing-32': (d) => { const [a, b] = d.querySelector('.dm-stack').children; return [between(box(a), box(b), 'y')]; },
    'spacing-48': (d) => ends(d.querySelector('.empty')),
  }),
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
        <span class="fd-name">--radius-${n}</span>${n === 'rounded' ? '' : '<span class="fd-val" data-read="radius"></span>'}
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
      ['item', 'sm', '목록과 메뉴의 행 · 펼친 목록 · 달력'],
      ['card', 'lg', '카드 · Alert · Toast'],
      ['panel', 'md', '검색 조건 · 등록 창 섹션 · 첨부'],
      ['table', 'none', '목록 표'],
      ['popover', 'md', 'Tooltip · Modal · 상단 메뉴'],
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
  render: () => drawDims(mount([
    ['size-input', '입력 필드 · 셀렉트 · 날짜 선택', '<input class="input" type="text" value="냉각팬 브래킷" aria-label="제목">'],
    ['size-btn', '버튼 · 아이콘 버튼의 가로와 세로', BTN('저장')],
    ['size-btn-sm', '작은 버튼. 카드 헤더 · 알림 닫기 · 첨부 삭제', BTN('추가', ' btn--sm')],
  ].map(([n, use, sample]) => ROW(n, 'y dm-wide', sample, use)).join('')), {
    'size-input': (d) => [height(d.querySelector('.input'))],
    'size-btn': (d) => [height(d.querySelector('.btn'))],
    'size-btn-sm': (d) => [height(d.querySelector('.btn'))],
  }),
};
