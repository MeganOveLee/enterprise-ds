// LLM 어시스턴트/Blocks/Tool Permission: 문서는 ChatPermission.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/blocks/assistant.css
import { row, permissionMenu, toolList } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: 'LLM 어시스턴트/Blocks/Tool Permission',
  id: 'assistant-tool-permission',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatPermission.mdx
};

export const 도구_권한 = show(row(permissionMenu()));
export const 도구_목록 = show(toolList());
