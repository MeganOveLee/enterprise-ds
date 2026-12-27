// LLM 어시스턴트/Input/Filter Button: 문서는 ChatFilter.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/blocks/assistant.css
import { row, pick } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: 'LLM 어시스턴트/Input/Filter Button',
  id: 'assistant-filter-button',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatFilter.mdx
};

export const 하나_고르기 = show(row(pick('일'), pick('주', true), pick('월')));
export const 상태_고르기 = show(row(pick('전체', true), pick('지연 1', false, 'late'), pick('진행 중 2', false, 'progress'), pick('완료 1', false, 'done')));
