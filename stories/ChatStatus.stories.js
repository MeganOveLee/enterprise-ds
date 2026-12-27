// LLM 어시스턴트/Display/Connection Status: 문서는 ChatStatus.mdx. 마크업은 _chat.js, CSS는 css/blocks/assistant.css
import { chat, status } from './_chat.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Display/Connection Status',
  id: 'assistant-connection-status',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatStatus.mdx
};

export const 연결됨 = show(status('on'));
export const 연결_중 = show(status('busy'));
export const 연결_실패 = show(status('failed'));
export const 연결_안_됨 = show(status('off'));
