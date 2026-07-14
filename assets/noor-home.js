// Focus-pull reveal on scroll
  const revealEls = document.querySelectorAll('.reveal:not(.in)');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold:0.18, rootMargin:'0px 0px -6% 0px' });
  revealEls.forEach(el=>io.observe(el));

  // Light-catch cursor tracking
  document.querySelectorAll('.catch').forEach(el=>{
    el.addEventListener('mousemove', (e)=>{
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      el.style.setProperty('--mx', x + '%');
      el.style.setProperty('--my', y + '%');
    });
  });

  // Subtle parallax on lifestyle bg + hero media
  const bg = document.getElementById('parallaxBg');
  const heroMedia = document.getElementById('heroCatch');
  let ticking = false;
  window.addEventListener('scroll', ()=>{
    if(!ticking){
      requestAnimationFrame(()=>{
        const y = window.scrollY;
        if(bg){
          const rect = bg.parentElement.getBoundingClientRect();
          if(rect.top < window.innerHeight && rect.bottom > 0){
            bg.style.transform = `translateY(${(rect.top) * -0.08}px)`;
          }
        }
        if(heroMedia && y < window.innerHeight){
          heroMedia.style.transform = `translateY(${y * 0.12}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive:true });

  // Drag-to-scroll on collection rail
  const rail = document.querySelector('.rail');
  if(rail){
    let isDown=false, startX, scrollLeft;
    rail.addEventListener('mousedown', e=>{ isDown=true; startX=e.pageX; scrollLeft=rail.scrollLeft; });
    window.addEventListener('mouseup', ()=> isDown=false);
    rail.addEventListener('mouseleave', ()=> isDown=false);
    rail.addEventListener('mousemove', e=>{
      if(!isDown) return;
      e.preventDefault();
      rail.scrollLeft = scrollLeft - (e.pageX - startX);
    });
  }