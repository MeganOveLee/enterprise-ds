// LLM 어시스턴트/Composer: 문서는 ChatComposer.mdx. 마크업은 _chat.js, CSS는 css/blocks/assistant.css
import { chat, composer } from './_chat.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Composer',
  id: 'assistant-composer',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatComposer.mdx
};

export const 비어_있음 = show(composer());
export const 쓰는_중 = show(composer({ value: '이 부품이 들어간 도면도 보여 줘' }));
export const 답변_받는_중 = show(composer({ busy: true }));
