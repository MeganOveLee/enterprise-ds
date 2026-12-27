// LLM 어시스턴트/Feedback/Welcome: 문서는 ChatWelcome.mdx. 마크업은 _chatparts.js, CSS는 css/blocks/assistant.css
import { chat } from './_chat.js';
import { welcome } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Feedback/Welcome',
  id: 'assistant-welcome',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatWelcome.mdx
};

export const 첫_안내 = show(welcome());
