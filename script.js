// Smooth Scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = this.getAttribute('href');
    if (target.length > 1) {
      e.preventDefault();
      document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Sticky header
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile nav toggle
const navToggle = document.createElement('button');
navToggle.classList.add('nav-toggle');

document.querySelector('header').appendChild(navToggle);

navToggle.addEventListener('click', () => {
  document.querySelector('nav ul').classList.toggle('open');
});