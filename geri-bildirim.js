/* Kampio: yazı sonu "Bu yazı faydalı oldu mu?" oyu ve soru formu. Çerez kullanmaz; yalnızca oy verildiğini tarayıcıda hatırlar. */
(function () {
  var art = document.querySelector('article');
  if (!art || document.getElementById('kpFb')) return;
  var page = location.pathname;
  if (!/^\/[a-z0-9-]+\.html$/.test(page)) return;

  var css = '#kpFb{margin:28px 0;padding:20px 22px;background:#f4faf8;border:1px solid #dbe8e4;border-radius:14px;font-family:inherit;color:#182522}' +
    '#kpFb h3{font-size:17px;font-weight:900;color:#084c41;margin:0 0 10px}' +
    '#kpFb .kpfb-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
    '#kpFb button{font:inherit;font-weight:800;font-size:14.5px;border-radius:10px;padding:10px 16px;cursor:pointer;border:1.5px solid #0f6b5b;background:#fff;color:#0f6b5b}' +
    '#kpFb button:hover{background:#e7f5f1}#kpFb button.kpfb-main{background:#0f6b5b;color:#fff}#kpFb button.kpfb-main:hover{background:#084c41}' +
    '#kpFb button:disabled{opacity:.6;cursor:default}' +
    '#kpFb textarea{width:100%;box-sizing:border-box;min-height:84px;margin:10px 0 8px;padding:10px 12px;font:inherit;font-size:14.5px;border:1.5px solid #cfe0db;border-radius:10px;resize:vertical}' +
    '#kpFb .kpfb-msg{font-size:14.5px;font-weight:600;color:#084c41;margin:8px 0 0}#kpFb .kpfb-err{color:#b42318}' +
    '#kpFb .kpfb-note{font-size:12.5px;color:#66736f;margin:0 0 4px}' +
    '#kpFb details{margin-top:16px;border-top:1px solid #dbe8e4;padding-top:14px}#kpFb summary{cursor:pointer;font-weight:800;font-size:15px;color:#084c41}' +
    '#kpFb .kpfb-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var box = document.createElement('section');
  box.id = 'kpFb';
  box.setAttribute('aria-label', 'Geri bildirim');
  box.innerHTML =
    '<h3>Bu yazı faydalı oldu mu?</h3>' +
    '<div class="kpfb-row" id="kpFbVote"><button type="button" data-v="vote_up">👍 Evet</button><button type="button" data-v="vote_down">👎 Hayır</button></div>' +
    '<div id="kpFbAfter"></div>' +
    '<details><summary>Aklınıza takılan bir soru mu var?</summary>' +
    '<p class="kpfb-note" style="margin-top:10px">Sorunuzu yazın. Sık sorulan sorulara cevabı yazıya ekleriz. Bireysel yanıt veremeyiz, lütfen kişisel bilgi yazmayın.</p>' +
    '<textarea id="kpFbQ" maxlength="600" placeholder="Sorunuz"></textarea>' +
    '<input class="kpfb-hp" id="kpFbHp" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<div class="kpfb-row"><button type="button" class="kpfb-main" id="kpFbQSend">Soruyu gönder</button></div>' +
    '<div class="kpfb-msg" id="kpFbQMsg" role="status"></div></details>';
  art.insertAdjacentElement('afterend', box);

  var key = 'kp_fb_' + page;
  function remembered() { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function remember(v) { try { localStorage.setItem(key, v); } catch (e) {} }

  function send(kind, message) {
    var hp = document.getElementById('kpFbHp');
    return fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page: page, kind: kind, message: message || null, website: hp ? hp.value : '' })
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, data: d }; }); });
  }

  var voteBox = document.getElementById('kpFbVote');
  var after = document.getElementById('kpFbAfter');

  function thanks(v) {
    voteBox.style.display = 'none';
    if (v === 'vote_down') {
      after.innerHTML = '<p class="kpfb-msg">Teşekkürler. Neyi eksik buldunuz? İsterseniz yazın, yazıyı buna göre geliştirelim.</p>' +
        '<textarea id="kpFbN" maxlength="600" placeholder="Eksik ya da yanlış bulduğunuz yer (isteğe bağlı, kişisel bilgi yazmayın)"></textarea>' +
        '<div class="kpfb-row"><button type="button" class="kpfb-main" id="kpFbNSend">Gönder</button></div><div class="kpfb-msg" id="kpFbNMsg" role="status"></div>';
      document.getElementById('kpFbNSend').addEventListener('click', function () {
        var btn = this, t = document.getElementById('kpFbN').value.trim(), m = document.getElementById('kpFbNMsg');
        if (t.length < 5) { m.textContent = 'Lütfen biraz daha ayrıntı yazın.'; m.className = 'kpfb-msg kpfb-err'; return; }
        btn.disabled = true;
        send('note', t).then(function (res) {
          if (res.ok) { after.innerHTML = '<p class="kpfb-msg">Notunuz bize ulaştı, teşekkürler.</p>'; }
          else { btn.disabled = false; m.textContent = res.data && res.data.error ? res.data.error : 'Şu an gönderemedik, biraz sonra tekrar deneyin.'; m.className = 'kpfb-msg kpfb-err'; }
        }).catch(function () { btn.disabled = false; m.textContent = 'Şu an gönderemedik, biraz sonra tekrar deneyin.'; m.className = 'kpfb-msg kpfb-err'; });
      });
    } else {
      after.innerHTML = '<p class="kpfb-msg">Teşekkürler, sevindik.</p>';
    }
  }

  var prev = remembered();
  if (prev) { voteBox.style.display = 'none'; after.innerHTML = '<p class="kpfb-msg">Geri bildiriminiz için teşekkürler.</p>'; }

  voteBox.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-v]'); if (!b) return;
    var v = b.getAttribute('data-v');
    voteBox.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
    send(v).then(function (res) {
      if (res.ok) { remember(v); thanks(v); }
      else { voteBox.querySelectorAll('button').forEach(function (x) { x.disabled = false; }); after.innerHTML = '<p class="kpfb-msg kpfb-err">Şu an kaydedemedik, biraz sonra tekrar deneyin.</p>'; }
    }).catch(function () { voteBox.querySelectorAll('button').forEach(function (x) { x.disabled = false; }); after.innerHTML = '<p class="kpfb-msg kpfb-err">Şu an kaydedemedik, biraz sonra tekrar deneyin.</p>'; });
  });

  document.getElementById('kpFbQSend').addEventListener('click', function () {
    var btn = this, t = document.getElementById('kpFbQ').value.trim(), m = document.getElementById('kpFbQMsg');
    if (t.length < 5) { m.textContent = 'Lütfen sorunuzu biraz daha ayrıntılı yazın.'; m.className = 'kpfb-msg kpfb-err'; return; }
    btn.disabled = true; m.className = 'kpfb-msg'; m.textContent = '';
    send('question', t).then(function (res) {
      if (res.ok) { document.getElementById('kpFbQ').value = ''; m.textContent = 'Sorunuz bize ulaştı, teşekkürler.'; }
      else { btn.disabled = false; m.textContent = res.data && res.data.error ? res.data.error : 'Şu an gönderemedik, biraz sonra tekrar deneyin.'; m.className = 'kpfb-msg kpfb-err'; }
    }).catch(function () { btn.disabled = false; m.textContent = 'Şu an gönderemedik, biraz sonra tekrar deneyin.'; m.className = 'kpfb-msg kpfb-err'; });
  });
})();
