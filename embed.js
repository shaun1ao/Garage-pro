/* Garage Pro booking widget — one line on any website:
   <script src="https://garagepro.me/embed.js" data-workshop="your-link" data-text="Book a service" data-color="#ff7a18" data-theme="light" data-mode="popup" async></script>
   data-mode: "popup" (default; a button that opens the booking form over your page), "inline" (form shown where the tag is), "floating" (button fixed at the bottom-right).
   Optional: data-service="Oil change" to preselect a service. */
(function () {
  var s = document.currentScript; if (!s) return;
  var ws = (s.getAttribute('data-workshop') || '').toLowerCase().replace(/[^a-z0-9-]/g, ''); if (!ws) return;
  var base = (s.src || '').replace(/\/embed\.js.*$/, '') || 'https://garagepro.me';
  var color = /^#[0-9a-fA-F]{6}$/.test(s.getAttribute('data-color') || '') ? s.getAttribute('data-color') : '#ff7a18';
  var theme = s.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  var mode = s.getAttribute('data-mode') || 'popup', text = (s.getAttribute('data-text') || 'Book a service').slice(0, 40);
  var svc = s.getAttribute('data-service') || '';
  var src = base + '/book/' + ws + '?embed=1&theme=' + theme + '&accent=' + encodeURIComponent(color) + (svc ? '&service=' + encodeURIComponent(svc) : '');
  function frame(h) { var f = document.createElement('iframe'); f.src = src; f.title = 'Book a service'; f.loading = 'lazy'; f.style.cssText = 'width:100%;border:0;min-height:' + (h || 600) + 'px'; return f; }
  var frames = [];
  addEventListener('message', function (e) { if (e.data && e.data.type === 'gp-book-height') frames.forEach(function (f) { if (f.contentWindow === e.source) f.style.height = Math.max(400, e.data.height) + 'px'; }); });
  if (mode === 'inline') { var f = frame(); frames.push(f); s.parentNode.insertBefore(f, s); return; }
  var b = document.createElement('button'); b.type = 'button'; b.textContent = text;
  var on = (parseInt(color.slice(1), 16) >> 16) * 0.299 + ((parseInt(color.slice(1), 16) >> 8) & 255) * 0.587 + (parseInt(color.slice(1), 16) & 255) * 0.114 > 158 ? '#16130e' : '#ffffff';
  b.style.cssText = 'padding:12px 22px;background:' + color + ';color:' + on + ';font:700 15px system-ui,sans-serif;border:0;border-radius:10px;cursor:pointer;' + (mode === 'floating' ? 'position:fixed;right:20px;bottom:20px;z-index:2147483000;box-shadow:0 6px 24px rgba(0,0,0,.25)' : '');
  function open() {
    var o = document.createElement('div'); o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
    o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2147483001;display:flex;align-items:center;justify-content:center;padding:12px';
    var box = document.createElement('div'); box.style.cssText = 'background:' + (theme === 'dark' ? '#0a0e14' : '#fff') + ';border-radius:14px;width:100%;max-width:640px;max-height:94vh;overflow:auto;position:relative';
    var x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.textContent = '×';
    x.style.cssText = 'position:sticky;top:0;float:right;margin:6px 10px;border:0;background:transparent;font:400 28px/1 system-ui;cursor:pointer;color:' + (theme === 'dark' ? '#fff' : '#333') + ';z-index:2';
    var f = frame(560); frames.push(f);
    function close() { o.remove(); frames = frames.filter(function (z) { return z !== f; }); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    x.onclick = close; o.onclick = function (e) { if (e.target === o) close(); }; document.addEventListener('keydown', esc);
    box.appendChild(x); box.appendChild(f); o.appendChild(box); document.body.appendChild(o);
  }
  b.onclick = open; s.parentNode.insertBefore(b, s);
})();
