// LLM 어시스턴트/Display/Gantt Bar: 문서는 ChatGanttBar.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/blocks/assistant.css
import { ganttBars } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: 'LLM 어시스턴트/Display/Gantt Bar',
  id: 'assistant-gantt-bar',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatGanttBar.mdx
};

export const 막대 = show(ganttBars());
