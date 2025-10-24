// simple confetti + automatic candle control + modal for date cards
(function(){
  const confettiRoot = document.getElementById('confetti');
  const cake = document.getElementById('cake');
  const candles = cake.querySelectorAll('.candle');

  function makePiece(){
    const el = document.createElement('div');
    el.className = 'piece';
    const size = 8 + Math.random()*10;
    const colors = ['#ff6b6b','#ffd166','#6bc3ff','#9b5cff','#55d8c3'];
    Object.assign(el.style,{
      position:'fixed',
      left: (Math.random()*100) + 'vw',
      top: '-10vh',
      width: size+'px',
      height: size+'px',
      background: colors[Math.floor(Math.random()*colors.length)],
      transform: 'rotate('+ (Math.random()*360) +'deg)',
      opacity: 0.95,
      borderRadius: (Math.random()>0.5 ? '3px' : '50%'),
      zIndex: 9999,
      pointerEvents: 'none'
    });
    confettiRoot.appendChild(el);

    const duration = 2200 + Math.random()*1800;
    const endX = (Math.random()-0.5) * 100;
    const endY = window.innerHeight + 100;
    const start = performance.now();

    function frame(t){
      const p = Math.min(1,(t-start)/duration);
      el.style.transform = `translate(${endX*p}px, ${endY*p}px) rotate(${p*720}deg)`;
      el.style.opacity = String(1 - p*0.9);
      if(p < 1) requestAnimationFrame(frame);
      else el.remove();
    }
    requestAnimationFrame(frame);
  }

  function burst(count=30){
    for(let i=0;i<count;i++) setTimeout(makePiece, i*20);
  }

  function extinguish(){
    candles.forEach(c => c.classList.add('extinguished'));
  }
  function relight(){
    candles.forEach(c => c.classList.remove('extinguished'));
  }

  // Automatic sequence on page load: short celebration, extinguish + confetti, then relight.
  window.addEventListener('load', ()=>{
    setTimeout(()=> burst(30), 400);
    setTimeout(()=>{
      extinguish();
      burst(60);
      setTimeout(relight, 3500);
    }, 1600);
  });

  /* ---------- Modal for date cards ---------- */
  const modal = document.getElementById('modal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalMsg = document.getElementById('modalMsg');

  // create a simple SVG avatar with initials as data URL
  function avatarDataUrl(name, w=300, h=300){
    const initials = (name.split(' ').map(s=>s[0]||'').slice(0,2).join('')).toUpperCase();
    const colors = ['#ff6b6b','#ffd166','#6bc3ff','#9b5cff','#55d8c3','#ffc09f'];
    const bg = colors[name.length % colors.length];
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>
      <rect width='100%' height='100%' fill='${bg}' rx='24' />
      <text x='50%' y='52%' font-size='72' font-family='Arial, Helvetica, sans-serif' fill='#fff' text-anchor='middle' dominant-baseline='middle' font-weight='700'>${initials}</text>
    </svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function openModal(name, msg, imgSrc){
    modalTitle.textContent = name;
    modalMsg.textContent = msg;
    if(imgSrc){
      modalImg.src = imgSrc;
    } else {
      modalImg.src = avatarDataUrl(name, 600, 600);
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  // wire up card clicks
  document.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('click', ()=>{
      const name = card.getAttribute('data-name') || card.querySelector('.name')?.textContent || 'Friend';
      const msg = card.getAttribute('data-message') || 'Happy Birthday!';
      const img = card.getAttribute('data-image') || null; // <-- use this
      openModal(name, msg, img);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  window.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });

})();