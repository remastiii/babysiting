'use strict';

(() => {
  const english = document.documentElement.lang === 'en';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const seenKey = 'babyguard-voucher-intro';
  const footer = document.querySelector('.voucher-footer');
  const replay = document.createElement('button');
  replay.className = 'gift-replay';
  replay.type = 'button';
  replay.textContent = english ? 'Replay gift animation' : 'Pogledaj animaciju ponovo';
  footer.append(replay);

  function play() {
    if (document.querySelector('.gift-intro') || reducedMotion.matches) return;
    const previousFocus = document.activeElement;
    const overlay = document.createElement('div');
    overlay.className = 'gift-intro';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'gift-intro-title');
    overlay.setAttribute('tabindex', '-1');
    overlay.innerHTML = `
      <div class="gift-intro-scene" aria-hidden="true">
        <div class="gift-aura"></div><div class="gift-halo"></div>
        <div class="gift-confetti"></div>
        <div class="gift-stage">
          <div class="gift-beam"></div>
          <div class="gift-surprise"><span>BABYGUARD</span><strong>${english ? 'Time for you.' : 'Vreme za vas.'}</strong><span>${english ? 'Care for your little ones.' : 'Briga za vaše mališane.'}</span></div>
          <div class="gift-box"><div class="gift-box-ribbon"></div><span>BABYGUARD</span></div>
          <div class="gift-lid"><div class="gift-bow gift-bow-left"></div><div class="gift-bow gift-bow-right"></div><div class="gift-knot"></div></div>
          <div class="gift-shadow"></div>
        </div>
      </div>
      <div class="gift-intro-caption"><p>${english ? 'A SPECIAL GIFT FOR YOUR FAMILY' : 'POSEBAN POKLON ZA VAŠU PORODICU'}</p><h2 id="gift-intro-title">${english ? 'Someone thought of you.' : 'Neko je mislio na vas.'}</h2></div>`;
    const colors = ['#e8bb65', '#fff0c4', '#80b9ec', '#ffffff', '#b3d5f7'];
    const confetti = overlay.querySelector('.gift-confetti');
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('i');
      const angle = (i / 42) * Math.PI * 2;
      const distance = 150 + (i % 7) * 28;
      piece.style.cssText = `--x:${Math.cos(angle) * distance}px;--y:${Math.sin(angle) * distance - 65}px;--spin:${i * 53}deg;--delay:${(i % 5) * 35}ms;--color:${colors[i % colors.length]}`;
      confetti.append(piece);
    }
    const backgrounds = [...document.body.children].filter(node => node.tagName !== 'SCRIPT');
    const states = backgrounds.map(node => [node, node.inert]);
    states.forEach(([node]) => { node.inert = true; });
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.append(overlay);
    overlay.focus({ preventScroll: true });
    let timer;
    function close() {
      clearTimeout(timer);
      overlay.remove();
      states.forEach(([node, inert]) => { node.inert = inert; });
      document.body.style.overflow = oldOverflow;
      document.removeEventListener('keydown', onKey);
      reducedMotion.removeEventListener('change', onMotionChange);
      if (previousFocus && previousFocus !== document.body) previousFocus.focus({ preventScroll: true });
    }
    function onKey(event) {
      if (event.key === 'Escape') close();
      if (event.key === 'Tab') { event.preventDefault(); overlay.focus(); }
    }
    function onMotionChange() { if (reducedMotion.matches) close(); }
    document.addEventListener('keydown', onKey);
    reducedMotion.addEventListener('change', onMotionChange);
    timer = setTimeout(close, 3900);
    try { sessionStorage.setItem(seenKey, '1'); } catch { /* The intro works without storage. */ }
  }
  replay.addEventListener('click', play);
  let seen = false;
  try { seen = sessionStorage.getItem(seenKey) === '1'; } catch { /* Storage is optional. */ }
  // A shared QR URL stays unchanged. The query parameter is handy for local previews.
  if (!seen || new URLSearchParams(location.search).get('intro') === '1') play();
})();
