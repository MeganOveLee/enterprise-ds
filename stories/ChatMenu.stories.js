// LLM 어시스턴트/Navigation/Menu Bar: 문서는 ChatMenu.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/blocks/assistant.css
import { menubar } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: 'LLM 어시스턴트/Navigation/Menu Bar',
  id: 'assistant-menu-bar',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatMenu.mdx
};

export const 메뉴_바 = show(menubar('파일'));
