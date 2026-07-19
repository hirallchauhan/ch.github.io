/* ==========================================================
   Hiral Chauhan — Premium Portfolio JS
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Loader ---- */
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('hide'), 400);
  });

  /* ---- Year ---- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---- Theme toggle ---- */
  const themeBtn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.documentElement.classList.add('dark');
  themeBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    playClick();
  });

  /* ---- Mobile hamburger ---- */
  const burger = document.getElementById('hamburger');
  const menu = document.getElementById('nav-menu');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    menu.classList.toggle('open');
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open'); menu.classList.remove('open'); playClick();
  }));

  /* ---- Nav scroll style + active section ---- */
  const nav = document.getElementById('nav');
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-menu a');
  const setActive = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
    let cur = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 140) cur = s.id;
    });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
    document.getElementById('back-top').classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  /* ---- Back to top ---- */
  document.getElementById('back-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---- Typing effect ---- */
  const words = ['Data Analyst', 'Power BI Developer', 'AI & Machine Learning Enthusiast'];
  const typed = document.getElementById('typed');
  let wi = 0, ci = 0, del = false;
  const type = () => {
    const w = words[wi];
    typed.textContent = w.slice(0, ci);
    if (!del && ci < w.length) { ci++; setTimeout(type, 85); }
    else if (del && ci > 0)     { ci--; setTimeout(type, 40); }
    else {
      del = !del;
      if (!del) wi = (wi + 1) % words.length;
      setTimeout(type, del ? 1400 : 400);
    }
  };
  type();

  /* ---- Reveal on scroll ---- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // animate bars
        e.target.querySelectorAll('.bar').forEach(b => b.classList.add('animate'));
        // animate counters
        if (e.target.classList.contains('stat')) {
          const el = e.target.querySelector('.counter');
          if (el && !el.dataset.done) {
            el.dataset.done = '1';
            const target = parseFloat(el.dataset.target);
            const dec = parseInt(el.dataset.decimals || '0', 10);
            let cur = 0; const step = target / 60;
            const tick = () => {
              cur += step;
              if (cur >= target) { el.textContent = target.toFixed(dec); return; }
              el.textContent = cur.toFixed(dec);
              requestAnimationFrame(tick);
            };
            tick();
          }
        }
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal, .stat').forEach(el => io.observe(el));

  /* ---- Cursor glow ---- */
  const glow = document.getElementById('cursor-glow');
  window.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });

  /* ---- Ripple + click sound ---- */
  document.querySelectorAll('.btn, .click-sound').forEach(el => {
    el.addEventListener('click', function (e) {
      const r = document.createElement('span');
      r.className = 'ripple';
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      r.style.width = r.style.height = size + 'px';
      r.style.left = (e.clientX - rect.left - size / 2) + 'px';
      r.style.top  = (e.clientY - rect.top  - size / 2) + 'px';
      this.appendChild(r);
      setTimeout(() => r.remove(), 600);
      playClick();
    });
  });

  /* ---- Tilt (projects) ---- */
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const rx = ((y / r.height) - 0.5) * -8;
      const ry = ((x / r.width)  - 0.5) *  8;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = '');
  });

  /* ---- Premium click "ding" via WebAudio (no external files) ---- */

  /* ---- Lightbox ---- */
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-caption');
  const thumbs = Array.from(document.querySelectorAll('.project-thumb img, .extra-thumbs img'));
  let lbIdx = 0;
  const showLb = (i) => {
    lbIdx = (i + thumbs.length) % thumbs.length;
    lbImg.src = thumbs[lbIdx].src;
    lbImg.alt = thumbs[lbIdx].alt;
    lbCap.textContent = thumbs[lbIdx].alt;
  };
  const openLb = (i) => { showLb(i); lb.classList.add('open'); lb.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; };
  const closeLb = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden','true'); document.body.style.overflow=''; };
  thumbs.forEach((img, i) => img.addEventListener('click', () => openLb(i)));
  document.getElementById('lb-close').addEventListener('click', closeLb);
  document.getElementById('lb-prev').addEventListener('click', () => showLb(lbIdx - 1));
  document.getElementById('lb-next').addEventListener('click', () => showLb(lbIdx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
    else if (e.key === 'ArrowRight') showLb(lbIdx + 1);
  });

  let audioCtx;
  function playClick() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const t = audioCtx.currentTime;
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(880, t);
      o.frequency.exponentialRampToValueAtTime(1760, t + 0.08);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.15, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(audioCtx.destination);
      o.start(t); o.stop(t + 0.2);
    } catch (e) { /* ignore */ }
  }
});