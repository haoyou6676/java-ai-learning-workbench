export function starShadows(count, seed) {
  let value = seed;
  const next = () => ((value = (value * 1664525 + 1013904223) >>> 0) / 4294967296);
  return Array.from({ length: count }, () => `${(next() * 100).toFixed(2)}vw ${(next() * 100).toFixed(2)}vh 0 rgb(205 223 255 / ${(0.4 + next() * 0.6).toFixed(2)})`).join(',');
}

if (typeof document === 'undefined') {
  const sample = starShadows(3, 17);
  if (sample !== starShadows(3, 17) || sample.split(',').length !== 3 || !/vw .*vh/.test(sample) || sample.includes('NaN')) throw new Error('Star field check failed');
} else {
  const sky = document.createElement('div');
  sky.className = 'night-sky';
  sky.setAttribute('aria-hidden', 'true');
  sky.inert = true;
  for (let index = 0; index < 3; index++) {
    const layer = document.createElement('span');
    layer.className = 'star-layer';
    layer.style.boxShadow = starShadows(38, 471 + index * 73);
    sky.append(layer);
  }
  for (const name of ['meteor', 'meteor meteor-two']) {
    const meteor = document.createElement('span');
    meteor.className = name;
    sky.append(meteor);
  }
  document.body.prepend(sky);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let requested = true;
  try { requested = localStorage.getItem('xingkong-motion-v1') !== 'off'; } catch { /* Motion works without storage. */ }
  const buttons = [...document.querySelectorAll('.sky-toggle')];
  function update() {
    const enabled = requested && !reduced.matches;
    document.body.classList.toggle('sky-paused', !enabled);
    for (const button of buttons) {
      button.disabled = reduced.matches;
      button.setAttribute('aria-pressed', String(enabled));
      button.setAttribute('aria-label', reduced.matches ? '已按系统设置减少星空动态效果' : enabled ? '暂停星空动效' : '开启星空动效');
      const label = document.createElement('span');
      label.className = 'sky-label';
      label.textContent = '星空动效';
      const status = document.createElement('span');
      status.textContent = enabled ? '开' : '静态';
      button.replaceChildren(label, status);
      if (reduced.matches) button.title = '已遵循系统的减少动态效果设置';
      else button.removeAttribute('title');
    }
  }
  for (const button of buttons) button.addEventListener('click', () => {
    requested = !requested;
    try { localStorage.setItem('xingkong-motion-v1', requested ? 'on' : 'off'); } catch { /* Keep the in-page setting. */ }
    update();
  });
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('sky-hidden', document.hidden));
  update();
}
