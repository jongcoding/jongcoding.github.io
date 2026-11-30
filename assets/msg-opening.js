(() => {
  'use strict';

  const preview = document.querySelector('[data-opening]');
  if (!preview) return;
  const stage = preview.querySelector('.opening-stage');
  const control = preview.querySelector('.opening-run');
  const fallback = preview.querySelector('.opening-still-link');
  const label = control.querySelector('.opening-label');
  const status = preview.querySelector('[data-opening-status]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const folder = 'assets/msg-opening/';
  let phase = 'ready';
  let scene;
  let inView = false;
  let played = false;

  // Positions in the official 770 × 571 logo, in the order the leaves grow back.
  const leaves = [
    [10,82.2078,28.7215,6.2338], [9,77.6623,42.732,6.6234],
    [8,71.1688,14.1856,11.8182], [7,64.2857,6.1296,8.4416],
    [6,62.3377,21.5412,9.3506], [5,59.6104,2.8021,5.0649],
    [4,50.2597,19.7898,8.8312], [3,47.013,0.7005,9.6104],
    [2,42.2078,25.2189,6.3636], [1,38.961,7.8809,7.013]
  ];
  const colors = ['#d9662b','#e8913a','#c4472b','#f0b44a','#b9552e','#e07a35'];

  function element(tag, className, parent) {
    const node = document.createElement(tag);
    node.className = className;
    parent.append(node);
    return node;
  }
  function picture(file, className, parent, hasSmallVersion = false) {
    const img = element('img', className, parent);
    img.alt = '';
    if (hasSmallVersion) img.srcset = folder + file + '.webp 2x';
    img.src = folder + file + (hasSmallVersion ? '-small.webp' : '.webp');
    return img;
  }

  function addBurst(parent) {
    // The event used a seeded burst so the same leaves travel the same paths on replay.
    let seed = Math.imul(2026 + 97, 2654435761) >>> 0;
    function between(low, high) {
      seed = (seed + 0x6d2b79f5) >>> 0;
      let mixed = Math.imul(seed ^ (seed >>> 15), seed | 1);
      mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
      return low + (high - low) * (((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296);
    }
    for (let i = 0; i < 36; i++) {
      const angle = i * 2 * Math.PI / 36 + between(-.18,.18);
      const distance = between(40,78);
      const leaf = element('i','maple-particle',parent);
      leaf.style.setProperty('--dx', Math.cos(angle) * distance + 'cqw');
      leaf.style.setProperty('--dy', (Math.sin(angle) * distance * .72 + between(4,16)) + 'cqw');
      leaf.style.setProperty('--turn', between(360,980) * (between(0,1)<.5 ? -1 : 1) + 'deg');
      leaf.style.setProperty('--size', between(24,44) / 16 + 'cqw');
      leaf.style.setProperty('--delay', Math.round(between(0,240)) + 'ms');
      leaf.style.setProperty('--duration', Math.round(between(1800,2600)) + 'ms');
      leaf.style.backgroundColor = colors[i % colors.length];
    }
  }

  function prepareScene() {
    const frame = element('div','msg-scene',stage);
    picture('ground','board-ground',frame);
    const sweep = element('div','board-sweep',frame);
    picture('board','board-ring',sweep);
    picture('board','board-dice',frame);
    const curtain = element('div','opening-curtain',frame);
    picture('plaza','opening-plaza',curtain);
    element('div','opening-flare',curtain);
    const logo = element('div','maple-logo',curtain);
    picture('logo-branch','maple-branch',logo,true);
    picture('lettering','maple-lettering',logo,true);
    for (const [order, left, top, width] of leaves) {
      const leaf = picture('logo-leaf-' + String(order).padStart(2,'0'), 'maple-leaf', logo);
      Object.assign(leaf.style,{left:left+'%', top:top+'%', width:width+'%'});
      leaf.style.setProperty('--delay',(120 + (10-order)*55)+'ms');
    }
    addBurst(curtain);
    picture('board','board-complete',frame);
    return Promise.all(Array.from(frame.querySelectorAll('img'), img=>img.decode()));
  }

  function display(next) {
    phase = next;
    preview.dataset.state = next;
    stage.hidden = next === 'ready' || next === 'loading';
    const key = {ready:'play',loading:'loading',playing:'skip',done:reduced.matches?'return':'replay'}[next];
    label.textContent = control.dataset[key];
    status.textContent = next === 'done' ? control.dataset.finished : '';
  }

  async function play(automatic = false) {
    if (phase === 'loading') return;
    if (phase === 'playing') { display('done'); return; }
    if (phase === 'done' && reduced.matches) { display('ready'); return; }
    const showStill = reduced.matches;
    display('loading');
    try {
      if (showStill) {
        if (!stage.querySelector('.board-complete')) picture('board','board-complete',stage);
        await stage.querySelector('.board-complete').decode();
      } else {
        if (!scene) {
          stage.replaceChildren();
          scene = prepareScene();
        }
        await scene;
      }
      if (automatic && (!inView || document.hidden)) {
        display('ready');
        return;
      }
      if (showStill !== reduced.matches) {
        display('ready');
        return play(automatic);
      }
      played = true;
      display(showStill ? 'done' : 'playing');
    } catch {
      played = true;
      display('ready');
      control.hidden = true;
      fallback.hidden = false;
      if (!automatic) fallback.focus({ preventScroll: true });
    }
  }

  preview.addEventListener('animationend', event => {
    if (event.animationName === 'msg-board-finish' && phase === 'playing') display('done');
  });
  function syncPlayback() {
    const visible = inView && !document.hidden;
    preview.dataset.paused = String(!visible);
    if (visible && !played && phase === 'ready') play(true);
  }
  reduced.addEventListener('change', () => {
    if (phase === 'playing' || phase === 'done') display('done');
    syncPlayback();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  control.addEventListener('click', () => play());
  control.hidden = false;
  fallback.hidden = true;
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= .4;
      syncPlayback();
    }, { threshold: [0, .4] });
    observer.observe(preview.querySelector('.opening-image'));
  } else {
    inView = true;
    syncPlayback();
  }
})();
