/* =====================================================
   SAI DHANUSH AR — PORTFOLIO SCRIPT
   Organized into small, single-purpose modules.
   ===================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Loading screen ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 500);
  });

  /* ---------- 2. Scroll progress bar ---------- */
  const progressBar = document.getElementById('scroll-progress');
  function updateProgress(){
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    progressBar.style.width = scrolled + '%';
  }
  document.addEventListener('scroll', updateProgress);

  /* ---------- 3. Sticky navbar + active link (scroll spy) ---------- */
  const header = document.getElementById('site-header');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  function handleHeaderScroll(){
    header.classList.toggle('scrolled', window.scrollY > 30);
  }

  function scrollSpy(){
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  document.addEventListener('scroll', () => {
    handleHeaderScroll();
    scrollSpy();
    toggleBackToTop();
  });

  /* ---------- 4. Mobile nav toggle ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-links');
  navToggle.addEventListener('click', () => {
    navList.classList.toggle('open');
  });
  navLinks.forEach(link => link.addEventListener('click', () => navList.classList.remove('open')));

  /* ---------- 5. Smooth anchor navigation (native scroll-behavior handles most;
                   this closes mobile menu + accounts for fixed header) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const targetId = this.getAttribute('href');
      if (targetId.length > 1){
        const target = document.querySelector(targetId);
        if (target){
          e.preventDefault();
          const offset = 84;
          window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- 6. Typing animation for hero role ---------- */
  const typedEl = document.getElementById('typed-text');
  const roles = ['Front-End Developer', 'React.js Enthusiast', 'UI Craftsman', 'Problem Solver'];
  let roleIndex = 0, charIndex = 0, deleting = false;

  function typeLoop(){
    const current = roles[roleIndex];
    if (!deleting){
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length){ deleting = true; setTimeout(typeLoop, 1400); return; }
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0){ deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
    }
    setTimeout(typeLoop, deleting ? 45 : 90);
  }
  typeLoop();

  /* ---------- 7. Scroll reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- 8. Animated skill bars + counters (trigger once visible) ---------- */
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const bar = entry.target.querySelector('.skill-bar span');
        const pct = entry.target.getAttribute('data-pct');
        if (bar) bar.style.width = pct + '%';
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.skill-card').forEach(card => skillObserver.observe(card));

  function animateCounter(el){
    const target = parseInt(el.getAttribute('data-count'), 10);
    let count = 0;
    const duration = 1400;
    const stepTime = Math.max(Math.floor(duration / target), 20);
    const step = () => {
      count++;
      el.textContent = count;
      if (count < target) setTimeout(step, stepTime);
      else el.textContent = target;
    };
    step();
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.stat-num[data-count]').forEach(el => counterObserver.observe(el));

  /* ---------- 9. Skills tabs ---------- */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.skills-panel');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('panel-' + btn.dataset.tab).classList.add('active');
      // re-trigger bar animation for newly shown panel
      document.querySelectorAll('#panel-' + btn.dataset.tab + ' .skill-card').forEach(card => {
        const bar = card.querySelector('.skill-bar span');
        const pct = card.getAttribute('data-pct');
        bar.style.width = '0%';
        requestAnimationFrame(() => setTimeout(() => bar.style.width = pct + '%', 50));
      });
    });
  });

  /* ---------- 10. Project filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category.includes(filter);
        card.style.display = show ? '' : 'none';
      });
    });
  });

  /* ---------- 11. Back to top button ---------- */
  const backToTop = document.getElementById('back-to-top');
  function toggleBackToTop(){
    backToTop.classList.toggle('show', window.scrollY > 500);
  }
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- 12. Custom cursor + glow ---------- */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  if (window.matchMedia('(hover: hover)').matches){
    window.addEventListener('mousemove', (e) => {
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
      cursorRing.style.left = e.clientX + 'px';
      cursorRing.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
    });
  }

  /* ---------- 13. Lightweight particle background ---------- */
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  function createParticles(){
    const count = window.innerWidth < 700 ? 32 : 60;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.5 + 0.2
    }));
  }
  function drawParticles(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56,189,248,${p.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(drawParticles);
  }
  resizeCanvas();
  createParticles();
  drawParticles();
  window.addEventListener('resize', () => { resizeCanvas(); createParticles(); });

  /* ---------- 14. Contact form validation (front-end only, no backend) ---------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  function setError(field, msg){
    field.closest('.field').classList.add('error');
    field.closest('.field').querySelector('.err-msg').textContent = msg;
  }
  function clearError(field){
    field.closest('.field').classList.remove('error');
  }
  function isValidEmail(value){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const name = form.querySelector('#field-name');
    const email = form.querySelector('#field-email');
    const message = form.querySelector('#field-message');

    [name, email, message].forEach(clearError);

    if (!name.value.trim()){ setError(name, 'Please enter your name.'); valid = false; }
    if (!email.value.trim() || !isValidEmail(email.value.trim())){ setError(email, 'Enter a valid email address.'); valid = false; }
    if (!message.value.trim()){ setError(message, 'Please write a short message.'); valid = false; }

    if (!valid){
      status.textContent = 'Please fix the highlighted fields.';
      status.className = 'form-status error';
      return;
    }

    status.textContent = 'Message ready — connect an email service to send it.';
    status.className = 'form-status success';
    showToast('Form validated successfully.');
    form.reset();
  });

  /* ---------- 15. Toast helper ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg){
    toast.textContent = msg;
    toast.className = 'show';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- 16. Resume download feedback ---------- */
  document.querySelectorAll('.js-resume-download').forEach(btn => {
    btn.addEventListener('click', () => showToast('Downloading résumé…'));
  });

  /* Initial calls */
  handleHeaderScroll();
  updateProgress();
  scrollSpy();
});
