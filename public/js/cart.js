// Cart state — persisted in localStorage
const Cart = (() => {
  const KEY = 'maison_cart';

  function getItems() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch { return []; }
  }

  function save(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
  }

  function addItem(item) {
    const items = getItems();
    const idx = items.findIndex(i => i.id === item.id && i.size === item.size && i.color === item.color);
    if (idx >= 0) {
      items[idx].qty += 1;
    } else {
      items.push({ ...item, qty: 1 });
    }
    save(items);
    renderCart();
    openDrawer();
  }

  function removeItem(id, size, color) {
    let items = getItems().filter(i => !(i.id === id && i.size === size && i.color === color));
    save(items);
    renderCart();
  }

  function updateQty(id, size, color, delta) {
    const items = getItems();
    const idx = items.findIndex(i => i.id === id && i.size === size && i.color === color);
    if (idx >= 0) {
      items[idx].qty = Math.max(1, items[idx].qty + delta);
      if (items[idx].qty === 0) items.splice(idx, 1);
    }
    save(items);
    renderCart();
  }

  function getTotal() {
    return getItems().reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  function getCount() {
    return getItems().reduce((sum, i) => sum + i.qty, 0);
  }

  function renderCart() {
    const items = getItems();
    const count = getCount();
    const total = getTotal();

    // Update count badge
    const badge = document.getElementById('cartCount');
    const drawerCount = document.getElementById('drawerCount');
    if (badge) {
      badge.textContent = count;
      badge.classList.toggle('visible', count > 0);
    }
    if (drawerCount) drawerCount.textContent = count;

    // Cart body
    const emptyEl = document.getElementById('cartEmpty');
    const listEl = document.getElementById('cartItems');
    const footerEl = document.getElementById('cartFooter');
    const subtotalEl = document.getElementById('cartSubtotal');

    if (!listEl) return;

    if (items.length === 0) {
      if (emptyEl) emptyEl.style.display = '';
      listEl.innerHTML = '';
      if (footerEl) footerEl.style.display = 'none';
    } else {
      if (emptyEl) emptyEl.style.display = 'none';
      if (footerEl) footerEl.style.display = '';
      if (subtotalEl) subtotalEl.textContent = `$${total.toFixed(2)}`;

      listEl.innerHTML = items.map(item => `
        <li class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
          <div class="cart-item-details">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-meta">${item.color ? item.color + ' · ' : ''}${item.size || ''}</div>
            <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
            <div class="cart-qty-controls">
              <button class="qty-btn" onclick="Cart.updateQty(${item.id},'${item.size}','${item.color}',-1)">−</button>
              <span class="qty-val">${item.qty}</span>
              <button class="qty-btn" onclick="Cart.updateQty(${item.id},'${item.size}','${item.color}',1)">+</button>
              <button class="cart-item-remove" onclick="Cart.removeItem(${item.id},'${item.size}','${item.color}')">Remove</button>
            </div>
          </div>
        </li>
      `).join('');
    }
  }

  function openDrawer() {
    document.getElementById('cartDrawer')?.classList.add('open');
    document.getElementById('cartOverlay')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    document.getElementById('cartDrawer')?.classList.remove('open');
    document.getElementById('cartOverlay')?.classList.remove('open');
    document.body.style.overflow = '';
  }

  return { addItem, removeItem, updateQty, getItems, getTotal, getCount, renderCart, openDrawer, closeDrawer };
})();

// Expose globally for inline handlers
window.Cart = Cart;

document.addEventListener('DOMContentLoaded', () => {
  Cart.renderCart();

  document.getElementById('cartToggle')?.addEventListener('click', Cart.openDrawer);
  document.getElementById('cartClose')?.addEventListener('click', Cart.closeDrawer);
  document.getElementById('cartOverlay')?.addEventListener('click', Cart.closeDrawer);
});
