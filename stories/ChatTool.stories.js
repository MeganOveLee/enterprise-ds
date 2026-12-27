// LLM 어시스턴트/Display/Tool Call: 문서는 ChatTool.mdx. 마크업은 _chat.js, CSS는 css/blocks/assistant.css
import { chat, tool } from './_chat.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Display/Tool Call',
  id: 'assistant-tool-call',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatTool.mdx
};

export const 접힘 = show(tool());
export const 실행_중 = show(tool({ state: 'running' }));
export const 펼침 = show(tool({ open: true }));
export const 실패 = show(tool({ state: 'failed', open: true }));
