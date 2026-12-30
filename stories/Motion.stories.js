// Foundation/Motion: 문서 화면은 Motion.mdx. 여기에는 되풀이하는 움직임의 Do · Don't 만 두고, 예시는 Interaction.stories.js 에 있다
import { fileIcon } from './_fileicon.js';
import { doDont } from './_dodont.js';


// 업로더 파일 줄: pct 가 있으면 올리는 중(막대 + %), 없으면 올린 파일(이름 = 내려받기 링크)
const file = (n, pct, size) => '<li class="file-item">' + fileIcon(n) +
  (pct === undefined ? '<a href="#" class="file-name">' + n + '</a>'
    : '<span class="file-name">' + n + '</span><progress max="100" value="' + pct + '" aria-label="' + n + ' 올리는 중">' + pct + '%</progress>') +
  '<span class="file-size">' + (pct === undefined ? size : pct + '% · ' + size) + '</span></li>';
const uploader = (rows) => '<div class="resumable"><ul class="fileList">' + rows.map((r) => file(...r)).join('') + '</ul></div>';

const status = (k) =>
  '<div class="status-block status-block--' + k + '"><div class="status-segments status-segments--' + k + '" aria-hidden="true">' +
  '<span class="status-segments__bar"></span>'.repeat(5) + '</div><span class="status-text"></span></div>';
const planText = (pct, plan) => '진행률 ' + pct + '%, 계획 ' + plan + '%, ' + (plan > pct ? (plan - pct) + '%p 늦음' : plan < pct ? (pct - plan) + '%p 빠름' : '계획대로');
const bar = (k, pct, name, plan) =>
  '<div class="progress-bar progress-bar--' + k + '" role="progressbar" aria-label="' + name + ' 진행률" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100"' +
  (plan === undefined ? '' : ' aria-valuetext="' + planText(pct, plan) + '"') + '>' +
  '<div class="pbar-fill" style="width:' + pct + '%"></div><span class="progress-bar__label">' + pct + '%</span>' +
  (plan === undefined ? '' : '<span class="progress-bar__plan" style="--plan:' + plan + '%" aria-hidden="true"></span>') + '</div>';
// 진행 현황 한 줄: PLM 웹 › 프로젝트 상세와 같은 마크업(상태 표시 + 「전체 진행률」 머리 + 계획 표식 막대). 머리 글자 배치만 화면 쪽 스타일이라 여기선 인라인
const meta = (pct, plan) => '<div style="display:flex;align-items:baseline;gap:12px;font-size:var(--body-sm);color:var(--color-text-muted)">' +
  '<b style="font-size:var(--body-md);font-weight:var(--font-weight-semibold);color:var(--color-text-base)">전체 진행률</b>' +
  '<span>계획 ' + plan + '% · 실적 ' + pct + '%' + (plan > pct ? ' · <b style="font-weight:var(--font-weight-semibold);color:var(--color-text-danger-bold)">' + (plan - pct) + '%p 늦음</b>' : '') + '</span></div>';
const summary = (k, pct, plan) => '<div class="progress-row" style="gap:var(--spacing-24)">' + status(k) +
  '<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px">' + meta(pct, plan) + '<div class="progress-row">' + bar(k, pct, '전체', plan) + '</div></div></div>';

export default {
  title: '공통/Foundation/Motion',
  id: 'foundation-motion',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Motion.mdx
  parameters: { docs: { source: { language: 'html' } } },
};

const UP = [['BRK-20417_조립사양_B2.pdf', undefined, '1.8 MB'], ['BRK-20417_캘리퍼.dwg', 64, '3.2 / 5.0 MB']];

// Do · Don't: 근거: 규칙 「Shimmer는 처리 중에만 사용합니다」 · 「한 자리에는 박자 하나만 둡니다」. 한 쌍은 같은 화면에서 한 가지만 다르게
const UP_DONE_LIGHT = [['BRK-20417_조립사양_B2.pdf', 100, '1.8 MB'], UP[1]];   // Don't: 다 올린 줄에도 막대와 빛이 남은 모습
// 지연 쌍: PLM 웹 › 프로젝트 상세의 전체 진행률 + 지연 태스크 두 줄. 두 칸의 차이는 태스크 줄의 지연 표시뿐
const TASKS = [['설계 검토(DR) 자료 준비', 40], ['시작품 발주', 20]];
const CHIP = '<span class="status-chip status-chip--danger">지연</span>';
const wide = (h) => '<div style="width:100%">' + h + '</div>';
const delayDetail = (mark) => '<div class="sb-delay">' + summary('delay', 58, 64) +
  '<p class="sb-delay__count">지연 태스크 <b>2건</b></p><ul class="sb-delay__list">' +
  TASKS.map(([n, pct]) => '<li class="progress-row sb-delay__row"><span>' + n + '</span>' + bar('delay', pct, n) + mark + '</li>').join('') + '</ul></div>';
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    { title: '빛(Shimmer)은 지금 처리 중인 곳에만 씁니다',
      do: [wide(uploader(UP)), '올리는 중인 파일 막대에만 빛이 지나갑니다. 다 올린 파일 줄은 움직이지 않습니다.'],
      dont: [wide(uploader(UP_DONE_LIGHT)), '다 올린 파일 줄에도 빛이 지나가면 아직 올리는 중으로 읽힙니다.'] },
    { title: '경고 깜빡임은 화면의 대표 막대 한 곳에만 씁니다',
      do: [delayDetail(CHIP), '맨 위 전체 진행률만 깜빡입니다. 태스크 줄의 지연은 상태 칩으로 알립니다.'],
      dont: [delayDetail(status('delay')), '태스크 줄까지 함께 깜빡이면 어디를 먼저 봐야 할지 알 수 없습니다.'] },
  ]),
};
