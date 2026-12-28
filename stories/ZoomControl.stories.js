// 공통/Form/Zoom Control: 문서는 ZoomControl.mdx. 마크업은 _chat.js · _chatparts.js, CSS는 css/components.css
import { row, zoom, zoomMenu } from './_chatparts.js';

const show = (html) => ({ parameters: { controls: { disable: true }, docs: { source: { language: 'html', code: html } } }, render: () => '<div class="sb-llm-parts">' + html + '</div>' });

export default {
  title: '공통/Form/Zoom Control',
  id: 'form-zoom-control',
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 ZoomControl.mdx
};

export const 배율_버튼 = show(row(zoom(), zoomMenu()));
