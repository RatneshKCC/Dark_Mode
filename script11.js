

const html        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const toggleLabel = document.getElementById('toggleLabel');

// Restore saved preference (default: dark)
const savedTheme = localStorage.getItem('novaTheme') || 'dark';
applyTheme(savedTheme);

// Button click
themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('novaTheme', next);
});

function applyTheme(theme) {
  html.setAttribute('data-theme', theme);
  toggleLabel.textContent = theme === 'dark' ? 'Dark' : 'Light';
}



const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();

 
  const btn = form.querySelector('.btn-primary');
  btn.textContent = 'Sending…';
  btn.style.opacity = '0.7';
  btn.disabled = true;

  setTimeout(() => {
    form.reset();
    form.classList.add('hidden');
    formSuccess.classList.remove('hidden');
  }, 1200);
});



const revealTargets = document.querySelectorAll(
  '.card, .stat, .work-card, .contact-inner'
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((el) => {

  el.style.opacity   = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});



const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.18)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});



const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 100) {
      current = sec.getAttribute('id');
    }
  });
  navAnchors.forEach((a) => {
    a.style.color = a.getAttribute('href') === `#${current}`
      ? 'var(--text)'
      : '';
  });
});
