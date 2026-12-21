// Keep navigation in sync with the section currently in view.
const navigationLinks = [...document.querySelectorAll('nav a[href^="#"]')];
const sections = navigationLinks
  .map(link => document.getElementById(link.hash.slice(1)))
  .filter(Boolean);

function updateNavigation() {
  const marker = window.scrollY + Math.min(window.innerHeight * 0.3, 180);
  let current = sections[0];
  for (const section of sections) {
    if (section.offsetTop <= marker) current = section;
  }
  for (const link of navigationLinks) {
    if (current && link.hash === '#' + current.id) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

let pendingFrame = false;
window.addEventListener('scroll', () => {
  if (pendingFrame) return;
  pendingFrame = true;
  window.requestAnimationFrame(() => {
    updateNavigation();
    pendingFrame = false;
  });
}, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();
