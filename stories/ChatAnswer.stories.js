// LLM 어시스턴트/Answer: 문서는 ChatAnswer.mdx. 마크업은 _chat.js, CSS는 css/blocks/assistant.css
import { chat, answer, answerWaiting } from './_chat.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Answer',
  id: 'assistant-answer',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatAnswer.mdx
};

export const 기본 = show(answer());
export const 좋아요_누름 = show(answer({ liked: true }));
export const 기다리는_중 = show(answerWaiting());
