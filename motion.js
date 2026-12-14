(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.site-header');
  const world = document.querySelector('.world-art');
  const immersive = document.body.classList.contains('fever');
  let pending = false;
  function update() {
    pending = false;
    const extent = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const offset = immersive && !reduced.matches && innerWidth > 900
      ? (world.getBoundingClientRect().top - innerHeight / 2) * -.045 : 0;
    header.style.setProperty('--read', Math.min(1, Math.max(0, scrollY / extent)));
    header.classList.toggle('compact', scrollY > 80);
    if (immersive) world.style.setProperty('--drift', Math.max(-18, Math.min(18, offset)) + 'px');
  }
  function schedule() {
    if (!pending) requestAnimationFrame(update);
    pending = true;
  }
  for (const event of ['scroll', 'resize', 'load']) addEventListener(event, schedule, {passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(document.body);
  update();

  if (!Element.prototype.animate) return;
  const active = new Set();
  function play(el, from, duration, delay = 0) {
    if (reduced.matches) return;
    const effect = el.animate([from, {opacity:1, transform:'none'}],
      {duration, delay, easing:'cubic-bezier(.18,.78,.22,1)', fill:'backwards'});
    active.add(effect);
    effect.onfinish = effect.oncancel = () => active.delete(effect);
  }
  reduced.addEventListener('change', () => {
    if (reduced.matches) active.forEach(effect => effect.cancel());
    schedule();
  });
  const shot = document.querySelector('#shot-main');
  shot.addEventListener('load', () => {
    if (shot.getBoundingClientRect().top < innerHeight)
      play(shot, {opacity:.45, transform:'translateX(10px)'}, 300);
  });
  const status = document.querySelector('#copy-status');
  new MutationObserver(() => play(status, {opacity:0, transform:'translateY(5px)'}, 260))
    .observe(status, {childList:true});

  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (target.matches(':focus-within')) continue;
      const siblings = [...target.parentElement.children];
      const order = target.matches('.feature-card, .stat, .dev-photo, .contact-row')
        ? siblings.indexOf(target) : 0;
      const shift = target.matches('.interest-panel, .about-copy') ? 22 :
        target.matches('.partnership-grid > div, .about-grid > div') ? -22 : 0;
      const transform = target.matches('.trailer-frame, .world-art')
        ? 'scale(.96)' : 'translate(' + (innerWidth > 700 ? shift : 0) + 'px, 26px)';
      play(target, {opacity:0, transform}, 560, order * 95);
    }
  }, {rootMargin:'0px 0px -5% 0px'});
  document.querySelectorAll([
    '.about-grid > *', '.section-head', '.feature-card', '.trailer-frame', '.sub-title',
    '#screenshots', '.dev-text', '.dev-photo', '.world-grid > *', '.studio-grid > div:first-child',
    '.studio-logo-tile', '.stat', '.prev-card', '.partnership-grid > *', '.contact-row', '.contact-foot'
  ].join(',')).forEach(el => observer.observe(el));
})();

(() => {
  const stage = document.querySelector('#hero');
  for (let i = 0; i < 24; i++) {
    const spark = document.createElement('i');
    spark.className = 'ember';
    spark.setAttribute('aria-hidden', 'true');
    spark.style.left = (i % 2 ? 99 - i * .35 : 1 + i * .35) + '%';
    spark.style.bottom = (i * 37 % 96) + '%';
    spark.style.animationDelay = -(i * .71 % 4.5) + 's';
    stage.append(spark);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => stage.classList.toggle('offscreen', !entry.isIntersecting))
      .observe(stage);
  }
})();
