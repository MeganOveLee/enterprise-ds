// Feedback/Alert: 문서 화면은 Alert.mdx. 여기 스토리는 MDX 카드 안에 들어가는 예시 · 전체 상태 · Playground
import { matrix } from './_matrix.js';
import { windchill, isOotb } from './_windchill.js';
import { doDont } from './_dodont.js';

// 상태 아이콘 = Figma Icons 세트와 같은 모양(16 격자, 선 1): info · check · alert-triangle · x-circle · x
const svg = (d) => '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
const I = {
  info: '<circle cx="8" cy="8" r="5.56"/><path d="M8 8v2.22M8 5.78h.01"/>',
  success: '<path d="m3.56 8 2.77 2.78 6.11-6.11"/>',
  warning: '<path d="M7.05 3.48 2.35 11.33a1.11 1.11 0 0 0 .95 1.67h9.4a1.11 1.11 0 0 0 .95-1.67L8.95 3.48a1.11 1.11 0 0 0-1.9 0z"/><path d="M8 6.33v2.23M8 10.78h.01"/>',
  danger: '<circle cx="8" cy="8" r="5.56"/><path d="m6.33 6.33 3.34 3.34m0-3.34-3.34 3.34"/>',
  close: '<path d="m4.67 4.67 6.66 6.66m0-6.66-6.66 6.66"/>',
};
const ICON = { info: 'info', success: 'success', warning: 'warning', danger: 'danger', brand: 'info', neutral: 'info' };   // 브랜드 · 중립은 정보 아이콘
const ROLE = { danger: 'alert' };   // 바로 알려야 하는 것만 alert, 나머지는 status

// 줄 하나: status: info · success · warning · danger · brand · neutral. list = 설명 안 목록(여러 건)
const alert = ({ status = 'info', title = '', desc = '', list = null, close = false, plain = false } = {}) =>
  '<div class="alert' + (status !== 'info' ? ' alert--' + status : '') + (plain ? ' alert--plain' : '') + '" role="' + (ROLE[status] || 'status') + '">' +
  '<span class="alert__icon">' + svg(I[ICON[status]]) + '</span>' +
  '<div class="alert__body">' + (title ? '<strong class="alert__title">' + title + '</strong>' : '') +
  (list ? '<div class="alert__desc"><ul>' + list.map((t) => '<li>' + t + '</li>').join('') + '</ul></div>' : desc ? '<span class="alert__desc">' + desc + '</span>' : '') + '</div>' +
  (close ? '<button type="button" class="btn btn--secondary btn--transparent btn--icon alert__close" aria-label="알림 닫기">' + svg(I.close) + '</button>' : '') +
  '</div>';
const stack = (items, w = '640px') => '<div style="display:flex;flex-direction:column;gap:8px;max-width:' + w + '">' + items.join('') + '</div>';

// Windchill OOTB: 공지사항 등록 창의 필드 이름과 버튼 이름을 쓴다
const WC = windchill([['문서 명을 입력해 주십시오', '제목을 입력해 주십시오'], ['문서 구분을 선택해 주십시오', '게시 시작일을 입력해 주십시오'], ['문서 명', '제목'], ['문서 구분', '게시 시작일'], ['검색 결과는 최근 1년 문서만 표시됩니다', '필수 필드를 모두 입력해 주십시오'], ['기간을 바꾸면 이전 문서도 검색할 수 있습니다.', '별표가 붙은 필드를 확인해 주십시오.'], ['결재선이 지정되지 않았습니다', '필수 필드가 비어 있습니다'], ['결재선을 지정한 뒤 다시 요청해 주십시오.', '별표가 붙은 필드를 입력한 뒤 다시 [마침]을 눌러 주십시오.'], ['결재선을 지정해야 결재를 요청할 수 있는데,', '필수 필드를 입력해야 등록할 수 있는데,'], ['저장하지 못했습니다', '등록하지 못했습니다'], ['다시 저장해 주십시오', '다시 [마침]을 눌러 주십시오']]);

export default {
  title: '공통/Feedback/Alert',
  id: 'feedback-alert',   // 메뉴 자리가 바뀌어도 주소는 그대로
  tags: ['!dev', '!autodocs'],   // 메뉴에는 문서 한 장만, 문서는 Alert.mdx
  decorators: [WC.decorator],
  parameters: { docs: { source: { language: 'html', transform: WC.transform } } },
};

// ── 예시 ──
const ddField = (label, id, err = '') => '<div class="form-grid-2" style="grid-template-columns:1fr"><div class="ff-field"><label class="search-label" for="' + id + '">' + label + '</label><div class="td">' +
  '<input class="input" id="' + id + '"' + (err ? ' aria-invalid="true" aria-describedby="' + id + '-err"' : '') + '>' + (err ? '<span class="field-error-msg" id="' + id + '-err">' + err + '</span>' : '') + '</div></div></div>';
export const 입력_확인 = {
  render: () => stack([alert({ status: 'danger', title: '필수 항목을 모두 입력해 주십시오' }), ddField('문서 명', 'al-v1', '문서 명을 입력해 주십시오')]),
};
export const 안내 = {
  render: () => stack([
    alert({ status: 'warning', title: '결재 중인 문서는 수정할 수 없습니다', desc: '결재가 끝나거나 회수한 뒤에 수정해 주십시오.' }),
    alert({ status: 'info', title: '검색 결과는 최근 1년 문서만 표시됩니다', desc: '기간을 바꾸면 이전 문서도 검색할 수 있습니다.' }),
  ]),
};
export const 결과 = {
  render: () => stack([alert({ status: 'success', title: '12건이 일괄 등록되었습니다' })]),
};
export const 공지 = {
  render: () => stack([alert({ status: 'brand', title: '결재선을 저장해 두고 다시 쓸 수 있습니다', close: true })]),
};

// ── Do · Don't (① ② ③) ── 미리보기만, 코드는 위 예시 카드에
const col = (items) => '<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px">' + items.join('') + '</div>';
export const 사용_지침 = {
  parameters: { controls: { disable: true } },
  render: () => doDont([
    // ① 쌓이는 알림은 Toast. Alert는 화면 안 자리에 남는 안내라 한 영역에 하나
    { title: '한 영역에는 Alert를 하나만 둡니다',
      do: [col([alert({ status: 'danger', title: '필수 항목 2개가 비어 있습니다', list: ['문서 명을 입력해 주십시오.', '문서 구분을 선택해 주십시오.'] })]),
        '알릴 내용이 여러 건이면 Alert 하나의 설명 안에 목록으로 모읍니다.'],
      dont: [col([alert({ status: 'danger', title: '문서 명을 입력해 주십시오' }), alert({ status: 'danger', title: '문서 구분을 선택해 주십시오' })]),
        'Alert를 여러 개 쌓으면 내용이 밀려 무엇부터 읽을지 알 수 없습니다.'] },
    // ② 상태 색 = 내용의 뜻(구성 「상태」 정의). 근거: Microsoft · Atlassian(경고 = 생길 수 있는 문제, 오류 = 이미 생긴 문제)
    { title: '상태 색은 내용에 맞춥니다',
      do: [col([alert({ status: 'danger', title: '저장하지 못했습니다', desc: '네트워크 연결을 확인한 뒤 다시 저장해 주십시오.' })]),
        '오류 · 실패는 위험(.alert--danger)으로 표시합니다.'],
      dont: [col([alert({ status: 'warning', title: '저장하지 못했습니다', desc: '네트워크 연결을 확인한 뒤 다시 저장해 주십시오.' })]),
        '저장 실패처럼 이미 일어난 오류를 경고로 표시하지 않습니다. 경고는 할 수 없는 일이나 주의할 조건을 알릴 때 씁니다.'] },
    // ③ 근거: Visa Banner(바로 조치할 중요한 오류에서만 닫기를 뺌)
    { title: '꼭 해결해야 하는 오류에는 닫기 버튼을 두지 않습니다',
      do: [col([alert({ status: 'danger', title: '결재선이 지정되지 않았습니다', desc: '결재선을 지정한 뒤 다시 요청해 주십시오.' })]),
        '해결해야 다음 단계로 갈 수 있는 오류는 원인을 해결할 때까지 남겨 두고, 해결할 방법을 함께 적습니다.'],
      dont: [col([alert({ status: 'danger', title: '결재선이 지정되지 않았습니다', desc: '결재선을 지정한 뒤 다시 요청해 주십시오.', close: true })]),
        '결재선을 지정해야 결재를 요청할 수 있는데, 닫기 버튼을 누르면 이 안내가 사라집니다.'] },
  ]),
};

// ── 전체 상태: 행 = 상태, 열 = 모양 ── 오류(위험)에는 닫기 버튼을 두지 않음(Do · Don't ③)
const STATES = [['정보', 'info'], ['성공', 'success'], ['경고', 'warning'], ['위험', 'danger'], ['브랜드', 'brand'], ['중립', 'neutral']];
export const 전체_상태 = {
  render: () => matrix(['테두리 (기본)', '테두리 없음 (.alert--plain)', '설명 · 닫기'],
    STATES.map(([name, s]) => [name, [
      alert({ status: s, title: name + ' 알림' }),
      alert({ status: s, plain: true, title: name + ' 알림' }),
      alert({ status: s, title: name + ' 알림', desc: '설명은 14px Regular로 씁니다.', close: s !== 'danger' }),
    ]]), { wide: true, full: true }),
};

// ── Playground ──
export const Playground = {
  argTypes: {
    status: { control: 'inline-radio', options: ['info', 'success', 'warning', 'danger', 'brand', 'neutral'], description: '상태: `.alert--{상태}`(info는 기본이라 클래스가 없습니다). 위험에만 role="alert"를 붙입니다' },
    plain: { control: 'boolean', description: '테두리 없음: `.alert--plain`' },
    title: { control: 'text', description: '제목: `.alert__title` (16px SemiBold)' },
    desc: { control: 'text', description: '설명: `.alert__desc` (14px Regular, 비우면 표시하지 않습니다)' },
    close: { control: 'boolean', description: '닫기 버튼: `.alert__close` (아이콘 버튼 28 + aria-label). 위험에는 두지 않습니다' },
  },
  args: { status: 'info', plain: false, title: '검색 결과는 최근 1년 문서만 표시됩니다', desc: '기간을 바꾸면 이전 문서도 검색할 수 있습니다.', close: false },
  render: (a) => stack([alert(a)]),
};
const optSrc = (code) => ({ controls: { disable: true }, docs: { source: { language: 'html', code } } });

// ── 시안: A 옅은 바탕(추천, 위 「안내」) · B 왼쪽 띠 · C 맨 위 배너 ──
const optAlert = (cls) => alert({ status: 'warning', title: '결재선이 비어 있습니다', desc: '결재 요청 전에 결재자를 한 명 이상 지정해 주십시오.' }).replace('class="alert', 'class="alert ' + cls);
const optBanner = () => alert({ status: 'info', desc: '11월 9일(일) 02:00–04:00 시스템 점검으로 접속할 수 없습니다.', close: true }).replace('class="alert', 'class="alert alert--banner');
export const 시안_왼쪽_띠 = { parameters: optSrc(optAlert('alert--stripe')), render: () => '<div class="sb-field--wide">' + optAlert('alert--stripe') + '</div>' };
export const 시안_맨_위_배너 = { parameters: optSrc(optBanner()), render: () => optBanner() };
