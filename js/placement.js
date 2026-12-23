/* Reads data-x / data-y / data-size / data-w and turns them into CSS variables.
   An element's TOP-LEFT corner is placed on the TOP-LEFT corner of the grid cell you pick.
     data-x="3/4"   -> left edge of column 3 on a 4-column grid (x = 50%)
     data-y="2/5"   -> top edge of row 2 on a 5-row grid (y = 20%)
     data-x="75%"   -> 75% from the left edge, no grid needed
     data-size="40" -> image height = 40% of the slide height
     data-w="30"    -> width = 30% of the slide width */
const pos = v => {
  v = v.trim();
  if (v.endsWith('%')) return parseFloat(v) / 100;
  const [a, b] = v.split('/').map(Number);
  if (!b || isNaN(a)) { console.warn('Invalid position:', v); return 0; }
  return (a - 1) / b;
};

document.querySelectorAll('[data-x][data-y]').forEach(e => {
  e.style.setProperty('--x', pos(e.dataset.x));
  e.style.setProperty('--y', pos(e.dataset.y));
});
document.querySelectorAll('[data-size]').forEach(e => e.style.setProperty('--h', e.dataset.size));
document.querySelectorAll('[data-w]').forEach(e => e.style.setProperty('--w', e.dataset.w));
