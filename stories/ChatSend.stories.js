// LLM 어시스턴트/Input/Send Button: 문서는 ChatSend.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/blocks/assistant.css
import { sendButton } from './_chat.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: 'LLM 어시스턴트/Input/Send Button',
  id: 'assistant-send-button',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatSend.mdx
};

export const 보내기 = show(sendButton());
export const 쓴_글_없음 = show(sendButton({ disabled: true }));
export const 답변_받는_중 = show(sendButton({ busy: true }));
