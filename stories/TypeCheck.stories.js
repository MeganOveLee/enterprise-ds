// Windchill/Form/Type Check: 문서는 TypeCheck.mdx. CSS는 css/blocks/ootb.css
// 아이콘은 이 저장소에서 그린 것. 실제 화면에서는 Windchill 의 유형 아이콘을 같은 자리에 둠
const svg = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const DOC = '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/>', PART = '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>', CHANGE = '<path d="M4 9h13l-3-3M20 15H7l3 3"/>', ISSUE = '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5M12 16h.01"/>';
const TYPES = [['문서', DOC, true], ['부품', PART, true], ['문제 보고서', ISSUE], ['변경 요청', CHANGE], ['변경 공지', CHANGE], ['변경 임무', CHANGE]];
const item = ([name, icon, on]) => '<label class="checkbox type-check"><input type="checkbox"' + (on ? ' checked' : '') + '><span class="type-check__icon" aria-hidden="true">' + svg(icon) + '</span>' + name + '</label>';
const LIST = '<fieldset class="type-check-list"><legend class="sr-only">유형</legend>\n  ' + TYPES.map(item).join('\n  ') + '\n</fieldset>';

export default {
  title: 'Windchill/Form/Type Check',
  id: 'windchill-type-check',
  globals: { brand: 'ootb' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],
};

export const 유형_선택 = { parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: LIST } } }, render: () => '<div style="max-width:390px">' + LIST + '</div>' };
