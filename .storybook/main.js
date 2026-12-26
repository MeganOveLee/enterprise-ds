/** Enterprise DS: Storybook 설정 (HTML 프레임워크, 리액트 없음) */
export default {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.js'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/html-vite', options: {} },
  // js/datepicker.js 는 일반 <script>로 읽는다 (JSP와 같은 방식) → preview-head.html
  // 링크 미리보기 · 처음 열 때 탭 제목
  title: 'Enterprise Design System',
  staticDirs: [{ from: '../js', to: '/ds-js' }],
};
