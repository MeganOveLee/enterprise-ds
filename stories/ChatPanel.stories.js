// LLM 어시스턴트/Blocks/Answer Table: 문서는 ChatPanel.mdx. 마크업은 _chatparts.js, CSS는 css/blocks/assistant.css
import { chat, answer } from './_chat.js';
import { docPanel, taskPanel, shapePanel, textPanel, folderPanel, modelTree, emptyPanel, pointPanel } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Blocks/Answer Table',
  id: 'assistant-answer-table',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatPanel.mdx
};

export const 표가_있는_답변 = show(answer());
export const 문서_목록 = show(docPanel());
export const 태스크_목록 = show(taskPanel());
export const 형상_목록 = show(shapePanel());
export const 답변_표 = show(textPanel());
export const 폴더_목록 = show(folderPanel());
export const 결과_트리 = show(modelTree());
export const 포인트_차트 = show(pointPanel());
export const 포인트_표 = show(pointPanel(false));
export const 결과_없음 = show(emptyPanel());
