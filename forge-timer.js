(() => {
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
    .box{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483647;
      display:flex;gap:6px;align-items:center;background:#232732;border:2px solid #ffb13b;padding:8px;
      font:600 16px system-ui,sans-serif;color:#eef0f4}
    button{font:inherit;color:inherit;background:transparent;border:1px solid #545b6c;padding:8px 10px;
      font-variant-numeric:tabular-nums}
    button:focus-visible{outline:3px solid #ffb13b}
    [hidden]{display:none}
  </style>
  <div class="box">
    <button id="main">Rest 1:15</button>
    <button id="add" hidden>+15s</button>
    <button id="stop" hidden>Stop</button>
  </div>`;
  document.body.appendChild(host);
  const [main, add, stop] = ['main', 'add', 'stop'].map(id => root.getElementById(id));
  let end = 0, timer;
  const tick = () => {
    const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    main.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    if (!s) {
      reset('Go! Tap to rest');
      if (navigator.vibrate) navigator.vibrate(300);
    }
  };
  const reset = label => {
    clearInterval(timer);
    main.textContent = label;
    add.hidden = stop.hidden = true;
  };
  main.onclick = () => {
    clearInterval(timer);
    end = Date.now() + 75000;
    add.hidden = stop.hidden = false;
    timer = setInterval(tick, 250);
    tick();
  };
  add.onclick = () => { end += 15000; tick(); };
  stop.onclick = () => reset('Rest 1:15');
})();
