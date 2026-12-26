/* =====================================================================
 * multiselect.js - 다중 선택(.checkSelect) 여닫기 · 표시 글자
 * <select class="checkSelect" multiple> 를 표시 상자 + 체크박스 목록(.checkSelect)으로 바꾼다. 모양은 components.css 「checkSelect」.
 *
 * 사용:
 *   불러오기만 하면 화면의 select.checkSelect[multiple] 이 모두 바뀜(기존 시스템과 같은 방식)
 *   목록 위 검색 칸 = data-searchBox="true"(옵션 안에서 거르기), 아무것도 고르지 않았을 때 글자 = placeholder(없으면 「전체」)
 *   보이는 모양 = data-display: 없음 = 칸(시안 A) · "chips" = 칸 아래 칩(시안 B) · "filter" = 라벨과 값이 한 버튼(시안 C, 검색 조건 한 줄 바)
 *                 · "add" = 필터 더 보기 버튼(옵션 = 조건 이름, 고르면 바에 그 조건 버튼이 나타남: js/filter-panel.js)
 *   나중에 그린 select 는 window.buildMultiSelect(select) · window.enhanceMultiSelects(영역)
 *   값 · 이름 · 폼 제출은 원래 select 가 그대로 맡는다(숨겨서 둠, option.selected 를 맞춤). change 는 목록을 닫을 때 값이 바뀌었으면 한 번
 *   포함하지 않는 것: 서버에 물어 옵션을 채우는 사람 검색(기존 시스템 data-url): 서버 주소 · 응답 형식이 시스템마다 달라 각 시스템이 맡음
 *
 * Enterprise DS v1.0: 기존 시스템 화면 스크립트(다중 선택 변환)에서 화면 동작만 옮기고 접근성을 덧붙임
 *   - 표시 상자 = role="button" + aria-haspopup · aria-expanded · aria-controls, 목록 = role="group"(체크박스 묶음, 이름 = 칸 이름)
 *   - 표시 글자 = 하나면 그 값, 두 개 이상이면 「첫 값 외 N」(DS-ADR-022). 화면 읽기 이름 = 「칸 이름: 보이는 글자 (나머지 값)」, 고른 값 전체는 title
 *   - 키보드: 표시 상자 Enter · Space · ↓ = 열고 첫 칸(검색 또는 첫 옵션)으로 / 목록 ↑ ↓ = 옵션 사이 이동, Space = 고르기 · 풀기, Tab = 다음 옵션
 *   - 지금 가리키는 항목(DS-ADR-084): 마우스를 올리거나 키보드로 옮긴 옵션 하나에 .is-active
 *     Esc = 닫고 표시 상자로, 목록 밖으로 포커스가 나가거나 바깥을 누르면 닫힘
 * ===================================================================== */
(function () {
    'use strict';

    var seq = 0;

    function nameOf(sel) {
        if (sel.getAttribute('aria-label')) return sel.getAttribute('aria-label');
        var lid = sel.getAttribute('aria-labelledby');
        var lab = lid ? document.getElementById(lid) : (sel.id ? document.querySelector('label[for="' + sel.id.replace(/"/g, '\\"') + '"]') : null);
        return lab ? lab.textContent.replace(/\s*\*\s*$/, '').trim() : (sel.getAttribute('data-name') || sel.name || '');
    }
    function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

    function buildMultiSelect(sel) {
        if (!sel || sel.dataset.uiMultiDone) return;
        sel.dataset.uiMultiDone = '1';
        var uid = 'ui-multi-' + (++seq);
        var name = nameOf(sel);
        var empty = sel.getAttribute('placeholder') || '전체';
        var withSearch = sel.getAttribute('data-searchBox') === 'true' || sel.getAttribute('data-searchbox') === 'true';
        var asChips = sel.getAttribute('data-display') === 'chips';   // 시안 B: 고른 값을 칸 아래 칩으로
        var asFilter = sel.getAttribute('data-display') === 'filter';   // 시안 C: 라벨과 값이 한 버튼(검색 조건 한 줄 바)
        var asAdd = sel.getAttribute('data-display') === 'add';   // 필터 더 보기: 버튼 글자는 늘 같음, 고른 조건은 바에 버튼으로 나타남(js/filter-panel.js)

        var wrap = document.createElement('div');
        wrap.className = 'checkSelect' + (asFilter ? ' checkSelect--filter' : '') + (asAdd ? ' checkSelect--filter checkSelect--add' : '');
        if (sel.getAttribute('data-width')) wrap.style.width = sel.getAttribute('data-width');

        var box = document.createElement('div');
        box.className = 'selected-text';
        box.setAttribute('role', 'button');
        box.setAttribute('tabindex', '0');
        box.setAttribute('aria-haspopup', 'true');
        box.setAttribute('aria-expanded', 'false');
        box.setAttribute('aria-controls', uid + '-list');
        if (sel.disabled) { box.setAttribute('aria-disabled', 'true'); box.setAttribute('tabindex', '-1'); }   // 비활성 = 열리지 않고 Tab 순서에서 빠짐

        var list = document.createElement('div');
        list.className = 'options';
        list.id = uid + '-list';
        list.setAttribute('role', 'group');
        list.setAttribute('aria-label', name);

        var search = null;
        if (withSearch) {
            search = document.createElement('input');
            search.type = 'text';
            search.className = 'search-text';
            search.setAttribute('aria-label', name + ' 검색');
            search.placeholder = sel.getAttribute('data-placeholder') || '검색';
            list.appendChild(search);
        }
        var holder = document.createElement('div');
        list.appendChild(holder);

        // 칩 줄: 칸 밖(아래)에 둠. 칩마다 빼기 버튼, 빼면 다음 칩(없으면 칸)으로 포커스
        var chips = null;
        if (asChips) {
            wrap.classList.add('checkSelect--chips');
            chips = document.createElement('ul');
            chips.className = 'checkSelect__chips';
            chips.setAttribute('aria-label', name + ' 고른 값');
            chips.addEventListener('click', function (e) {
                var b = e.target.closest('.checkSelect__chip-remove');
                if (!b) return;
                var o = sel.options[Number(b.getAttribute('data-index'))];
                if (!o) return;
                var all = [].slice.call(chips.querySelectorAll('.checkSelect__chip-remove'));
                var at = all.indexOf(b);
                o.selected = false;
                sel.dispatchEvent(new Event('change', { bubbles: true }));   // 아래 change 가 체크 · 글자 · 칩을 다시 그림
                var left = chips.querySelectorAll('.checkSelect__chip-remove');
                (left[Math.min(at, left.length - 1)] || box).focus();
            });
        }

        function buildOptions() {
            holder.innerHTML = '';
            [].forEach.call(sel.options, function (o, i) {
                if (o.value === '' && !o.textContent.trim()) return;   // 빈 안내 옵션은 목록에 넣지 않음
                var lab = document.createElement('label');
                lab.className = 'option';
                lab.innerHTML = '<input type="checkbox" value="' + esc(o.value) + '"' + (o.selected ? ' checked' : '') + (o.disabled ? ' disabled' : '') + '><span>' + esc(o.label || o.textContent) + '</span>';
                lab.firstChild.setAttribute('data-index', String(i));
                holder.appendChild(lab);
            });
        }
        function picked() { return [].filter.call(sel.options, function (o) { return o.selected; }).map(function (o) { return o.label || o.textContent; }); }
        var X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
        function renderChips() {
            var p = picked();
            box.textContent = p.length ? p.length + '개 선택' : empty;
            box.setAttribute('aria-label', name + ': ' + (p.length ? p.length + '개 선택 (' + p.join(', ') + ')' : empty));
            box.removeAttribute('title');
            box.classList.toggle('is-placeholder', !p.length);
            chips.innerHTML = [].map.call(sel.options, function (o, i) {
                if (!o.selected) return '';
                var t = esc(o.label || o.textContent);
                return '<li class="checkSelect__chip"><span>' + t + '</span><button type="button" class="checkSelect__chip-remove" data-index="' + i + '" aria-label="' + t + ' 빼기"' + (sel.disabled ? ' disabled' : '') + '>' + X + '</button></li>';
            }).join('');
        }
        function render() {
            if (asChips) { renderChips(); return; }
            var p = picked();
            if (asAdd) {   // 버튼 글자 = placeholder(없으면 「필터 더 보기」), 고른 수는 화면 읽기 이름에만
                box.innerHTML = '<span class="selected-text__label">' + esc(sel.getAttribute('placeholder') || '필터 더 보기') + '</span>';
                box.setAttribute('aria-label', (sel.getAttribute('placeholder') || '필터 더 보기') + (p.length ? ': ' + p.join(', ') : ''));
                return;
            }
            if (asFilter) {   // 버튼 글자 = 라벨 + 값(없으면 「전체」) + 둘 이상이면 「외 N」. 값을 고르면 .is-applied
                box.innerHTML = '<span class="selected-text__label">' + esc(name) + '</span><span class="selected-text__value">' + esc(p.length ? p[0] : empty) + '</span>' +
                    (p.length > 1 ? '<span class="selected-text__more">외 ' + (p.length - 1) + '</span>' : '');
                wrap.classList.toggle('is-applied', p.length > 0);
            }
            else if (p.length < 2) box.textContent = p.length ? p[0] : empty;
            else box.innerHTML = '<span class="selected-text__value">' + esc(p[0]) + '</span> <span class="selected-text__more">외 ' + (p.length - 1) + '</span>';
            box.setAttribute('aria-label', name + ': ' + (p.length < 2 ? (p[0] || empty) : p[0] + ' 외 ' + (p.length - 1) + ' (' + p.slice(1).join(', ') + ')'));
            if (p.length > 1) box.setAttribute('title', p.join(', ')); else box.removeAttribute('title');
            box.classList.toggle('is-placeholder', !p.length);
        }
        function boxes() { return [].slice.call(holder.querySelectorAll('input[type="checkbox"]')).filter(function (c) { return !c.disabled && c.closest('.option').style.display !== 'none'; }); }

        var before = '';
        function isOpen() { return list.classList.contains('show'); }
        function open(focusFirst) {
            if (sel.disabled || isOpen()) return;
            document.dispatchEvent(new CustomEvent('ds-popup-open', { detail: wrap }));   // 다른 다중 선택 · 선택 목록은 닫힘(한 번에 하나)
            before = picked().join('\u0000');
            list.classList.add('show');
            box.setAttribute('aria-expanded', 'true');
            if (focusFirst) { var f = search || boxes()[0]; if (f) f.focus(); }
        }
        function close(refocus) {
            if (!isOpen()) return;
            list.classList.remove('show');
            box.setAttribute('aria-expanded', 'false');
            setActive(null);
            if (search && search.value) { search.value = ''; filter(); }
            if (refocus) box.focus();
            if (picked().join('\u0000') !== before) sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
        document.addEventListener('ds-popup-open', function (e) { if (e.detail !== wrap) close(false); });
        function filter() {
            var q = search ? search.value.trim().toLowerCase() : '';
            holder.querySelectorAll('.option').forEach(function (o) { o.style.display = !q || o.textContent.toLowerCase().indexOf(q) >= 0 ? '' : 'none'; });
        }

        box.addEventListener('click', function () { if (isOpen()) close(false); else open(false); });
        box.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown' && isOpen()) {   // 마우스로 열어 둔 목록: 가리키던 옵션 다음(없으면 첫 칸)으로 들어감
                e.preventDefault();
                var all = boxes(), cur = holder.querySelector('.option.is-active input[type="checkbox"]');
                var f = cur && all.indexOf(cur) >= 0 ? (all[all.indexOf(cur) + 1] || all[0]) : (search || all[0]);
                if (f) f.focus();
            }
            else if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); if (isOpen() && e.key !== 'ArrowDown') close(false); else open(true); }
            else if (e.key === 'Escape') { close(false); }
        });
        holder.addEventListener('change', function (e) {
            var c = e.target;
            if (!c || c.type !== 'checkbox') return;
            var o = sel.options[Number(c.getAttribute('data-index'))];
            if (o) o.selected = c.checked;
            render();
        });
        list.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
            if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
            e.preventDefault();
            var all = boxes();
            if (!all.length) return;
            var cur = holder.querySelector('.option.is-active input[type="checkbox"]');
            var i = all.indexOf(cur && document.activeElement !== search ? cur : document.activeElement);
            if (e.key === 'ArrowDown') (all[i + 1] || all[0]).focus();
            else if (i <= 0 && search) search.focus();
            else (all[i - 1] || all[all.length - 1]).focus();
        });
        // 지금 가리키는 항목(DS-ADR-084): 마우스를 올리거나 키보드로 옮긴 옵션 하나에 .is-active. 마우스가 목록 밖으로 나가도 남고, ↑↓는 이 옵션에서 이어 감. 닫으면 지움
        function setActive(o) {
            [].forEach.call(holder.querySelectorAll('.option.is-active'), function (x) { if (x !== o) x.classList.remove('is-active'); });
            if (o) o.classList.add('is-active');
        }
        function optionOf(t) {
            var o = t && t.closest ? t.closest('.option') : null;
            var c = o ? o.querySelector('input[type="checkbox"]') : null;
            return c && !c.disabled ? o : null;
        }
        holder.addEventListener('mouseover', function (e) { var o = optionOf(e.target); if (o) setActive(o); });
        holder.addEventListener('focusin', function (e) { var o = optionOf(e.target); if (o) setActive(o); });
        if (search) search.addEventListener('input', function () { filter(); setActive(null); });
        wrap.addEventListener('focusout', function (e) { if (isOpen() && e.relatedTarget && !wrap.contains(e.relatedTarget)) close(false); });
        document.addEventListener('mousedown', function (e) { if (isOpen() && !wrap.contains(e.target)) close(false); }, true);

        // 배치: select 자리에 wrap: 안에 표시 상자 · 목록 · 숨은 select
        sel.parentNode.insertBefore(wrap, sel);
        wrap.appendChild(box);
        wrap.appendChild(list);
        if (chips) wrap.appendChild(chips);
        wrap.appendChild(sel);
        sel.style.display = 'none';
        sel.setAttribute('aria-hidden', 'true');
        sel.setAttribute('tabindex', '-1');

        buildOptions();
        render();

        // 밖에서 값 · 옵션을 바꿔도 따라감: option.selected 대입 후 change, 폼 초기화, 옵션을 나중에 채움
        sel.addEventListener('change', function () { holder.querySelectorAll('input[type="checkbox"]').forEach(function (c) { var o = sel.options[Number(c.getAttribute('data-index'))]; if (o) c.checked = o.selected; }); render(); });
        if (sel.form) sel.form.addEventListener('reset', function () { setTimeout(function () { buildOptions(); render(); }, 0); });
        if (window.MutationObserver) new MutationObserver(function () { buildOptions(); render(); }).observe(sel, { childList: true, subtree: true });
    }

    function enhanceMultiSelects(root) {
        (root || document).querySelectorAll('select.checkSelect[multiple]').forEach(buildMultiSelect);
    }

    window.buildMultiSelect = buildMultiSelect;
    window.enhanceMultiSelects = enhanceMultiSelects;

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { enhanceMultiSelects(document); });
    else enhanceMultiSelects(document);
})();
