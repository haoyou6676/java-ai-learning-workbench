(() => {
  const chooseTheme = (saved, hour) => saved === 'day' || saved === 'night' ? saved : hour >= 7 && hour < 19 ? 'day' : 'night';

  if (typeof document === 'undefined') {
    const cases = [[null, 6, 'night'], [null, 7, 'day'], [null, 18, 'day'], [null, 19, 'night'], ['night', 12, 'night'], ['day', 23, 'day'], ['invalid', 12, 'day']];
    if (cases.some(([saved, hour, expected]) => chooseTheme(saved, hour) !== expected)) throw new Error('Day/night selection check failed');
    return;
  }

  let saved;
  try { saved = localStorage.getItem('xingkong-theme-v1'); } catch { /* Use local time when storage is unavailable. */ }
  const root = document.documentElement;
  function apply(theme) {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'day' ? '#f3eee4' : '#070a1c');
    for (const button of document.querySelectorAll('.theme-toggle')) {
      button.textContent = theme === 'day' ? '☀ 日间' : '☾ 夜览';
      button.setAttribute('aria-pressed', String(theme === 'night'));
      button.setAttribute('aria-label', theme === 'day' ? '切换为星空夜览' : '切换为日间模式');
    }
  }
  apply(chooseTheme(saved, new Date().getHours()));
  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.theme);
    if(document.body.classList.contains('site-interior')){
      const header=document.querySelector('.breadcrumb,.site-nav,.academy-header,.header-actions,.topbar>nav');
      const slots=header?[header]:[...document.querySelectorAll('.admin-identity,.gate-actions')];
      for(const slot of slots){
        const back=document.createElement('a');back.className='site-back';back.href=location.pathname==='/learn.html'?'/programming.html':'/';back.setAttribute('aria-label','返回上一页');back.title='返回上一页';
        back.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4m5-5-5 5 5 5"/></svg><span class="site-back-label">返回</span>';
        back.addEventListener('click',event=>{if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){event.preventDefault();history.back();}}catch{/* Keep the explicit site fallback. */}});
        const brand=slot.querySelector(':scope>.site-brand,:scope>.academy-brand');if(brand)brand.after(back);else slot.prepend(back);
      }
    }
    for (const button of document.querySelectorAll('.theme-toggle')) button.addEventListener('click', () => {
      const theme = root.dataset.theme === 'day' ? 'night' : 'day';
      try { localStorage.setItem('xingkong-theme-v1', theme); } catch { /* Keep the current page usable without storage. */ }
      apply(theme);
    });
  });
})();
