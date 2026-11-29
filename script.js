const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');
burger.addEventListener('click', () => menu.classList.toggle('open'));
document.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', function(e) {
  const href = this.getAttribute('href');
  if (href.length < 2) return;
  e.preventDefault();
  const target = document.querySelector(href);
  if (target) target.scrollIntoView({ behavior: 'smooth' });
}));
