// LLM 어시스턴트/Feedback/Loading: 문서는 ChatLoading.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/blocks/assistant.css
import { chat, tool, answerWaiting, listSkeleton } from './_chat.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Feedback/Loading',
  id: 'assistant-loading',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatLoading.mdx
};

export const 기다리는_중 = show(answerWaiting());
export const 답변_쓰는_중 = show(answerWaiting({ text: '답변 쓰는 중 · 7초', body: '승인된 브래킷 부품은 <b>3건</b>입니다. 가장 최근에' }));
export const 목록_조회_중 = show(tool({ state: 'running' }) + listSkeleton());
