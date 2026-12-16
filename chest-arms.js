const moves = [
  ['Push-ups', '8–12 reps', 'Chest. Use your knees if needed.'],
  ['Decline push-ups', '8–12 reps', 'Upper chest. Feet on a sturdy step.'],
  ['Diamond push-ups', '6–10 reps', 'Triceps. Hands close together.'],
  ['Backpack curls', '10–15 reps', 'Biceps. Keep elbows still.'],
  ['Hammer curls', '10–15 reps', 'Forearms. Use water bottles.'],
  ['Wrist curls', '15–20 reps', 'Forearms. Move slowly.']
];
const REST = 75, KEY = 'forge-chest-arms';
const today = new Date().toDateString();
let done = {};
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  if (saved && saved.day === today) done = saved.done;
} catch (e) {}

const $ = id => document.getElementById(id);
let timer;
const show = s => $('time').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

function stop() { clearInterval(timer); show(REST); }
function rest() {
  stop();
  const end = Date.now() + REST * 1000;
  timer = setInterval(() => {
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    show(left);
    if (!left) {
      clearInterval(timer);
      $('time').textContent = 'Go!';
      if (navigator.vibrate) navigator.vibrate(300);
    }
  }, 250);
}
function update() {
  const n = Object.values(done).filter(Boolean).length;
  $('fill').style.width = (n / (moves.length * 3) * 100) + '%';
  try { localStorage.setItem(KEY, JSON.stringify({ day: today, done })); } catch (e) {}
}
function render() {
  $('list').innerHTML = moves.map(([name, reps, tip], i) =>
    `<section><h2>${name}</h2><small>${reps} · ${tip}</small><div class="sets">` +
    [1, 2, 3].map(s => `<button data-id="${i}-${s}" aria-pressed="${!!done[i + '-' + s]}">Set ${s}</button>`).join('') +
    '</div></section>').join('');
  update();
}
$('list').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const id = b.dataset.id;
  done[id] = !done[id];
  b.setAttribute('aria-pressed', done[id]);
  done[id] ? rest() : stop();
  update();
});
$('skip').onclick = stop;
$('reset').onclick = () => { done = {}; stop(); render(); };
render();
