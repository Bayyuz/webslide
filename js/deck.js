/* Slide engine: navigation, click steps, progress bar, URL hash.
   Keys:  → ↓ Space PageDown Enter = next    ← ↑ PageUp Backspace = previous
          Home / End = first / last slide    f = fullscreen    t = dark / light
   Mouse/touch: click the right 70% of the screen = next, left 30% = previous. */
const S = [...document.querySelectorAll('.s')],
      bar = document.getElementById('bar'),
      cnt = document.getElementById('cnt');

let n = Math.min(Math.max((parseInt(location.hash.slice(1)) || 1) - 1, 0), S.length - 1), // slide
    k = 0;                                                                                   // click step

const q = sel => [...S[n].querySelectorAll(sel)];
const max = () => Math.max(0, ...q('[data-i],[data-out]').flatMap(e => [+e.dataset.i || 0, +e.dataset.out || 0]));

function go() {
  S.forEach((s, i) => s.classList.toggle('active', i == n));
  q('[data-i]').forEach(e => e.classList.toggle('on', +e.dataset.i <= k));
  q('[data-out]').forEach(e => e.classList.toggle('off', k >= +e.dataset.out));
  bar.firstElementChild.style.setProperty('--p', n / ((S.length - 1) || 1) * 100 + '%');
  cnt.textContent = (n + 1) + ' / ' + S.length;
  history.replaceState(null, '', '#' + (n + 1));
}

function next() { if (k < max()) k++; else if (n < S.length - 1) { n++; k = 0; } go(); }
function prev() { if (k > 0) k--; else if (n > 0) { n--; k = max(); } go(); }

document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); prev(); }
  else if (e.key == 'Home') { n = 0; k = 0; go(); }
  else if (e.key == 'End') { n = S.length - 1; k = 0; go(); }
  else if (e.key == 'f') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }
  else if (e.key == 't') {
    const r = document.documentElement;
    r.dataset.theme = r.dataset.theme == 'light' ? 'dark' : 'light';
  }
});

document.addEventListener('click', e => e.clientX > innerWidth * .3 ? next() : prev());

// A missing image is removed instead of showing a broken icon
document.querySelectorAll('img.art').forEach(i =>
  i.addEventListener('error', () => { console.warn('Image not found:', i.getAttribute('src')); i.remove(); }));

go();
