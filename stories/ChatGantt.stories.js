// LLM 어시스턴트/Blocks/Gantt Chart: 문서는 ChatGantt.mdx. 마크업은 _chatparts.js, CSS는 css/blocks/assistant.css
import { gantt, ganttHead, ganttTools, ganttMain, ganttLegend } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: 'LLM 어시스턴트/Blocks/Gantt Chart',
  id: 'assistant-gantt-chart',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatGantt.mdx
};

export const 표와_막대 = show(gantt(ganttMain()));
export const 머리 = show(gantt(ganttHead()));
export const 도구_줄 = show(gantt(ganttTools()));
export const 범례 = show(gantt(ganttLegend()));
