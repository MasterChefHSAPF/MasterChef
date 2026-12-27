/* The one "All games" button. Every game loads this file, so change it here and it changes everywhere.
   <script src="../../assets/all-games.js"></script>
   Optional data-show="#menu": the button shows whenever that element is on screen, and only then.
   Without it, the button shows on load, tucks away once you play, and comes back when the mouse nears the top. */
(() => {
  const me = document.currentScript, show = me.dataset.show;
  const css = document.createElement('style');
  css.textContent = '#la-back{position:fixed;top:14px;right:14px;z-index:2147483647;display:flex;align-items:center;gap:7px;height:34px;padding:0 14px 0 11px;margin:0;box-sizing:border-box;border-radius:999px;background:rgba(11,13,20,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#eef0f6;font:600 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:normal;text-transform:none;text-shadow:none;text-decoration:none;white-space:nowrap;border:1px solid rgba(255,255,255,.12);transition:opacity .35s,transform .35s;opacity:1;cursor:pointer}#la-back:hover{background:rgba(11,13,20,.9)}#la-back.hide{opacity:0;transform:translateY(-8px);pointer-events:none}#la-back svg{width:14px;height:14px}';
  document.head.appendChild(css);
  const b = document.createElement('a');
  b.id = 'la-back'; b.href = new URL('../', me.src).href; b.title = 'Back to all games';
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>All games';
  document.body.appendChild(b);
  const hide = () => b.classList.add('hide');
  if (show) {
    const seen = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.bottom > 40 && s.visibility !== 'hidden' && s.opacity !== '0'; };
    const check = () => b.classList.toggle('hide', ![...document.querySelectorAll(show)].some(seen));
    check(); setInterval(check, 200);
  } else {
    let t, played = false;
    const wake = e => { if (document.pointerLockElement) return hide(); if (e && e.type === 'mousemove' && e.clientY > 120) return; b.classList.remove('hide'); clearTimeout(t); if (played) t = setTimeout(hide, 3500); };
    addEventListener('mousemove', wake, { passive: true });
    addEventListener('touchstart', e => { if (e.touches[0].clientY < 90) wake(); }, { passive: true });
    addEventListener('keydown', e => { if (e.key === 'Escape' || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName || '')) return; played = true; hide(); });
    document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement) { played = true; hide(); } });
    addEventListener('pointerdown', e => { if (!b.contains(e.target)) { played = true; clearTimeout(t); t = setTimeout(hide, 3500); } }, { passive: true, capture: true });
  }
  const go = e => { e.preventDefault(); e.stopPropagation(); location.href = b.href; };
  b.addEventListener('pointerup', go, true); b.addEventListener('click', go, true);
  ['pointerdown', 'mousedown', 'touchstart'].forEach(n => b.addEventListener(n, e => e.stopPropagation(), { capture: true, passive: true }));
})();
