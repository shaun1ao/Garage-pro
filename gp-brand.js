/* Workshop branding for customer pages (estimate, invoice, feedback): the workshop's colour and
   logo from public_workshops/{uid}, applied to the page's .brand header and accent colour.
   Safe to fail: if anything is missing the page keeps its default look. */
(function () {
  var uid = new URLSearchParams(location.search).get('w');
  if (!uid) return;
  var B = null;
  function logoEl() { return document.querySelector('.brand .logo'); }
  function apply() {
    if (!B) return;
    var el = logoEl();
    if (el && !el.getAttribute('data-gpb') && /^(data:image\/(png|jpeg|webp);base64,|https:\/\/)/.test(B.logo || '')) {
      el.setAttribute('data-gpb', '1');
      el.style.cssText += ';background:#fff;padding:3px 6px;width:auto;min-width:34px;height:36px;border:1px solid rgba(128,128,128,.25)';
      el.innerHTML = '<img alt="" style="height:28px;max-width:120px;object-fit:contain;display:block">';
      el.firstChild.src = B.logo;
    }
  }
  function colour(c) {
    if (!/^#[0-9a-fA-F]{6}$/.test(c || '')) return;
    var n = parseInt(c.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, mix = function (x) { return Math.round(x + (255 - x) * 0.28); };
    var s = document.documentElement.style;
    s.setProperty('--acc', c); s.setProperty('--acc2', 'rgb(' + mix(r) + ',' + mix(g) + ',' + mix(b) + ')');
    s.setProperty('--onacc', (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? '#16130e' : '#ffffff');
  }
  function go(tries) {
    if (!window.firebase || !firebase.apps || !firebase.apps.length) { if (tries < 40) setTimeout(function () { go(tries + 1); }, 150); return; }
    firebase.firestore().collection('public_workshops').doc(uid).get().then(function (s) {
      var d = s.exists ? s.data() : {};
      B = { color: d.brand_color || '', logo: d.brand_logo || '' };
      colour(B.color); apply();
      new MutationObserver(apply).observe(document.body, { childList: true, subtree: true });
    }).catch(function () {});
  }
  go(0);
})();
