// LLM 어시스턴트/Blocks/Detail Card: 문서는 ChatDetail.mdx. 마크업은 _chatparts.js, CSS는 css/blocks/assistant.css
import { chat } from './_chat.js';
import { detail, relatedPanel, relatedEmpty, similar } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => chat(html) });

export default {
  title: 'LLM 어시스턴트/Blocks/Detail Card',
  id: 'assistant-detail-card',
  globals: { brand: 'assistant' },   // 제품 전용 부품은 브랜드를 고정한다
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ChatDetail.mdx
};

export const 부품 = show(detail('part'));
export const 문서 = show(detail('document'));
export const 도면 = show(detail('drawing'));
export const CAD_파트 = show(detail('cad'));
export const ECR = show(detail('ecr'));
export const ECN = show(detail('ecn'));
export const 프로젝트 = show(detail('project'));
export const 태스크 = show(detail('task'));
export const 관련_문서 = show(relatedPanel());
export const 관련_없음 = show(relatedEmpty());
export const 유사_부품 = show(similar());
