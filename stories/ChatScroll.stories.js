// LLM 어시스턴트/Navigation/Scroll: 문서는 ChatScroll.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/blocks/assistant.css
import { chat } from './_chat.js';
import { scrollArea, jump } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: 'LLM 어시스턴트/Navigation/Scroll',
  id: 'assistant-scroll',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatScroll.mdx
};

export const 스크롤바 = show(scrollArea());
export const 맨_아래로 = show(chat(jump()));
