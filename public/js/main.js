document.addEventListener('DOMContentLoaded', () => {
  // Sticky header
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 60) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navMobile = document.getElementById('navMobile');
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMobile?.classList.toggle('open');
  });

  // Search
  const searchToggle = document.getElementById('searchToggle');
  const searchBar = document.getElementById('searchBar');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  searchToggle?.addEventListener('click', () => {
    searchBar?.classList.add('open');
    searchInput?.focus();
  });
  searchClose?.addEventListener('click', () => searchBar?.classList.remove('open'));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') searchBar?.classList.remove('open');
  });

  // Quick add buttons (product grid)
  document.querySelectorAll('.quick-add').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const { id, name, price, image } = btn.dataset;
      Cart.addItem({ id: parseInt(id), name, price: parseFloat(price), image, size: 'M', color: 'default' });
      btn.textContent = 'Added ✓';
      setTimeout(() => btn.textContent = 'Quick Add', 1800);
    });
  });

  // Wishlist hearts
  document.querySelectorAll('.wishlist-heart').forEach(btn => {
    btn.addEventListener('click', () => btn.classList.toggle('active'));
  });

  // Newsletter
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm?.addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('newsletterSuccess').style.display = 'block';
    newsletterForm.querySelector('input').value = '';
  });

  // Intersection Observer for fade-in
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.product-card, .category-card, .value-item, .team-card, .story-text').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Add in-view style
  const style = document.createElement('style');
  style.textContent = '.in-view { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);

  // Hero image load animation
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    if (heroImg.complete) document.querySelector('.hero')?.classList.add('loaded');
    else heroImg.addEventListener('load', () => document.querySelector('.hero')?.classList.add('loaded'));
  }
});
