/* Wavy progress bars. The amplitude fades to zero at both ends so the ends sit
   on a flat, rounded line. The width is read from the CSS --p value (which is
   animated), and the wave is redrawn every frame. You normally never edit this. */
const H = 14,           // bar height (px)
      L = 40,           // wavelength (px)
      A = 3,            // wave amplitude (px)
      R = 2,            // end cap radius (px)
      T = L * .75,      // length of the fade-out at each end (px)
      NS = 'http://www.w3.org/2000/svg';

const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

const bars = [...document.querySelectorAll('.bar i')].map(i => {
  const svg = document.createElementNS(NS, 'svg'),
        path = document.createElementNS(NS, 'path');
  svg.appendChild(path);
  i.appendChild(svg);
  return { i, svg, path };
});

const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);

function render(t) {
  const phase = reduce ? 0 : t / 1400 * 2 * Math.PI;
  for (const b of bars) {
    const W = b.i.clientWidth,
          p = parseFloat(getComputedStyle(b.i).getPropertyValue('--p')) || 0,
          w = W * p / 100;
    b.svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    if (w < R * 2 + 1) { b.path.removeAttribute('d'); continue; }
    let d = '';
    for (let x = R; ; x += 2) {
      if (x > w - R) x = w - R;
      const env = smooth(Math.min(x - R, w - R - x) / T);
      const y = H / 2 + A * env * Math.sin(2 * Math.PI * x / L - phase);
      d += (d ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(2);
      if (x >= w - R) break;
    }
    b.path.setAttribute('d', d);
  }
}

function loop(t) { render(t); requestAnimationFrame(loop); }
requestAnimationFrame(loop);
addEventListener('beforeprint', () => render(0));   // make sure PDF export has waves
