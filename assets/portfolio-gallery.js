(() => {
  'use strict';

  const menu = document.querySelector('.mobile-menu');
  menu.querySelector('nav').addEventListener('click', event => {
    if (event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('pointerdown', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });

  function syncLanguageLinks() {
    document.querySelectorAll('.language-switch a').forEach(link => {
      link.hash = location.hash;
    });
  }
  syncLanguageLinks();
  window.addEventListener('hashchange', syncLanguageLinks);
  document.querySelector('.language-switch').addEventListener('click', syncLanguageLinks);

  function revealSection() {
    const section = document.getElementById(location.hash.slice(1));
    if (!section) return;
    let opened = false;
    for (let parent = section.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === 'DETAILS' && !parent.open) {
        parent.open = true;
        opened = true;
      }
    }
    if (section.id === 'provisioning') section.querySelector('[data-scene-select="2"]').click();
    if (opened || section.id === 'provisioning') section.scrollIntoView({ block: 'center' });
  }
  window.addEventListener('hashchange', revealSection);
  window.addEventListener('DOMContentLoaded', revealSection);
  document.querySelector('.flow-link').addEventListener('click', event => {
    if (location.hash === event.currentTarget.hash) revealSection();
  });

  const dialog = document.querySelector('.media-dialog');
  if (typeof dialog.showModal !== 'function') return;
  const viewport = dialog.querySelector('.viewer-content');
  const title = dialog.querySelector('#media-title');
  const caption = dialog.querySelector('#media-caption');
  const close = dialog.querySelector('.viewer-close');
  let opener;

  document.querySelectorAll('[data-view-media]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      const media = document.createElement('img');
      title.textContent = link.dataset.title;
      caption.textContent = link.dataset.description;
      media.alt = link.dataset.description;
      media.src = link.href;
      viewport.replaceChildren(media);
      dialog.showModal();
      close.focus();
    });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    viewport.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
})();
