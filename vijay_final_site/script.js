document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });

    document.querySelectorAll('.nav a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        document.querySelectorAll('.nav a').forEach(item => item.classList.remove('active'));
        link.classList.add('active');
      });
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  function setupVideoModal(triggerId, modalId, closeSelector, frameSelector, makeUrl) {
    const trigger = document.getElementById(triggerId);
    const modal = document.getElementById(modalId);
    if (!trigger || !modal) return;

    const frames = modal.querySelectorAll(frameSelector);
    let previousFocus = null;

    function openModal() {
      previousFocus = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('video-modal-open');

      frames.forEach(frame => {
        if (!frame.getAttribute('src')) {
          frame.setAttribute('src', makeUrl(frame));
        }
      });

      const closeButton = modal.querySelector('.video-modal-close');
      if (closeButton) closeButton.focus();
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('video-modal-open');
      // Clearing the iframe source stops playback immediately.
      frames.forEach(frame => frame.removeAttribute('src'));
      if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
    }

    trigger.addEventListener('click', openModal);
    modal.querySelectorAll(closeSelector).forEach(el => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }

  setupVideoModal(
    'arvrProjectOpen',
    'arvrVideoModal',
    '[data-arvr-close]',
    'iframe[data-drive-id]',
    frame => `https://drive.google.com/file/d/${frame.dataset.driveId}/preview`
  );

  setupVideoModal(
    'tictactoeProjectOpen',
    'tictactoeVideoModal',
    '[data-tictactoe-close]',
    'iframe[data-youtube-id]',
    frame => `https://www.youtube-nocookie.com/embed/${frame.dataset.youtubeId}?autoplay=1&rel=0`
  );

  // Cursor glow only: no page-wide particles, dots, trails, or connecting lines.
  (() => {
    if (window.__vijayPortfolioCursorGlow) return;
    window.__vijayPortfolioCursorGlow = true;

    const cursor = document.createElement('div');
    cursor.id = 'portfolio-fx-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.style.cssText = [
      'position:fixed', 'left:0', 'top:0', 'width:190px', 'height:190px',
      'border-radius:50%', 'pointer-events:none', 'z-index:9998',
      'opacity:0', 'transform:translate(-50%,-50%)',
      'background:radial-gradient(circle,rgba(30,190,255,.17) 0%,rgba(49,121,255,.09) 38%,transparent 72%)',
      'mix-blend-mode:screen', 'transition:opacity .18s ease', 'will-change:left,top'
    ].join(';');
    document.body.appendChild(cursor);

    window.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.style.opacity = '1';
    }, { passive: true });

    window.addEventListener('pointerleave', () => { cursor.style.opacity = '0'; });
    window.addEventListener('blur', () => { cursor.style.opacity = '0'; });
    console.info('[Portfolio FX] Cursor glow active; ambient particles disabled.');
  })();

});
