/* 표: 왼쪽 열 고정 · 열 필터와 걸린 조건 칩 잇기 (DS-ADR-104 · 106) · 열 너비 조절 · 행 선택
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
 * 3. 열 너비 조절: <table class="grid-table" data-ds-resize>
 *    - 머리 첫 줄의 칸마다 오른쪽 끝에 손잡이(.grid-resize)를 넣는다. 앞 열(No. · 체크박스) · 합친 칸 · 마지막 열은 뺀다
 *    - 손잡이를 끌면 그 열만 넓어지고 좁아진다. 표가 틀보다 넓어지면 틀(.table_list--scroll-x) 안에서 가로로 밀리고, 좁으면 마지막 열이 남은 자리를 채운다
 *    - 키보드는 손잡이에서 ← → (16씩). 가장 좁은 너비는 56이고, 처음부터 더 좁은 열은 그 너비까지
 *    - 너비가 바뀌면 표에서 ds-column-resize 이벤트를 보낸다: detail = { index, width }. 바뀐 너비를 기억하는 일은 화면 코드가 맡는다
 *
 * 4. 행 선택: <table class="grid-table" data-ds-select>
 *    - 체크 열(td.is-lead 의 체크박스)이 있는 표에서 행 아무 데나 누르면 그 행이 체크된다. 링크 · 버튼 · 입력칸 · 글자를 끌어 고를 때는 체크하지 않는다
 *    - 체크한 행에 .is-selected 와 aria-selected 를 달고, 머리의 전체 선택(부분 선택 포함)을 맞춘다
 *    - 체크가 바뀌면 체크박스의 change 이벤트가 그대로 일어난다. 키보드는 체크박스에서 Space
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

    // ── 열 너비 조절 ──
    var MIN_COL = 56, STEP = 16;
    function resizable(table) {
        var head = table.tHead && table.tHead.rows[0];
        var cols = table.querySelectorAll('colgroup > col');
        if (!head || table._dsResize || cols.length !== head.cells.length) return;
        table._dsResize = true;
        var last = cols.length - 1, widths = null, first = null;

        // 처음 끌 때 지금 보이는 너비를 열마다 적어 둔다: 한 열만 바뀌고 나머지는 그대로 있게
        function measure() {
            if (!widths) { widths = Array.prototype.map.call(head.cells, function (c) { return c.offsetWidth; }); first = widths.slice(); }   // 줄여 그린 표(transform)에서도 실제 너비
        }
        function apply() {
            var sum = 0;
            widths.forEach(function (w, i) { sum += w; cols[i].style.width = i === last ? 'auto' : w + 'px'; });
            table.style.width = sum + 'px';
            table.style.minWidth = '100%';
        }
        function set(i, width, handle) {
            widths[i] = Math.max(Math.min(MIN_COL, first[i]), Math.round(width));   // 처음부터 좁은 열은 그 너비까지
            apply();
            handle.setAttribute('aria-valuenow', widths[i]);
        }
        function tell(i) { table.dispatchEvent(new CustomEvent('ds-column-resize', { bubbles: true, detail: { index: i, width: widths[i] } })); }

        Array.prototype.forEach.call(head.cells, function (th, i) {
            var name = th.textContent.trim();
            if (i === last || !name || th.colSpan > 1 || th.classList.contains('is-lead')) return;
            var handle = document.createElement('span');
            handle.className = 'grid-resize';
            handle.tabIndex = 0;
            handle.setAttribute('role', 'separator');
            handle.setAttribute('aria-orientation', 'vertical');
            handle.setAttribute('aria-label', name + ' 열 너비');
            handle.setAttribute('aria-valuemin', Math.min(MIN_COL, th.offsetWidth));
            handle.setAttribute('aria-valuenow', th.offsetWidth);
            handle.addEventListener('click', function (e) { e.stopPropagation(); });   // 정렬하는 머리에서 끌기가 정렬로 이어지지 않게
            handle.addEventListener('keydown', function (e) {
                if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                e.preventDefault();
                e.stopPropagation();
                measure();
                set(i, widths[i] + (e.key === 'ArrowRight' ? STEP : -STEP), handle);
                tell(i);
            });
            handle.addEventListener('pointerdown', function (e) {
                if (e.button) return;
                e.preventDefault();
                measure();
                var from = e.clientX, start = widths[i], zoom = th.getBoundingClientRect().width / th.offsetWidth || 1;
                handle.setPointerCapture(e.pointerId);
                handle.classList.add('is-resizing');
                function move(ev) { set(i, start + (ev.clientX - from) / zoom, handle); }
                function end() {
                    handle.classList.remove('is-resizing');
                    handle.removeEventListener('pointermove', move);
                    handle.removeEventListener('pointerup', end);
                    handle.removeEventListener('pointercancel', end);
                    if (widths[i] !== start) tell(i);
                }
                handle.addEventListener('pointermove', move);
                handle.addEventListener('pointerup', end);
                handle.addEventListener('pointercancel', end);
            });
            th.appendChild(handle);
        });
    }

    // ── 행 선택 ──
    var SKIP = 'a, button, input, select, textarea, label, summary, [role="button"], [role="separator"], [contenteditable="true"], .ui-select, .ui-datepicker, .checkSelect';
    function selectable(table) {
        if (table._dsSelect) return;
        table._dsSelect = true;
        var ROW = 'td.is-lead input[type="checkbox"]';
        function boxes() { return Array.prototype.slice.call(table.querySelectorAll('tbody ' + ROW)); }
        function sync() {
            var all = table.querySelector('thead .is-lead input[type="checkbox"]');
            var list = boxes(), free = list.filter(function (b) { return !b.disabled; });
            var n = free.filter(function (b) { return b.checked; }).length;
            list.forEach(function (b) {
                var row = b.closest('tr');
                row.classList.toggle('is-selected', b.checked);
                row.setAttribute('aria-selected', String(b.checked));
            });
            if (all) { all.checked = n > 0 && n === free.length; all.indeterminate = n > 0 && n < free.length; }
        }
        table.addEventListener('change', function (e) {
            if (!e.target.matches('.is-lead input[type="checkbox"]')) return;
            if (e.target.closest('thead')) boxes().forEach(function (b) { if (!b.disabled) b.checked = e.target.checked; });
            sync();
        });
        table.addEventListener('click', function (e) {
            var row = e.target.closest('tbody tr');
            if (!row || e.defaultPrevented || e.target.closest(SKIP)) return;
            var picked = window.getSelection && window.getSelection();
            if (picked && !picked.isCollapsed && picked.containsNode(row, true)) return;
            var box = row.querySelector(ROW);
            if (box && !box.disabled) box.click();
        });
        sync();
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
        root.querySelectorAll('.grid-table[data-ds-resize]').forEach(resizable);
        root.querySelectorAll('.grid-table[data-ds-select]').forEach(selectable);
    }
    window.dsTableInit = init;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
    else init();
})();
