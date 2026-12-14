const siteNav = document.querySelector('.nav');

function markNavStuck() {
  siteNav.classList.toggle('is-stuck', window.scrollY > 0);
}

markNavStuck();
window.addEventListener('scroll', markNavStuck, { passive: true });
