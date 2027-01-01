/* Visit counting for CelebHub: Cloudflare Web Analytics and our own click counter. No cookies.
   Starts on a yes, when a link is opened, or after five seconds with no answer. Never for a no, now or later. */
(() => {
  const token = {'celebhubx.github.io': '230fea8a8d864237988102114577b06f', 'celeb-media.com': 'd22ee4872d1b4c788003dda785c360fb'}[location.hostname];
  if (!token) return;      // only on the live addresses
  const saved = () => { try { return localStorage.getItem('count'); } catch (e) {} };
  let started = false, no = saved() === 'no', timer;
  const hit = link => fetch('https://techygeekshome.info/wp-json/tgh/v1/links/hit', {method: 'POST', keepalive: true, headers: {'Content-Type': 'text/plain'}, body: JSON.stringify({brand: 'celebhub', link})}).catch(() => {});
  const start = () => {
    clearTimeout(timer); if (started || no || saved() === 'no') return; started = true;
    const s = document.createElement('script'); s.type = 'module'; s.src = 'https://static.cloudflareinsights.com/beacon.min.js'; s.setAttribute('data-cf-beacon', JSON.stringify({token})); document.head.append(s); hit('view');
  };
  const bar = document.createElement('div'); bar.id = 'ask'; bar.hidden = true; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Visit counting');
  bar.innerHTML = '<style>#ask{position:fixed;left:0;right:0;bottom:0;z-index:99;background:#0b0b0c;color:#f8f3e4;border-top:4px solid #ffd21f;padding:12px 18px;text-align:center;font:600 15px/1.5 Inter,system-ui,sans-serif}#ask[hidden]{display:none}#ask a{color:inherit;text-decoration:underline}#ask button{font:inherit;min-height:44px;padding:8px 24px;margin:10px 6px 0;background:#0b0b0c;color:#ffd21f;border:2px solid #ffd21f;cursor:pointer}#ask button:hover,#ask button:focus-visible{background:#ffd21f;color:#0b0b0c}body:has(#ask:not([hidden])){padding-bottom:130px}</style>Can we count your visit? No cookies. <a href="/privacy.html">Privacy</a><br><button type="button" data-say="yes">Yes</button><button type="button" data-say="no">No</button>';
  document.body.append(bar);
  const ask = () => { bar.hidden = false; };
  bar.addEventListener('click', e => {
    const say = e.target.dataset.say; if (!say) return;
    try { localStorage.setItem('count', say); } catch (x) {}
    no = say === 'no'; bar.hidden = true; clearTimeout(timer); if (!no) start();
  });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-ask]')) return ask();
    const a = e.target.closest('a'); if (!a) return; start(); if (started && !no && a.dataset.k) hit(a.dataset.k);
  });
  if (saved() === 'yes') start(); else if (!no) { ask(); timer = setTimeout(start, 5000); }
})();
