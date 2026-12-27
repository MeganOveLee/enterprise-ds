// LLM 어시스턴트/Input/Suggestion: 문서는 ChatSuggest.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/blocks/assistant.css
import { chat } from './_chat.js';
import { suggest, answerText, choices, follow } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Input/Suggestion',
  id: 'assistant-suggestion',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatSuggest.mdx
};

export const 추천_질문 = show(suggest());
export const 선택지 = show(answerText('확인할 프로젝트를 골라 주세요', choices()));
export const 이어_물을_질문 = show(follow());
