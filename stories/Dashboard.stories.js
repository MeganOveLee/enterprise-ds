// Blocks/Dashboard: 문서 화면은 Dashboard.mdx. 홈 · 대시보드 카드 안에 넣는 부품 (숫자 카드 · 쌓은 막대 차트 · 범례 · AI 추천 줄)
// 막대는 js/chart.js 가 표의 숫자를 읽어 그린다. 추천 이유는 Tooltip의 「제목 + 본문」을 그대로 쓴다
import { dashIcon } from './_dashicon.js';
import { shot } from './_flow.js';

const SPARK = '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M8.33 2.92l1.84 5.25L15.42 10l-5.25 1.83-1.84 5.25-1.83-5.25L1.25 10 6.5 8.17zM15.83 2.08l.75 2.17 2.17.75-2.17.75-.75 2.17-.75-2.17L12.92 5l2.16-.75z"/></svg>';
let uid = 0;

const stat = ([icon, title, desc, n]) => '<div class="stat-card"><span class="stat-card__icon">' + dashIcon(icon) + '</span>' +
  '<div class="stat-card__text"><h3 class="stat-card__title">' + title + '</h3><p class="stat-card__desc">' + desc + '</p></div>' +
  '<p class="stat-card__value">' + n + '<span class="stat-card__unit">건</span></p></div>';
const STATS = [
  ['approval', '결재 대기', '확인이 필요한 결재 업무', 5],
  ['activity', '활동 업무', '진행 중인 설계 변경 활동', 3],
  ['task', '나의 태스크', '나에게 배정된 프로젝트 태스크', 5],
];
const stats = () => '<div class="card-grid card-grid--3">\n' + STATS.map(stat).join('\n') + '\n</div>';

const SERIES = [['done', '완료'], ['in-progress', '진행 중'], ['overdue', '기한 지남']];
const MONTHS = [['5월', 4, 0, 0], ['6월', 6, 0, 0], ['7월', 5, 0, 0], ['8월', 7, 0, 0], ['9월', 6, 0, 1], ['10월', 2, 1, 1]];
const legend = () => '<ul class="chart-legend">' + SERIES.map(([k, t]) => '<li data-series="' + k + '">' + t + '</li>').join('') + '</ul>';
const chart = () => '<div class="bar-chart" data-ds-chart>\n  <table class="bar-chart__data">\n    <caption>월별 설계 변경 활동 건수</caption>\n    <thead><tr><th scope="col">월</th>' +
  SERIES.map(([k, t]) => '<th scope="col" data-series="' + k + '">' + t + '</th>').join('') + '</tr></thead>\n    <tbody>\n' +
  MONTHS.map(([m, ...v]) => '      <tr><th scope="row">' + m + '</th>' + v.map((n) => '<td>' + n + '</td>').join('') + '</tr>').join('\n') + '\n    </tbody>\n  </table>\n</div>';
const chartCard = () => '<section class="card">\n<div class="card-header"><h2 class="card-title">설계 변경 활동</h2>' + legend() + '</div>\n' + chart() + '\n</section>';

const action = (label, reason, open) => { const id = 'ai-why-' + (++uid); return '<span class="has-tooltip"><button type="button" class="btn btn--secondary btn--outlined" aria-describedby="' + id + '">' + label + '</button>' +
  '<span class="tooltip tooltip--rich tooltip--bottom tooltip--end' + (open ? ' is-open' : '') + '" role="tooltip" id="' + id + '"><b class="tooltip__title">추천 이유</b><span class="tooltip__body">' + reason + '</span></span></span>'; };
const bar = (open) => '<div class="ai-bar" role="group" aria-label="AI 어시스턴트 추천">\n<span class="ai-bar__name">' + SPARK + 'AI 어시스턴트</span>\n<span class="ai-bar__actions">' +
  action('담당자에게 메일', '작성자가 시험 성적서를 아직 올리지 않았습니다.') + action('일정 변경 요청', '마감이 내일인데 검토 의견이 아직 등록되지 않았습니다.', open) + '</span>\n</div>';

export default {
  title: '공통/Blocks/Dashboard',
  id: 'blocks-dashboard',
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Dashboard.mdx
  parameters: { controls: { disable: true }, docs: { source: { language: 'html' } } },
};
const ex = (code, view, w, h) => ({ parameters: { docs: { source: { code: code() } } }, render: () => shot('<div class="dash-stage">' + view() + '</div>', w, h) });
export const 숫자_카드 = ex(stats, stats, 1040, 120);
export const 월별_막대 = ex(chartCard, chartCard, 640, 378);
export const AI_추천 = ex(() => bar(false), () => bar(true), 420, 160);
