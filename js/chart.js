/* 쌓은 막대 차트: 표에 적은 숫자로 막대를 그린다 (Blocks/Dashboard)
 *
 *   <div class="bar-chart" data-ds-chart>
 *     <table class="bar-chart__data">
 *       <caption>월별 설계 변경 활동 건수</caption>
 *       <thead><tr><th>월</th><th data-series="done">완료</th><th data-series="in-progress">진행 중</th><th data-series="overdue">기한 지남</th></tr></thead>
 *       <tbody><tr><th>5월</th><td>4</td><td>0</td><td>0</td></tr> … </tbody>
 *     </table>
 *   </div>
 *
 * - 한 줄이 막대 하나, 한 열이 상태 하나다. 왼쪽 열부터 아래에 쌓는다. 0인 칸은 그리지 않는다
 * - 세로 눈금은 가장 큰 합계에 맞춰 1 · 2 · 5 단위로 정한다
 * - 막대 그림은 스크린 리더에서 숨기고, 표는 화면에서만 숨긴다
 * - 숫자를 바꾼 뒤나 나중에 그린 차트는 window.dsChartInit(영역) 으로 다시 그린다
 */
(function () {
    'use strict';
    function el(cls, text) {
        var n = document.createElement('div');
        n.className = cls;
        if (text !== undefined) n.textContent = text;
        return n;
    }
    // 눈금 간격: 네 칸 안팎이 되는 1 · 2 · 5 × 10ⁿ. 건수라 1보다 작게 나누지 않는다
    function stepOf(max) {
        var raw = Math.max(max / 4, 1), ten = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), k = raw / ten;
        return (k <= 1 ? 1 : k <= 2 ? 2 : k <= 5 ? 5 : 10) * ten;
    }
    function draw(chart) {
        var table = chart.querySelector('.bar-chart__data');
        if (!table || !table.tHead || !table.tBodies[0]) return;
        var heads = Array.prototype.slice.call(table.tHead.rows[0].cells, 1);
        var rows = Array.prototype.map.call(table.tBodies[0].rows, function (tr) {
            var values = Array.prototype.slice.call(tr.cells, 1).map(function (td) { return Math.max(0, parseFloat(td.textContent.replace(/,/g, '')) || 0); });
            return { label: tr.cells[0].textContent.trim(), values: values, total: values.reduce(function (a, b) { return a + b; }, 0) };
        });
        var most = rows.reduce(function (m, r) { return Math.max(m, r.total); }, 0);
        var step = stepOf(most), top = Math.max(Math.ceil(most / step), 1) * step;
        var plot = el('bar-chart__plot');
        plot.setAttribute('aria-hidden', 'true');
        for (var v = 0; v <= top; v += step) {
            var line = el('bar-chart__line' + (v ? '' : ' bar-chart__line--base')), tick = el('bar-chart__tick', v.toLocaleString());
            line.style.bottom = tick.style.bottom = (v / top * 100) + '%';
            plot.appendChild(line); plot.appendChild(tick);
        }
        rows.forEach(function (r) {
            var col = el('bar-chart__column');
            col.appendChild(el('bar-chart__total', r.total.toLocaleString()));
            for (var i = r.values.length - 1; i >= 0; i--) {   // 위에서 아래로 놓으므로 마지막 열부터
                if (!r.values[i]) continue;
                var bar = el('bar-chart__bar');
                bar.setAttribute('data-series', (heads[i] && heads[i].getAttribute('data-series')) || 'done');
                bar.style.height = (r.values[i] / top * 100) + '%';
                col.appendChild(bar);
            }
            col.appendChild(el('bar-chart__label', r.label));
            plot.appendChild(col);
        });
        var old = chart.querySelector('.bar-chart__plot');
        if (old) chart.replaceChild(plot, old); else chart.appendChild(plot);
        chart.classList.add('is-ready');
    }
    function init(scope) { Array.prototype.forEach.call((scope || document).querySelectorAll('[data-ds-chart]'), draw); }
    window.dsChartInit = init;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); }); else init();
})();
