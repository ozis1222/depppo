document.addEventListener('DOMContentLoaded', () => {
  // Filter toggles
  document.querySelectorAll('.filter-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const isOpen = target.classList.contains('open');
      target.classList.toggle('open', !isOpen);
      btn.classList.toggle('open-toggle', !isOpen);
    });
    // Init state
    const target = document.getElementById(btn.dataset.target);
    if (target?.classList.contains('open')) btn.classList.add('open-toggle');
  });

  // Price slider label
  const slider = document.getElementById('priceSlider');
  const priceMax = document.getElementById('priceMax');
  if (slider && priceMax) {
    const update = () => { priceMax.textContent = `$${slider.value}`; };
    slider.addEventListener('input', update);
    update();
  }

  // Sort — auto-submit on change
  document.getElementById('sortSelect')?.addEventListener('change', function () {
    const form = document.getElementById('filterForm');
    if (!form) return;
    const hidden = document.createElement('input');
    hidden.type = 'hidden';
    hidden.name = 'sort';
    hidden.value = this.value;
    form.appendChild(hidden);
    form.submit();
  });

  // Filter form — build URL and navigate
  document.getElementById('filterForm')?.addEventListener('submit', function (e) {
    e.preventDefault();
    const data = new FormData(this);
    const params = new URLSearchParams();
    for (const [k, v] of data.entries()) {
      if (v) params.set(k, v);
    }
    // Preserve sort from dropdown
    const sort = document.getElementById('sortSelect')?.value;
    if (sort) params.set('sort', sort);
    window.location.href = '/shop?' + params.toString();
  });

  // Mobile sidebar toggle
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebar = document.querySelector('.shop-sidebar');
  sidebarToggle?.addEventListener('click', () => {
    sidebar?.classList.toggle('mobile-open');
  });
});
