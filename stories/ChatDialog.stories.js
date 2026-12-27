// LLM 어시스턴트/Blocks/Dialog: 문서는 ChatDialog.mdx. 마크업은 _chatparts.js, CSS는 css/blocks/assistant.css
import { askDialog, approveDialog, linkDialog, folderDialog, listDialog, helpDialog, keysDialog } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: 'LLM 어시스턴트/Blocks/Dialog',
  id: 'assistant-dialog',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatDialog.mdx
};

export const 새_대화 = show(askDialog('new'));
export const 문서_삭제 = show(askDialog('delete'));
export const 답변_중 = show(askDialog('busy'));
export const 실행_승인 = show(approveDialog());
export const 연결_창 = show(linkDialog());
export const 연결_창_불러오는_중 = show(linkDialog('loading'));
export const 연결_창_오류 = show(linkDialog('error'));
export const 폴더_이동 = show(folderDialog());
export const 모두_보기 = show(listDialog());
export const 도움말 = show(helpDialog());
export const 단축키 = show(keysDialog());
