/* ===== LENIS SMOOTH SCROLL ===== */
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

/* ===== AOS INIT ===== */
AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80,
});

/* ===== GSAP + SCROLLTRIGGER ===== */
gsap.registerPlugin(ScrollTrigger);

// Hero title animation
gsap.from('.hero-title', {
  duration: 1.2,
  y: 60,
  opacity: 0,
  ease: 'power4.out',
  delay: 0.3,
});

// Parallax hero
gsap.to('#hero-canvas', {
  scrollTrigger: {
    trigger: '#hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  },
  y: 100,
  opacity: 0,
});

// Feature cards stagger
gsap.from('.feature-card', {
  scrollTrigger: {
    trigger: '#features',
    start: 'top 80%',
  },
  duration: 0.8,
  y: 50,
  opacity: 0,
  stagger: 0.15,
  ease: 'power3.out',
});

// Section titles parallax
gsap.utils.toArray('.section-title').forEach((el) => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 85%' },
    duration: 1,
    y: 40,
    opacity: 0,
    ease: 'power3.out',
  });
});

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

/* ===== MOBILE MENU ===== */
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  const icon = menuToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

// Close on link click
mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuToggle.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
  });
});

/* ===== ANIMATED COUNTERS ===== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '+';
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + suffix;
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach((el) => {
  el.dataset.suffix = '+';
  counterObserver.observe(el);
});

/* Programs carousel is now CSS 3D — no JS needed */

/* ===== SWIPER TESTIMONIALS ===== */
new Swiper('.testimonials-swiper', {
  slidesPerView: 1,
  spaceBetween: 24,
  pagination: { el: '.testimonials-swiper .swiper-pagination', clickable: true },
  autoplay: { delay: 4000, disableOnInteraction: false },
  breakpoints: {
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
  grabCursor: true,
});

/* ===== CHART.JS - ACTIVITY ===== */
const activityCtx = document.getElementById('activityChart')?.getContext('2d');
if (activityCtx) {
  const gradient = activityCtx.createLinearGradient(0, 0, 0, 400);
  gradient.addColorStop(0, 'rgba(236, 72, 153, 1)');
  gradient.addColorStop(1, 'rgba(139, 92, 246, 0.2)');

  new Chart(activityCtx, {
    type: 'bar',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Calories',
        data: [420, 680, 520, 750, 610, 890, 480],
        backgroundColor: gradient,
        borderRadius: 12,
        borderSkipped: false,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(17, 5, 40, 0.95)',
          borderColor: 'rgba(236, 72, 153, 0.4)',
          borderWidth: 1,
          titleColor: '#fff',
          bodyColor: '#ec4899',
          padding: 12,
          cornerRadius: 10,
          callbacks: { label: (ctx) => ` ${ctx.parsed.y} kcal` },
        },
      },
      hover: { mode: 'nearest', intersect: true },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#aaa', font: { family: 'Sora', size: 12 } },
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: { color: '#aaa', font: { family: 'Sora', size: 12 } },
          max: 1000,
        },
      },
      animation: {
        duration: 1500,
        easing: 'easeOutQuart',
      },
    },
  });
}

/* ===== CHART.JS - SPLIT DOUGHNUT ===== */
const splitCtx = document.getElementById('splitChart')?.getContext('2d');
if (splitCtx) {
  new Chart(splitCtx, {
    type: 'doughnut',
    data: {
      labels: ['Strength', 'Cardio', 'Yoga', 'HIIT'],
      datasets: [{
        data: [40, 25, 15, 20],
        backgroundColor: ['#7F5AF0', '#3A86FF', '#FF006E', '#A855F7'],
        borderWidth: 0,
        hoverOffset: 8,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#A0A3BD',
            font: { family: 'Poppins', size: 11 },
            padding: 12,
            usePointStyle: true,
            pointStyleWidth: 8,
          },
        },
        tooltip: {
          backgroundColor: 'rgba(17, 24, 39, 0.9)',
          borderColor: 'rgba(127, 90, 240, 0.3)',
          borderWidth: 1,
          titleColor: '#fff',
          bodyColor: '#A0A3BD',
        },
      },
    },
  });
}

/* ===== CHART TABS ===== */
const chartTabs = document.querySelectorAll('.chart-tab');
chartTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    chartTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

/* ===== PRICING TOGGLE ===== */
const billingToggle = document.getElementById('billing-toggle');
const toggleDot = document.getElementById('toggle-dot');
let isAnnual = false;

billingToggle?.addEventListener('click', () => {
  isAnnual = !isAnnual;
  toggleDot.style.transform = isAnnual ? 'translateX(28px)' : 'translateX(0)';
  billingToggle.style.background = isAnnual ? 'rgba(127, 90, 240, 0.5)' : 'rgba(127, 90, 240, 0.3)';

  document.querySelectorAll('.price-monthly').forEach((el) => el.classList.toggle('hidden', isAnnual));
  document.querySelectorAll('.price-annual').forEach((el) => el.classList.toggle('hidden', !isAnnual));
});

/* ===== THREE.JS HERO CANVAS ===== */
(function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  const colors = ['#7F5AF0', '#3A86FF', '#FF006E'];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 2 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = Math.random() * 0.6 + 0.2;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = particles[i].color;
          ctx.globalAlpha = (1 - dist / 100) * 0.15;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p) => { p.update(); p.draw(); });
    drawConnections();
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }

  animate();
})();

/* ===== GSAP SCROLL REVEAL FOR STATS ===== */
gsap.from('.hero-phone-wrapper', {
  scrollTrigger: { trigger: '#hero', start: 'top center' },
  duration: 1.5,
  y: 80,
  opacity: 0,
  ease: 'power4.out',
  delay: 0.5,
});

/* ===== HOVER GLOW ON CARDS ===== */
document.querySelectorAll('.glass-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(127,90,240,0.08), rgba(255,255,255,0.03))`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});
