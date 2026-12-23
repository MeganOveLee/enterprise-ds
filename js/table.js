/* 표: 왼쪽 열 고정 · 열 필터와 걸린 조건 칩 잇기 (DS-ADR-104 · 106)
 *
 * 1. 왼쪽 열 고정: <table class="grid-table" data-ds-freeze="3">
 *    - 왼쪽부터 센 개수만큼의 열에 .is-frozen 을 달고, 열 너비를 재서 붙을 자리(left)를 넣는다
 *    - 열 너비가 바뀌면 다시 잰다. 여러 열을 합친 칸(colspan)은 고정하지 않는다
 *
 * 2. 걸린 조건: 열 필터 줄(.grid-filter-row)의 칸에 data-ds-chip="항목 이름" 을 달면, 값을 건 조건이 같은 표 틀(.table_list)의 .applied-filters 에 칩으로 모인다
 *    - 표 밖 검색 조건 칸은 data-ds-chip="재질" data-ds-chip-for="표 틀 id" 를 함께 단다. 칩에 「조건」으로, 열 필터는 「열」로 적힌다
 *    - 선택 상자는 첫 값(전체)이 아닐 때, 입력칸은 값이 있을 때 걸린 것으로 본다. 입력칸은 Enter 를 누르거나 칸을 벗어나면 걸린다
 *    - 칩의 × 는 그 조건만, [모두 해제]는 모든 조건을 비운다. 걸린 조건이 없으면 칩 줄을 숨긴다
 *    - 조건이 바뀔 때마다 표 틀에서 ds-filter-change 이벤트를 보낸다: detail = [{ name, value, source }]. 줄을 거르는 일은 화면 코드가 맡는다
 *
 * 접근성: 칩을 빼면 포커스는 다음 칩의 ×, 없으면 비운 칸으로 간다
 * 나중에 그린 표는 window.dsTableInit(영역) 으로 직접 붙인다. select.js 를 먼저 불러온다
 */
(function () {
    'use strict';
    var X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M7 7l10 10M17 7L7 17"/></svg>';

    // ── 왼쪽 열 고정 ──
    function freeze(table) {
        if (table._dsFreeze) return;
        table._dsFreeze = true;
        var count = parseInt(table.getAttribute('data-ds-freeze'), 10) || 0;
        function place() {
            var first = table.tHead && table.tHead.rows[0];
            if (!first) return;
            var left = [], sum = 0, i;
            for (i = 0; i < count && first.cells[i]; i++) { left.push(sum); sum += first.cells[i].getBoundingClientRect().width; }
            Array.prototype.forEach.call(table.rows, function (row) {
                for (var c = 0; c < left.length && row.cells[c]; c++) {
                    if (row.cells[c].colSpan > 1) break;
                    row.cells[c].classList.add('is-frozen');
                    row.cells[c].style.left = left[c] + 'px';
                }
            });
        }
        place();
        if (window.ResizeObserver) new ResizeObserver(place).observe(table);
        table._dsFreezePlace = place;
    }

    // ── 걸린 조건 칩 ──
    function isOn(el) { return el.tagName === 'SELECT' ? el.selectedIndex > 0 : el.value.trim() !== ''; }
    function textOf(el) { return el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : el.value.trim(); }
    function visibleControl(el) {
        var wrap = el.closest('.ui-select');
        return (wrap && wrap.querySelector('.ui-select__trigger')) || el;
    }

    function filters(box) {
        var bar = box.querySelector('.applied-filters');
        if (!bar || box._dsFilters) return;
        var list = bar.querySelector('.applied-filters__list');
        var clearAll = bar.querySelector('.btn');
        var outside = box.id ? document.querySelectorAll('[data-ds-chip-for="' + box.id + '"]') : [];
        var inside = box.querySelectorAll('.grid-filter-row [data-ds-chip]');
        if (!list || (!outside.length && !inside.length)) return;
        box._dsFilters = true;
        var controls = Array.prototype.map.call(outside, function (el) { return { el: el, source: '조건' }; })
            .concat(Array.prototype.map.call(inside, function (el) { return { el: el, source: '열' }; }));
        var busy = false;

        function reset(el) {
            if (el.tagName === 'SELECT') el.selectedIndex = 0; else el.value = '';
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        }
        function draw() {
            if (busy) return;
            var on = controls.filter(function (c) { return isOn(c.el); });
            list.textContent = '';
            on.forEach(function (c) {
                var name = c.el.getAttribute('data-ds-chip') + ': ' + textOf(c.el);
                var li = document.createElement('li');
                li.className = 'applied-filters__chip';
                li.appendChild(document.createTextNode(name));
                var src = document.createElement('span');
                src.className = 'applied-filters__src';
                src.textContent = c.source;
                li.appendChild(src);
                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'applied-filters__remove';
                btn.setAttribute('aria-label', name + ' 조건 빼기');
                btn.innerHTML = X;
                btn.addEventListener('click', function () {
                    var at = Array.prototype.indexOf.call(list.children, li);
                    reset(c.el);
                    var next = list.children[Math.min(at, list.children.length - 1)];
                    (next ? next.querySelector('.applied-filters__remove') : visibleControl(c.el)).focus();
                });
                li.appendChild(btn);
                list.appendChild(li);
            });
            bar.hidden = !on.length;
            controls.forEach(function (c) { if (c.source === '열' && c.el.tagName !== 'SELECT') c.el.classList.toggle('is-applied', isOn(c.el)); });
            box.dispatchEvent(new CustomEvent('ds-filter-change', {
                bubbles: true,
                detail: on.map(function (c) { return { name: c.el.getAttribute('data-ds-chip'), value: textOf(c.el), source: c.source }; })
            }));
        }
        controls.forEach(function (c) { c.el.addEventListener('change', draw); });
        if (clearAll) clearAll.addEventListener('click', function () {
            var first = controls.filter(function (c) { return isOn(c.el); })[0];
            busy = true;
            controls.forEach(function (c) { if (isOn(c.el)) reset(c.el); });
            busy = false;
            draw();
            if (first) visibleControl(first.el).focus();
        });
        draw();
    }

    function init(root) {
        root = root || document;
        root.querySelectorAll('.grid-table[data-ds-freeze]').forEach(freeze);
        root.querySelectorAll('.table_list').forEach(filters);
    }
    window.dsTableInit = init;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
    else init();
})();
