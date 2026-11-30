function openPost(hash) {
  const summary = document.getElementById(hash.slice(1));
  if (summary?.parentElement instanceof HTMLDetailsElement) {
    summary.parentElement.open = true;
  }
}

for (const link of document.querySelectorAll('main a[href*="#"]')) {
  if (link.origin === window.location.origin && link.pathname === window.location.pathname) {
    link.addEventListener('click', () => openPost(link.hash));
  }
}

window.addEventListener('hashchange', () => openPost(window.location.hash));
openPost(window.location.hash);
