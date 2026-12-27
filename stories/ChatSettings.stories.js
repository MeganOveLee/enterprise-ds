// LLM 어시스턴트/Blocks/Settings Panel: 문서는 ChatSettings.mdx. 마크업은 _chatparts.js, CSS는 css/blocks/assistant.css
import { llmCard, mcpCard, dataCard } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: 'LLM 어시스턴트/Blocks/Settings Panel',
  id: 'assistant-settings-panel',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatSettings.mdx
};

export const LLM_서비스 = show(llmCard());
export const 외부_서비스 = show(llmCard(true));
export const 로컬_서버 = show(mcpCard());
export const 원격_서버 = show(mcpCard('remote'));
export const 연결된_서버 = show(mcpCard('connected'));
export const 데이터 = show(dataCard());
