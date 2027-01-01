// The Field Atlas flock and scroll choreography, isolated from the journal UI.
(() => {
  'use strict';
  const entrance = document.querySelector('.field-atlas');
  const scene = entrance.querySelector('.atlas-scene');
  const layers = scene.querySelectorAll('.atlas-range');
  const title = scene.querySelector('.atlas-type');
  const sun = scene.querySelector('.atlas-sun');
  const flock = scene.querySelector('.atlas-flock');
  const shadow = scene.querySelector('.atlas-shadow');
  const cue = scene.querySelector('.atlas-descend');
  const button = entrance.querySelector('.atlas-motion');
  const home = document.getElementById('home');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let motion = !preference.matches;
  let visible = true;
  let last = -1;
  let frame = 0;

  // Original positions, sizes, headings and staggered flight of the eleven birds.
  const birds = [
    [69,42,2.8,12], [73,39,2,-5], [77,38,1.5,17], [70,38,1.35,-8],
    [66,44,1.3,20], [73,43,1,6], [78,41,1.8,-18], [81,36,1.35,0],
    [75,36,1,12], [65,41,1.4,0], [62,44,1,0]
  ];
  birds.forEach(([x,y,w,r],i) => {
    flock.insertAdjacentHTML('beforeend',
      '<svg viewBox="0 0 90 40" style="top:'+y+'%;left:'+x+'%;width:max(10px,'+w+'vw);transform:rotate('+r+'deg);animation-delay:-'+i*.85+'s">' +
      '<path d="M0 2Q32 3 45 24 Q59 6 90 13 Q61 15 45 36 Q26 12 0 2"/></svg>');
  });

  function landscape() {
    frame = 0;
    const v = motion ? Math.min(1, Math.max(0, scrollY / scene.offsetHeight / .54)) : 0;
    if (last === v) return;
    last = v;
    layers.forEach((el,i) => {
      el.style.transform = 'translateY('+([-3,1,6,11][i]*v)+'%) scale('+(1+v*(i+1)*.063)+')';
    });
    // Clear the lettering before the sun passes through the center of the sky.
    title.style.transform = 'translateY('+(-v*36)+'svh) scale('+(1-.08*v)+')';
    title.style.opacity = Math.max(0, 1-v*1.45);
    cue.style.setProperty('--cue-opacity', Math.max(0, 1-v*2.5));
    cue.style.pointerEvents = v >= .4 ? 'none' : '';
    sun.style.transform = 'translate(-50%,'+(-50-v*125)+'%) scale('+(1+v*.32)+')';
    flock.style.transform = 'translate('+(-v*36)+'%,'+(-v*13)+'%) scale('+(1+.5*v)+')';
    shadow.style.transform = 'scaleY('+(1+.78*v)+')';
  }

  function schedule() {
    if (visible && motion && !frame) frame = requestAnimationFrame(landscape);
  }
  function flight() {
    entrance.toggleAttribute('data-moving', motion && visible && !document.hidden);
  }
  function setMotion(on) {
    const previousEnd = entrance.offsetHeight;
    const y = scrollY;
    motion = on;
    entrance.toggleAttribute('data-parallax', motion);
    const label = motion ? 'Pause motion' : 'Enable motion';
    button.title = label;
    button.setAttribute('aria-label', label);
    button.querySelector('path').setAttribute('d', motion ? 'M8 5V19 M16 5V19' : 'M7 4L20 12L7 20Z');
    // Keep the same reading position when the OS preference changes below the scene.
    if (y >= previousEnd) scrollTo({ top: y + entrance.offsetHeight - previousEnd, behavior: 'instant' });
    flight();
    landscape();
  }

  button.hidden = false;
  button.addEventListener('click', () => setMotion(!motion));
  preference.addEventListener('change', event => setMotion(!event.matches));
  setMotion(motion);
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  document.addEventListener('visibilitychange', flight);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      flight();
      schedule();
    }).observe(entrance);
  }

  // A shareable direct entrance plus an instant, keyboard-accessible bypass.
  function enterSite() {
    home.focus({preventScroll:true});
    scrollTo({top: entrance.offsetHeight, behavior:'instant'});
  }
  entrance.querySelector('.atlas-skip').addEventListener('click', event => {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(history.state, '', '#home');
    enterSite();
  });
  // Home links from project pages return directly to the portfolio.
  const fromSite = document.referrer && new URL(document.referrer).origin === location.origin;
  const navigating = performance.getEntriesByType('navigation')[0]?.type === 'navigate';
  if (fromSite && navigating && !location.hash && new URL(document.referrer).pathname !== location.pathname) {
    history.replaceState(history.state, '', '#home');
    enterSite();
  }
})();
