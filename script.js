// Theme persistence
(function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light') document.documentElement.setAttribute('data-theme', 'light');
})();

// DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const themeToggle = document.getElementById('theme-toggle');
  const links = navMenu.querySelectorAll('a[href^="#"]');
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav toggle
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('open');
    });
  }

  // Smooth scroll and close mobile menu
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      navMenu.classList.remove('open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Active section highlighting
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      if (!id) return;
      const navLink = navMenu.querySelector(`a[href="#${id}"]`);
      if (!navLink) return;
      if (entry.isIntersecting) {
        navMenu.querySelectorAll('a').forEach(a => a.classList.remove('active'));
        navLink.classList.add('active');
      }
    });
  }, { rootMargin: '-50% 0px -40% 0px', threshold: 0.01 });
  sections.forEach(sec => observer.observe(sec));

  // Theme toggle
  if (themeToggle) {
    const apply = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.removeItem('theme');
        themeToggle.textContent = '🌙';
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = '🌑';
      }
    };
    // set initial icon
    themeToggle.textContent = document.documentElement.getAttribute('data-theme') === 'light' ? '🌑' : '🌙';
    themeToggle.addEventListener('click', apply);
  }

  // Contact form basic validation
  const form = document.getElementById('contact-form');
  if (form) {
    const note = form.querySelector('.form-note');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const message = String(data.get('message') || '').trim();
      if (!name || !email || !message) {
        setNote(note, 'Please fill out all fields.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setNote(note, 'Please enter a valid email address.');
        return;
      }
      // Simulate send
      setNote(note, 'Sending…');
      setTimeout(() => {
        setNote(note, 'Thanks! Your message has been sent.');
        form.reset();
      }, 800);
    });
  }
});

function setNote(el, msg) {
  if (!el) return;
  el.textContent = msg;
}





