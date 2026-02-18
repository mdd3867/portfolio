const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('show');
  });
}

// Ripple effect on buttons
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Touch support: show tooltip on tap for elements with data-tooltip
let touchTimer = null;
document.querySelectorAll('[data-tooltip]').forEach(el => {
  el.addEventListener('touchstart', (e) => {
    // prevent immediate click ripple duplication
    e.stopPropagation();
    // clear others
    document.querySelectorAll('.show-tooltip').forEach(s => s.classList.remove('show-tooltip'));
    el.classList.add('show-tooltip');
    if (touchTimer) clearTimeout(touchTimer);
    touchTimer = setTimeout(() => el.classList.remove('show-tooltip'), 2500);
  });
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // close mobile menu
      if (navMenu.classList.contains('show')) {
        navMenu.classList.remove('show');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });
});

// Reveal project cards on scroll
const cards = document.querySelectorAll('.project-card');
function reveal() {
  const trigger = window.innerHeight * 0.85;
  cards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < trigger) card.classList.add('show');
  });
}
window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// Contact form handling (client-side only)
const contactForm = document.getElementById('contactForm');
const resultEl = document.getElementById('formResult');
const resetBtn = document.getElementById('resetBtn');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      resultEl.textContent = 'Please complete all fields.';
      return;
    }

    // mailto fallback (opens user's email client)
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:mdd3867@gmail.com?subject=${subject}&body=${body}`;

    resultEl.textContent = 'Opening your email client…';
  });

  resetBtn.addEventListener('click', () => {
    contactForm.reset();
    resultEl.textContent = '';
  });
}