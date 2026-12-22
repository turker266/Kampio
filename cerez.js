/* Kampio çerez tercihi: Google Consent Mode v2 ile çalışır.
 * Varsayılan: tüm çerez izinleri kapalı (sayfa başında ayarlanır). Kullanıcı seçince burada güncellenir. */
(function () {
  "use strict";
  var KEY = "kampio_cerez";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function gt() { if (window.gtag) window.gtag.apply(null, arguments); }
  function apply(v) {
    var s = v === "kabul" ? "granted" : "denied";
    gt("consent", "update", { ad_storage: s, ad_user_data: s, ad_personalization: s, analytics_storage: s });
  }
  function close() { var b = document.getElementById("kampio-cerez"); if (b) b.remove(); }
  function show() {
    if (document.getElementById("kampio-cerez")) return;
    var st = document.createElement("style");
    st.textContent = "#kampio-cerez{position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;max-width:760px;margin:0 auto;background:#fff;border:1px solid #d7e3df;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.18);padding:16px 18px;font:14px/1.5 Inter,system-ui,sans-serif;color:#1f2d2a}" +
      "#kampio-cerez p{margin:0 0 12px}#kampio-cerez a{color:#0f6b5b;font-weight:600}" +
      "#kampio-cerez .kc-b{display:flex;gap:10px;flex-wrap:wrap}" +
      "#kampio-cerez button{cursor:pointer;border-radius:10px;padding:10px 18px;font:600 14px Inter,system-ui,sans-serif;border:1px solid #0f6b5b}" +
      "#kampio-cerez .kc-y{background:#0f6b5b;color:#fff}#kampio-cerez .kc-n{background:#fff;color:#0f6b5b}";
    document.head.appendChild(st);
    var d = document.createElement("div");
    d.id = "kampio-cerez"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Çerez tercihleri");
    d.innerHTML = '<p>Kampio, siteyi geliştirmek için ziyaret istatistiği ve reklam çerezleri kullanabilir. Dilediğiniz zaman sayfanın altındaki "Çerez Tercihleri" bağlantısından seçiminizi değiştirebilirsiniz. Ayrıntılar için <a href="/gizlilik-politikasi.html#cerezler">Gizlilik Politikası</a>.</p>' +
      '<div class="kc-b"><button class="kc-y" type="button">Kabul Et</button><button class="kc-n" type="button">Reddet</button></div>';
    d.querySelector(".kc-y").onclick = function () { set("kabul"); apply("kabul"); close(); };
    d.querySelector(".kc-n").onclick = function () { set("red"); apply("red"); close(); };
    document.body.appendChild(d);
  }
  function link() {
    var f = document.querySelector("footer");
    if (!f || f.querySelector(".kc-link")) return;
    var a = document.createElement("a");
    a.href = "#"; a.className = "kc-link"; a.textContent = "Çerez Tercihleri";
    a.style.cssText = "display:inline-block;margin:8px 12px;color:inherit;opacity:.85;font-size:13px;text-decoration:underline";
    a.onclick = function (e) { e.preventDefault(); show(); };
    f.appendChild(a);
  }
  function init() { var v = get(); if (v) apply(v); else show(); link(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
