// 공통/Data Display/Splitter: 문서는 Splitter.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/components.css
import { divider } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: '공통/Data Display/Splitter',
  id: 'data-display-splitter',
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Splitter.mdx
};

export const 두_영역 = show(divider());
