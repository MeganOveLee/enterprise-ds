// LLM 어시스턴트/Input/Attachments: 문서는 ChatAttachment.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/blocks/assistant.css
import { chat, composer } from './_chat.js';
import { attachFile, attachImage, sentImage, sentFile } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Input/Attachments',
  id: 'assistant-attachments',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatAttachment.mdx
};

export const 보내기_전_파일 = show(composer({ files: attachFile() }));
export const 보내기_전_이미지 = show(composer({ files: attachImage() }));
export const 보낸_이미지 = show(sentImage());
export const 보낸_파일 = show(sentFile());
