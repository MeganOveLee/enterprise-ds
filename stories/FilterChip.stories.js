// 공통/Form/Filter Chip: 문서는 FilterChip.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/components.css
import { row, pick } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: '공통/Form/Filter Chip',
  id: 'form-filter-chip',
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 FilterChip.mdx
};

export const 하나_고르기 = show(row(pick('일'), pick('주', true), pick('월')));
export const 상태_고르기 = show(row(pick('전체', true), pick('지연 1', false, 'late'), pick('진행 중 2', false, 'progress'), pick('완료 1', false, 'done')));
