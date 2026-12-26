import { check, model, calls, SEVERE } from './check.js';
import { AGE0, table } from './model.js';

const $ = (id) => document.getElementById(id), LOW = 85, HIGH = 160, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let mm = 110, age = 18, swelling = false;
const words = {
  severe: ['Severe', 'Take the child to a health worker today. Severe malnutrition can be treated, and early treatment saves lives.'],
  moderate: ['Moderate', 'The child needs a check-up soon and should be measured again. Ask a health worker about extra food.'],
  normal: ['Normal range', 'The arm is a healthy size. If the child has lost weight or is ill, get their weight and height checked too.'],
};

// ---- the tape ----------------------------------------------------------
const tape = $('tape'), strip = $('strip'), px = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--px'));
for (let n = 60; n <= 190; n += 5) { const b = document.createElement('b'); b.textContent = n; b.style.left = `calc(${n} * var(--px))`; strip.append(b); }
const slide = (at) => { strip.style.transform = `translateX(calc(${-at} * var(--px)))`; };
let from = null;
tape.addEventListener('pointerdown', (e) => { from = { x: e.clientX, mm }; tape.setPointerCapture(e.pointerId); });
tape.addEventListener('pointermove', (e) => { if (!from) return; const at = clamp(from.mm - (e.clientX - from.x) / px(), LOW, HIGH); slide(at); if (Math.round(at) !== mm) { mm = Math.round(at); show(false); } });
for (const end of ['pointerup', 'pointercancel']) tape.addEventListener(end, () => { from = null; slide(mm); });
const by = (n) => { mm = clamp(mm + n, LOW, HIGH); show(); };
tape.addEventListener('keydown', (e) => { const n = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10, Home: -999, End: 999 }[e.key]; if (n) { e.preventDefault(); by(n); } });
$('less').addEventListener('click', () => by(-1)); $('more').addEventListener('click', () => by(1));

// ---- the answer --------------------------------------------------------
function show(move = true) {
  const zone = check(mm, swelling), [title, next] = words[zone], p = model(age, mm), yes = calls(age, mm), byArm = check(mm);
  document.body.dataset.zone = zone; $('mm').textContent = mm; $('verdict').textContent = title; $('next').textContent = swelling && byArm !== 'severe' ? `Swelling in both feet counts as severe at any arm size. ${next}` : next; if (move) slide(mm);
  tape.setAttribute('aria-valuenow', mm); tape.setAttribute('aria-valuetext', `${mm} millimetres, ${title}`); $('age-out').textContent = `${age} months`;
  $('says').textContent = `${age} months, ${mm} mm: our model gives a ${p}% chance and says ${yes ? 'severe' : 'not severe'}. ${zone === 'severe' ? (yes ? 'It agrees with WHO.' : swelling && byArm !== 'severe' ? 'It cannot see the swelling, so it misses this child.' : 'It would miss this child.') : yes ? 'WHO does not.' : 'It agrees with WHO.'}`;
  draw();
}

// ---- the map: age across, arm size up ----------------------------------
const map = $('map'), g = map.getContext('2d'), TOP = 130, BOX = { l: 48, r: 4, t: 8, b: 48 }; let sx, sy;
function draw() {
  const w = map.clientWidth, h = map.clientHeight, d = Math.min(devicePixelRatio || 1, 2); if (!w) return; if (map.width !== Math.round(w * d) || map.height !== Math.round(h * d)) { map.width = Math.round(w * d); map.height = Math.round(h * d); }
  g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); const css = getComputedStyle(document.documentElement), red = css.getPropertyValue('--red'), ink = css.getPropertyValue('--ink');
  sx = (w - BOX.l - BOX.r) / table.length; sy = (h - BOX.t - BOX.b) / (TOP - LOW); const X = (a) => BOX.l + (a - AGE0) * sx, Y = (m) => BOX.t + (TOP - m) * sy;
  g.fillStyle = '#e6e3de'; g.fillRect(BOX.l, BOX.t, w - BOX.l - BOX.r, h - BOX.t - BOX.b); const miss = new Path2D(); g.fillStyle = red;
  for (let a = AGE0; a < AGE0 + table.length; a++) for (let m = LOW; m < SEVERE; m++) { const x = Math.floor(X(a)), y = Math.floor(Y(m + 1)), cell = [x, y, Math.floor(X(a + 1)) - x, Math.floor(Y(m)) - y]; if (calls(a, m)) g.fillRect(...cell); else miss.rect(...cell); }
  g.save(); g.clip(miss); g.fillStyle = '#ffd9de'; g.fillRect(0, 0, w, h); g.strokeStyle = red; g.lineWidth = 2; g.beginPath(); for (let x = -h; x < w; x += 9) { g.moveTo(x, h); g.lineTo(x + h, 0); } g.stroke(); g.restore();
  g.fillStyle = ink; g.fillRect(BOX.l, Y(SEVERE) - 1.5, w - BOX.l - BOX.r, 3); g.font = '600 14px Archivo, system-ui, sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'right';
  g.fillText('mm', BOX.l - 8, BOX.t + 8); for (const m of [90, 100, 115, 125]) g.fillText(m, BOX.l - 8, Y(m)); g.textAlign = 'left'; g.fillText('WHO severe line, 115 mm', BOX.l + 10, Y(SEVERE) - 14);
  g.textAlign = 'center'; for (const a of [12, 24, 36, 48]) g.fillText(a, X(a) + sx / 2, h - BOX.b + 16); g.fillText('Age in months', BOX.l + (w - BOX.l) / 2, h - 10);
  const x = X(age) + sx / 2, y = Y(clamp(mm, LOW, TOP - 1) + .5); g.beginPath(); g.arc(x, y, 10, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 4; g.strokeStyle = ink; g.stroke();
}
map.addEventListener('pointerdown', (e) => { age = clamp(AGE0 + Math.floor((e.offsetX - BOX.l) / sx), 6, 59); mm = clamp(Math.floor(TOP - (e.offsetY - BOX.t) / sy), LOW, TOP - 1); $('age').value = age; show(); });

const scores = [['Always guessing', 49.5], ['Logistic regression', 49.6], ['AdaBoost', 49.5], ['Random forest', 48.3], ['XGBoost', 46], ['Gradient boosting', 45.7], ['Nearest neighbours', 37.8], ['SVM', 36.7], ['Decision tree', 32.6]];
$('models').append(...scores.map(([n, v], i) => { const li = document.createElement('li'); li.className = i ? '' : 'guess'; li.innerHTML = `<span>${n}</span><span><i style="width:${v / 50 * 100}%"></i></span><b>${v.toFixed(1)}%</b>`; return li; }));
$('age').addEventListener('input', (e) => { age = +e.target.value; show(); });
for (const r of document.querySelectorAll('[name=swelling]')) r.addEventListener('change', () => { swelling = !!r.value; show(); });
new ResizeObserver(draw).observe(map); document.fonts.ready.then(draw); show();
