// LLM 어시스턴트/Display/Message: 문서는 ChatMessage.mdx. 마크업은 _chat.js, CSS는 css/blocks/assistant.css
import { chat, message, messageEdit } from './_chat.js';
import { sentImage, sentFile } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Display/Message',
  id: 'assistant-chat-message',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatMessage.mdx
};

export const 기본 = show(message('승인된 브래킷 부품 찾아 줘'));
export const 마우스_올림 = show(message('승인된 브래킷 부품 찾아 줘', { hover: true }));
export const 긴_글 = show(message('승인된 브래킷 부품 중에 알루미늄으로 만든 것만 찾고, 최근 한 달 안에 수정한 부품을 먼저 보여 줘. 부품마다 들어간 도면 번호도 같이 적어 줘'));
export const 고치는_중 = show(messageEdit('승인된 브래킷 부품만 찾아 줘'));
export const 그림_첨부 = show(sentImage());
export const 파일_첨부 = show(sentFile());
