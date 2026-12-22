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
    st.textContent = "#kampio-cerez{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#0f1b2d;color:#e8eef5;padding:18px 20px;font:14px/1.55 Inter,system-ui,sans-serif;box-shadow:0 -6px 24px rgba(0,0,0,.25)}" +
      "#kampio-cerez .kc-w{max-width:1000px;margin:0 auto;display:flex;gap:20px;align-items:center;flex-wrap:wrap;justify-content:space-between}" +
      "#kampio-cerez .kc-t{flex:1 1 440px}#kampio-cerez h4{margin:0 0 4px;font:700 16px Inter,system-ui,sans-serif;color:#fff}" +
      "#kampio-cerez p{margin:0}#kampio-cerez a{color:#fff;font-weight:600;text-decoration:underline}" +
      "#kampio-cerez .kc-b{display:flex;gap:10px;flex:0 0 auto}" +
      "#kampio-cerez button{cursor:pointer;border-radius:10px;min-width:128px;padding:11px 20px;font:700 14px Inter,system-ui,sans-serif;border:1.5px solid #fff}" +
      "#kampio-cerez .kc-y{background:#fff;color:#0f1b2d}#kampio-cerez .kc-n{background:transparent;color:#fff}";
    document.head.appendChild(st);
    var d = document.createElement("div");
    d.id = "kampio-cerez"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Çerez tercihleri");
    d.innerHTML = '<div class="kc-w"><div class="kc-t"><h4>Size daha iyi bir deneyim sunmak için</h4><p>Kampio, ziyaret istatistiği ve reklam amacıyla çerez kullanabilir. Kabul Et ile izin verebilir, Reddet ile yalnızca zorunlu çerezlerle devam edebilirsiniz. Seçiminizi sayfanın altındaki "Çerez Tercihleri" bağlantısından dilediğiniz zaman değiştirebilirsiniz. Ayrıntılar için <a href="/gizlilik-politikasi.html#cerezler">Çerez Politikamız</a>.</p></div>' +
      '<div class="kc-b"><button class="kc-n" type="button">Reddet</button><button class="kc-y" type="button">Kabul Et</button></div></div>';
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
