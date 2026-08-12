document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const cards = document.querySelectorAll('.card');
  const backdrops = document.querySelectorAll('.modal-backdrop');

  const openModal = (id) => {
    const modal = document.getElementById('modal-' + id);
    if (!modal) return;
    modal.classList.add('open');
    modal.querySelector('.modal-close').focus();
  };

  const closeModal = (modal) => {
    modal.classList.remove('open');
  };

  cards.forEach(card => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    const openThisModal = () => openModal(card.dataset.modal);
    card.addEventListener('click', openThisModal);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openThisModal();
      }
    });
  });

  backdrops.forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop || e.target.hasAttribute('data-close')) {
        closeModal(backdrop);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach(closeModal);
    }
  });

  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }
});
