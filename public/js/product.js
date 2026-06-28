document.addEventListener('DOMContentLoaded', () => {
  // Gallery
  const mainImg = document.getElementById('galleryMain');
  document.querySelectorAll('.gallery-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => {
      if (mainImg) mainImg.src = thumb.dataset.src;
      document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  // Size selector
  let selectedSize = null;
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.dataset.size;
      const label = document.getElementById('selectedSize');
      if (label) label.textContent = selectedSize;
    });
  });

  // Color picker
  let selectedColor = document.querySelector('.color-pick.active')?.dataset.color || '';
  document.querySelectorAll('.color-pick').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.color-pick').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedColor = btn.dataset.color;
      const label = document.getElementById('selectedColor');
      if (label) label.textContent = selectedColor;
    });
  });

  // Add to cart
  document.getElementById('addToCartBtn')?.addEventListener('click', function () {
    if (!selectedSize) {
      // Highlight size buttons
      document.querySelector('.size-buttons')?.classList.add('shake');
      setTimeout(() => document.querySelector('.size-buttons')?.classList.remove('shake'), 500);
      return;
    }
    const { id, name, price, image } = this.dataset;
    Cart.addItem({
      id: parseInt(id),
      name,
      price: parseFloat(price),
      image,
      size: selectedSize,
      color: selectedColor
    });
    const orig = this.textContent;
    this.textContent = 'Added to Bag ✓';
    this.disabled = true;
    setTimeout(() => { this.textContent = orig; this.disabled = false; }, 2000);
  });

  // Wishlist
  document.getElementById('wishlistBtn')?.addEventListener('click', function () {
    this.classList.toggle('active');
    const svg = this.querySelector('svg');
    if (this.classList.contains('active')) {
      svg?.setAttribute('fill', 'currentColor');
      this.querySelector('span')
        ? (this.lastChild.textContent = ' Saved')
        : null;
    } else {
      svg?.setAttribute('fill', 'none');
    }
  });

  // Accordion
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const isOpen = target.classList.contains('open');
      // Close all
      document.querySelectorAll('.accordion-body').forEach(b => b.classList.remove('open'));
      document.querySelectorAll('.accordion-btn').forEach(b => b.classList.remove('active'));
      if (!isOpen) {
        target.classList.add('open');
        btn.classList.add('active');
      }
    });
  });

  // Size guide modal
  const overlay = document.getElementById('sizeModalOverlay');
  const modal = document.getElementById('sizeModal');
  document.getElementById('sizeGuideBtn')?.addEventListener('click', () => {
    overlay?.classList.add('open');
    modal?.classList.add('open');
  });
  const closeModal = () => {
    overlay?.classList.remove('open');
    modal?.classList.remove('open');
  };
  document.getElementById('sizeModalClose')?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
});

// Shake animation for size prompt
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake { 0%,100%{transform:translateX(0)} 25%{transform:translateX(-6px)} 75%{transform:translateX(6px)} }
  .shake { animation: shake 0.4s ease; }
`;
document.head.appendChild(shakeStyle);
