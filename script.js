  // Custom cursor
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mouseX=0, mouseY=0, ringX=0, ringY=0;
  window.addEventListener('mousemove', e=>{
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX+'px'; dot.style.top = mouseY+'px';
  });
  function animateRing(){
    ringX += (mouseX-ringX)*0.15;
    ringY += (mouseY-ringY)*0.15;
    ring.style.left = ringX+'px'; ring.style.top = ringY+'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();
  document.querySelectorAll('a, button, .project-card, .skill-row').forEach(el=>{
    el.addEventListener('mouseenter', ()=> ring.classList.add('hovered'));
    el.addEventListener('mouseleave', ()=> ring.classList.remove('hovered'));
  });

  // Scroll progress bar
  const progressBar = document.getElementById('progressBar');
  window.addEventListener('scroll', ()=>{
    const h = document.documentElement;
    const scrolled = (h.scrollTop)/(h.scrollHeight - h.clientHeight)*100;
    progressBar.style.width = scrolled+'%';
  });

  // Mobile nav
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  navToggle.addEventListener('click', ()=> navList.classList.toggle('open'));
  navList.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> navList.classList.remove('open')));

  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold:0.15 });
  document.querySelectorAll('.reveal').forEach(el=> io.observe(el));

  // Magnetic button
  const btn = document.getElementById('magneticBtn');
  btn.addEventListener('mousemove', (e)=>{
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    btn.style.transform = `translate(${x*0.25}px, ${y*0.4}px)`;
  });
  btn.addEventListener('mouseleave', ()=>{ btn.style.transform = 'translate(0,0)'; });

  // Project card tilt
  document.querySelectorAll('.project-card').forEach(card=>{
    card.addEventListener('mousemove', (e)=>{
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width/2)/r.width;
      const y = (e.clientY - r.top - r.height/2)/r.height;
      card.style.transform = `perspective(600px) rotateX(${-y*4}deg) rotateY(${x*4}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', ()=>{ card.style.transform = 'none'; });
  });
