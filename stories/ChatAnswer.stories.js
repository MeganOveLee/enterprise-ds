// LLM 어시스턴트/Display/Answer: 문서는 ChatAnswer.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/blocks/assistant.css
import { chat, answerActions } from './_chat.js';
import { answerText, done, notice } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Display/Answer',
  id: 'assistant-answer',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatAnswer.mdx
};

const TEXT = '승인된 브래킷 부품은 <b>3건</b>입니다. 가장 최근에 수정한 부품은 브래킷 어셈블리입니다.';
export const 기본 = show(answerText(TEXT) + answerActions());
export const 좋아요_누름 = show(answerText(TEXT) + answerActions({ liked: true }));
export const 답변_중지 = show(answerText('승인된 브래킷 부품은 <b>3건</b>입니다. 가장 최근에') + notice(true));
export const 처리_결과 = show(done());
