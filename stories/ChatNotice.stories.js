// LLM 어시스턴트/Feedback/Notice: 문서는 ChatNotice.mdx. 마크업은 _chatparts.js, CSS는 css/blocks/assistant.css
import { chat } from './_chat.js';
import { inlineNotice, errorCard, notice } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Feedback/Notice',
  id: 'assistant-notice',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatNotice.mdx
};

export const 연결_안내 = show(inlineNotice());
export const 첨부_안내 = show(inlineNotice(false));
export const 오류_카드 = show(errorCard());
export const 시스템_알림 = show(notice());
export const 답변_중지 = show(notice(true));
