// Site 2.0 tool pages (Claude, 10 Dec 2026, D366). Every page reads without this file.
// Light follows the visitor's clock as the app does (daylight 5:00-16:59, evening otherwise); the header pill
// switches it for this visit only. Nothing is stored, saved or sent.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = !!(navigator.connection && navigator.connection.saveData);

  // ---------- place loop ----------
  const vid = document.querySelector('.tool-plate video:not([data-manual])');
  const syncVideo = () => {
    if (!vid) return;
    if (reduce.matches || saveData) { vid.pause(); vid.classList.remove('on'); return; }
    const src = root.dataset.light === 'day' ? vid.dataset.day : vid.dataset.evening;
    if (src && vid.getAttribute('src') !== src) { vid.classList.remove('on'); vid.setAttribute('src', src); }
    const p = vid.play(); p && p.catch && p.catch(() => {});
  };
  if (vid) vid.addEventListener('playing', () => vid.classList.add('on'));

  // ---------- Dusk / Daylight ----------
  const label = document.getElementById('lightLabel');
  const apply = (l) => {
    root.setAttribute('data-light', l);
    if (label) label.textContent = l === 'day' ? 'Daylight' : 'Dusk';
    syncVideo();
    document.dispatchEvent(new CustomEvent('uw-light'));
  };
  const toggle = document.getElementById('lightToggle');
  if (toggle) toggle.addEventListener('click', () => apply(root.dataset.light === 'day' ? 'evening' : 'day'));
  apply(root.dataset.light === 'day' ? 'day' : 'evening');
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('details.mob-menu[open]').forEach((d) => { d.open = false; });
  });

  // ---------- Breathe: 4 in, 3 hold, 6 out, five times ----------
  const P = [['in', 'Breathe in', 4000], ['hold', 'Hold', 3000], ['out', 'Breathe out', 6000]];
  const N = 5;
  document.querySelectorAll('[data-breath]').forEach((box) => {
    const dot = box.querySelector('.breath-dot'), word = box.querySelector('.breath-word');
    const start = box.querySelector('[data-start]'), stop = box.querySelector('[data-stop]');
    const done = document.getElementById(box.dataset.done || '');
    let t = 0;
    const end = (finished) => {
      clearTimeout(t);
      dot.style.transitionDuration = '1500ms'; dot.dataset.phase = '';
      word.textContent = finished ? 'Well done' : 'Ready when you are';
      start.disabled = false; start.textContent = finished ? 'Again' : 'Start';
      if (stop) stop.disabled = true;
      if (done) done.hidden = !finished;
    };
    const step = (i) => {
      if (i >= N * 3) { end(true); return; }
      const [phase, text, ms] = P[i % 3];
      dot.style.transitionDuration = ms + 'ms'; dot.dataset.phase = phase; word.textContent = text;
      t = setTimeout(() => step(i + 1), ms);
    };
    start.addEventListener('click', () => { if (done) done.hidden = true; start.disabled = true; if (stop) stop.disabled = false; step(0); });
    if (stop) stop.addEventListener('click', () => end(false));
  });

  // ---------- Walk: kept by the wall clock, so a locked screen never loses time ----------
  const walk = document.querySelector('[data-walk]');
  if (walk) {
    const lines = JSON.parse(walk.dataset.lines || '[]');
    const steps = Object.fromEntries([...walk.querySelectorAll('[data-step]')].map((s) => [s.dataset.step, s]));
    const $ = (sel) => walk.querySelector(sel);
    const timeEl = $('.walk-time'), underEl = $('.walk-under'), lineEl = $('.walk-line'), kindEl = $('.walk-kind');
    const pauseBtn = $('[data-walk-pause]');
    let minutes = 10, started = 0, pausedAt = 0, pausedTotal = 0, tick = 0, lineAt = -1, lock = null;
    const show = (name) => Object.entries(steps).forEach(([k, s]) => { s.hidden = k !== name; });
    walk.querySelectorAll('.walk-lengths button').forEach((b) => b.addEventListener('click', () => {
      minutes = +b.dataset.min;
      walk.querySelectorAll('.walk-lengths button').forEach((o) => o.setAttribute('aria-checked', String(o === b)));
    }));
    const keepAwake = async () => { try { lock = await navigator.wakeLock?.request('screen'); } catch { lock = null; } };
    const letSleep = () => { try { lock?.release(); } catch { /* fine */ } lock = null; };
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && started && !pausedAt) keepAwake(); });
    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    const elapsed = () => ((pausedAt || Date.now()) - started - pausedTotal) / 1000;
    const setLine = (i) => {
      if (!lines.length || i === lineAt) return;
      lineAt = i;
      lineEl.classList.add('fading');
      setTimeout(() => { lineEl.textContent = lines[i % lines.length]; lineEl.classList.remove('fading'); }, reduce.matches ? 0 : 300);
    };
    let finish;
    const render = () => {
      const e = elapsed();
      if (minutes) {
        const left = Math.max(0, minutes * 60 - e);
        timeEl.textContent = fmt(left);
        if (left <= 0) { finish(); return; }
      } else timeEl.textContent = fmt(e);
      setLine(Math.floor(e / 120));
    };
    const start = () => {
      started = Date.now(); pausedAt = 0; pausedTotal = 0; lineAt = -1;
      kindEl.textContent = minutes ? `${minutes} minute walk` : 'Open walk';
      underEl.textContent = minutes ? 'left in your walk' : 'walking';
      pauseBtn.textContent = 'Pause';
      show('run'); render(); tick = setInterval(render, 500); keepAwake();
    };
    finish = () => {
      clearInterval(tick); letSleep();
      const m = Math.max(1, Math.round(elapsed() / 60));
      $('.walk-summary').textContent = `You walked for ${m} minute${m === 1 ? '' : 's'}. However you feel right now, this time is yours.`;
      walk.querySelectorAll('[data-outcome]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      $('.walk-reply').hidden = true; $('.walk-help').hidden = true;
      started = 0; show('done'); $('#done-h').focus({ preventScroll: true });
    };
    $('[data-walk-start]').addEventListener('click', start);
    $('[data-walk-finish]').addEventListener('click', finish);
    $('[data-walk-again]').addEventListener('click', () => show('set'));
    pauseBtn.addEventListener('click', () => {
      if (pausedAt) { pausedTotal += Date.now() - pausedAt; pausedAt = 0; pauseBtn.textContent = 'Pause'; keepAwake(); }
      else { pausedAt = Date.now(); pauseBtn.textContent = 'Resume'; letSleep(); }
      render();
    });
    const replies = { passed: 'Nice work. You rode it out.', eased: 'Glad you walked. Some distance is still distance.', stayed: 'Thanks for walking anyway. Showing up is the hard part.' };
    walk.querySelectorAll('[data-outcome]').forEach((b) => b.addEventListener('click', () => {
      walk.querySelectorAll('[data-outcome]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
      const r = $('.walk-reply'); r.textContent = replies[b.dataset.outcome]; r.hidden = false;
      $('.walk-help').hidden = b.dataset.outcome !== 'stayed';
    }));
  }
})();
