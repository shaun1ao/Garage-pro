// UAE plates: two boxes (code + number) over an ordinary plate input. The input keeps the joined value, e.g. "BB 72833".
// Abu Dhabi and Sharjah use a number code; the other five emirates use a letter code.
(function () {
  var NUM_CODE = { AUH: 1, SHJ: 1 };
  var setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  function split(v) {
    var s = String(v || '').toUpperCase().trim(), m;
    if ((m = s.match(/^([A-Z0-9]{1,2})[\s\-\/]+(\d{1,5})$/)) || (m = s.match(/^([A-Z]{1,2})(\d{1,5})$/))) return [m[1], m[2]];
    if (/^[A-Z]{1,2}$/.test(s)) return [s, ''];
    return ['', s.replace(/[^0-9]/g, '').slice(0, 7)];
  }
  window.gpSplitPlate = function (input, getEmirate, emirateEl) {
    if (!input || input.dataset.gpSplit) return;
    input.dataset.gpSplit = '1';
    var box = document.createElement('div'), code = document.createElement('input'), num = document.createElement('input');
    box.className = 'gp-plate'; box.style.cssText = 'display:flex;gap:6px;flex:1;min-width:0';
    var look = input.getAttribute('style') || '';
    [code, num].forEach(function (el) { el.type = 'text'; el.autocomplete = 'off'; el.className = input.className; el.setAttribute('style', look + ';text-transform:uppercase;min-width:0'); });
    code.style.cssText += ';flex:0 0 84px;width:84px;text-align:center'; num.style.cssText += ';flex:1;width:100%';
    code.maxLength = 2; num.setAttribute('inputmode', 'numeric'); code.setAttribute('aria-label', 'Plate code'); num.setAttribute('aria-label', 'Plate number');
    box.appendChild(code); box.appendChild(num);
    input.style.display = 'none'; input.parentNode.insertBefore(box, input.nextSibling);
    function type() { var e = getEmirate ? getEmirate() : ''; return !e ? 'any' : NUM_CODE[e] ? 'num' : 'alpha'; }
    function clean(v) { var t = type(); return String(v).toUpperCase().replace(t === 'num' ? /[^0-9]/g : t === 'alpha' ? /[^A-Z]/g : /[^A-Z0-9]/g, '').slice(0, 2); }
    function hints() {
      var t = type();
      code.placeholder = t === 'num' ? 'Code 11' : t === 'alpha' ? 'Code BB' : 'Code';
      num.placeholder = 'Number 72833';
      code.setAttribute('inputmode', t === 'num' ? 'numeric' : 'text');
    }
    function push(ev) {
      setter.set.call(input, [code.value, num.value].filter(Boolean).join(' '));
      input.dispatchEvent(new Event(ev || 'input', { bubbles: true }));
    }
    function pull() { var p = split(setter.get.call(input)); code.value = p[0]; num.value = p[1]; }
    // the app also fills the plate from code (saved customer, vehicle picker): keep the boxes in step
    Object.defineProperty(input, 'value', { configurable: true, get: function () { return setter.get.call(input); }, set: function (v) { setter.set.call(input, v); pull(); } });
    function typed(el) {
      return function () {
        if (/[A-Z0-9][\s\-\/]+\d/i.test(el.value) || /^[A-Z]{1,2}\d{2,}$/i.test(el.value)) { var p = split(el.value); code.value = clean(p[0]); num.value = p[1]; }   // a whole plate pasted into one box
        else if (el === code) code.value = clean(code.value);
        else num.value = num.value.replace(/[^0-9]/g, '').slice(0, 5);
        push('input');
        if (el === code && type() !== 'num' && code.value.length === 2) num.focus();
      };
    }
    code.addEventListener('input', typed(code)); num.addEventListener('input', typed(num));
    code.addEventListener('paste', function () { code.maxLength = 12; setTimeout(function () { code.maxLength = 2; }, 0); });
    [code, num].forEach(function (el) {
      el.addEventListener('change', function () { push('change'); });
      el.addEventListener('blur', function () { input.dispatchEvent(new Event('blur')); });
    });
    input.focus = function () { num.focus(); };
    if (emirateEl) emirateEl.addEventListener('change', function () { hints(); code.value = clean(code.value); push('input'); });
    hints(); pull();
  };
})();
