/* ============================================
   PORTFOLIO — MAIN JAVASCRIPT
   ============================================ */

// ─── CURSOR GLOW ───────────────────────────────────────────────
const cursorGlow = document.getElementById('cursorGlow');
if (cursorGlow) {
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top  = e.clientY + 'px';
  });

  document.addEventListener('mouseenter', () => { cursorGlow.style.opacity = '1'; });
  document.addEventListener('mouseleave', () => { cursorGlow.style.opacity = '0'; });

  // Grow on clickable hover
  document.querySelectorAll('a, button, .panel, .proj-card, .skill-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorGlow.style.width  = '40px';
      cursorGlow.style.height = '40px';
    });
    el.addEventListener('mouseleave', () => {
      cursorGlow.style.width  = '18px';
      cursorGlow.style.height = '18px';
    });
  });
}

// ─── SCROLL REVEAL ─────────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
}

// ─── SKILL BAR ANIMATION ───────────────────────────────────────
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach(bar => {
        bar.classList.add('animated');
      });
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => {
  barObserver.observe(card);
});

// ─── SPLIT SCREEN 3D TILT ──────────────────────────────────────
const splitContainer = document.getElementById('splitContainer');
if (splitContainer) {
  const panelRed  = document.getElementById('panelRed');
  const panelBlue = document.getElementById('panelBlue');

  splitContainer.addEventListener('mousemove', (e) => {
    const { left, top, width, height } = splitContainer.getBoundingClientRect();
    const x = (e.clientX - left) / width  - 0.5; // -0.5 to 0.5
    const y = (e.clientY - top)  / height - 0.5;

    // Subtle 3D perspective tilt on each panel
    const tiltX = y * 8;
    const tiltY = x * 8;

    if (panelRed) {
      panelRed.style.transform  = `perspective(1200px) rotateX(${-tiltX * 0.5}deg) rotateY(${-tiltY * 0.5}deg)`;
    }
    if (panelBlue) {
      panelBlue.style.transform = `perspective(1200px) rotateX(${-tiltX * 0.5}deg) rotateY(${-tiltY * 0.5}deg)`;
    }
  });

  splitContainer.addEventListener('mouseleave', () => {
    if (panelRed)  panelRed.style.transform  = '';
    if (panelBlue) panelBlue.style.transform = '';
  });
}

// ─── INNER PAGE: PROJECT CARD TILT ────────────────────────────
document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-6px) scale(1.01) perspective(600px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ─── PARTICLE EFFECT IN HERO ─────────────────────────────────
const particlesEl = document.getElementById('particles');
if (particlesEl) {
  const isRed = document.body.classList.contains('page-red');
  const count = 40;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.style.cssText = `
      position: absolute;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      border-radius: 50%;
      background: ${isRed ? 'rgba(200,50,0,0.6)' : 'rgba(0,180,255,0.6)'};
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: floatParticle ${4 + Math.random() * 6}s ease-in-out infinite;
      animation-delay: ${Math.random() * 5}s;
      pointer-events: none;
      box-shadow: 0 0 6px ${isRed ? 'rgba(255,50,0,0.4)' : 'rgba(0,200,255,0.4)'};
    `;
    particlesEl.appendChild(p);
  }

  // Inject particle keyframes if not already present
  if (!document.getElementById('particleKeyframes')) {
    const style = document.createElement('style');
    style.id = 'particleKeyframes';
    style.textContent = `
      @keyframes floatParticle {
        0%, 100% { transform: translateY(0) translateX(0); opacity: 0.6; }
        25%       { transform: translateY(-30px) translateX(15px); opacity: 1; }
        50%       { transform: translateY(-15px) translateX(-10px); opacity: 0.4; }
        75%       { transform: translateY(-40px) translateX(5px); opacity: 0.8; }
      }
    `;
    document.head.appendChild(style);
  }
}

// ─── ORBIT 3D MOUSE PARALLAX ─────────────────────────────────
const orbitEl = document.getElementById('orbitBlue') || document.getElementById('orbitRed');
if (orbitEl) {
  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx * 8;
    const dy = (e.clientY - cy) / cy * 8;
    orbitEl.style.transform = `rotate(${orbitEl._angle || 0}deg) perspective(800px) rotateX(${-dy}deg) rotateY(${dx}deg)`;
  });
}

// ─── GLITCH TEXT EFFECT on NAV LOGO ─────────────────────────
const logo = document.querySelector('.pnav__logo');
if (logo) {
  let glitchInterval;
  logo.addEventListener('mouseenter', () => {
    let count = 0;
    const original = logo.textContent;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*01';
    glitchInterval = setInterval(() => {
      logo.textContent = original.split('').map((c, i) => {
        if (c === ' ' || c === '\n') return c;
        return Math.random() < 0.3 ? chars[Math.floor(Math.random() * chars.length)] : c;
      }).join('');
      count++;
      if (count > 10) {
        clearInterval(glitchInterval);
        logo.textContent = original;
      }
    }, 50);
  });
  logo.addEventListener('mouseleave', () => {
    clearInterval(glitchInterval);
  });
}

// ─── SMOOTH SECTION NUMBER COUNTER ───────────────────────────
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1500;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, 16);
}

const statNums = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const val = el.textContent.trim();
      const num = parseInt(val);
      if (!isNaN(num)) {
        const suffix = val.replace(String(num), '');
        animateCounter(el, num, suffix);
      }
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => statObserver.observe(el));

// ─── PAGE ENTER ANIMATION ─────────────────────────────────────
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  setTimeout(() => { document.body.style.opacity = '1'; }, 50);

  // Auto-trigger first visible reveals
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        setTimeout(() => el.classList.add('visible'), i * 60);
      }
    });
  }, 200);
});

// ─── NAVIGATION SMOOTH SCROLL ─────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
