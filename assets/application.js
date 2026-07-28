/**
 * STRATOS DESIGN SYSTEM — THE PERFUME SHOP (OUT ROYALE)
 * High-performance Vanilla JavaScript (Build-free, 60fps performance)
 */

let cartItems = [
  { id: 1, title: 'Nuit Littoral Extrait', price: 14500, qty: 1, image: 'assets/perfume_hero.png' }
];

document.addEventListener('DOMContentLoaded', () => {
  initCartDrawer();
  initQuantityControls();
  initAddToCartHandlers();
  initBackToTop();
  updateCartUI();
});

/**
 * Back to Top Smooth Scroll
 */
function initBackToTop() {
  const btn = document.querySelector('.js-back-to-top');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/**
 * 1. Cart Drawer Slide-out Toggle
 */
function initCartDrawer() {
  const overlay = document.getElementById('cart-drawer-overlay');
  const openBtns = document.querySelectorAll('.js-open-cart');
  const closeBtn = document.getElementById('cart-drawer-close');

  if (!overlay) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      overlay.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      overlay.classList.remove('active');
    });
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
    }
  });
}

/**
 * 2. Quantity Counter Controls on Cards
 */
function initQuantityControls() {
  document.querySelectorAll('.qty-control').forEach(ctrl => {
    const minusBtn = ctrl.querySelector('.qty-minus');
    const plusBtn = ctrl.querySelector('.qty-plus');
    const input = ctrl.querySelector('.qty-input');

    if (!input) return;

    minusBtn?.addEventListener('click', () => {
      let val = parseInt(input.value) || 1;
      if (val > 1) {
        input.value = val - 1;
      }
    });

    plusBtn?.addEventListener('click', () => {
      let val = parseInt(input.value) || 1;
      input.value = val + 1;
    });
  });
}

/**
 * 3. Add to Cart Event Handlers
 */
function initAddToCartHandlers() {
  document.querySelectorAll('.js-add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const title = btn.dataset.title || 'Haute Parfumerie';
      const price = parseInt(btn.dataset.price) || 1299;
      const image = btn.dataset.image || 'assets/perfume_hero.png';
      
      const card = btn.closest('.p-card');
      const qtyInput = card ? card.querySelector('.qty-input') : null;
      const qty = qtyInput ? (parseInt(qtyInput.value) || 1) : 1;

      // Check if item exists in cart
      const existing = cartItems.find(item => item.title === title);
      if (existing) {
        existing.qty += qty;
      } else {
        cartItems.push({ id: Date.now(), title, price, qty, image });
      }

      updateCartUI();

      // Open Cart Drawer automatically
      const overlay = document.getElementById('cart-drawer-overlay');
      if (overlay) overlay.classList.add('active');
    });
  });
}

/**
 * 4. Update Cart Counter & Drawer UI
 */
function updateCartUI() {
  const totalCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);

  // Update header badges
  document.querySelectorAll('.js-cart-count').forEach(badge => {
    badge.textContent = totalCount;
  });

  const cartHeaderTitle = document.getElementById('cart-drawer-count-title');
  if (cartHeaderTitle) {
    cartHeaderTitle.textContent = `Shopping Cart (${totalCount})`;
  }

  const subtotalEl = document.getElementById('cart-subtotal-val');
  if (subtotalEl) {
    subtotalEl.textContent = `Rs. ${totalPrice.toLocaleString('en-IN')}.00`;
  }

  // Render items list inside drawer
  const container = document.getElementById('cart-drawer-items');
  if (!container) return;

  if (cartItems.length === 0) {
    container.innerHTML = `<p style="text-align: center; color: #71717a; padding: var(--spacing-xl) 0;">Your shopping cart is currently empty.</p>`;
    return;
  }

  container.innerHTML = cartItems.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}" class="cart-item__img">
      <div class="cart-item__details">
        <h4 class="cart-item__title">${item.title}</h4>
        <div class="cart-item__price">Rs. ${item.price.toLocaleString('en-IN')}.00</div>
        <div style="display: flex; align-items: center; justify-content: space-between; margin-top: var(--spacing-xs);">
          <span style="font-size: 0.8rem; color: #71717a;">Qty: ${item.qty}</span>
          <button onclick="removeCartItem(${item.id})" style="background: none; border: none; color: #ef4444; font-size: 0.75rem; cursor: pointer; text-decoration: underline;">Remove</button>
        </div>
      </div>
    </div>
  `).join('');
}

function removeCartItem(id) {
  cartItems = cartItems.filter(item => item.id !== id);
  updateCartUI();
}
