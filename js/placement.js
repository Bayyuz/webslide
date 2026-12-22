/* Reads data-x / data-y / data-size and turns them into CSS variables.
     data-x="3/4"  -> centre of column 3 on a 4-column grid
     data-x="75%"  -> 75% from the left
     data-size="40" -> 40% of the slide height */
const pos = v => {
  v = v.trim();
  if (v.endsWith('%')) return parseFloat(v) / 100;
  const [a, b] = v.split('/').map(Number);
  if (!b || isNaN(a)) { console.warn('Invalid position:', v); return .5; }
  return (a - .5) / b;
};

document.querySelectorAll('[data-x][data-y]').forEach(e => {
  e.style.setProperty('--x', pos(e.dataset.x));
  e.style.setProperty('--y', pos(e.dataset.y));
});
document.querySelectorAll('[data-size]').forEach(e => e.style.setProperty('--h', e.dataset.size));
