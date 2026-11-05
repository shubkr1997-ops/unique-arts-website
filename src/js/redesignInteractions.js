/**
 * Unique Arts - Redesign UI Interactions (Cart, Order Modal, Search, Newsletter)
 */

import { POPULAR_PRODUCTS } from '../data/productsData.js';
import { getGeneralEnquiryUrl } from './whatsapp.js';

let cart = [];

export function initRedesign() {
  renderPopularProducts();
  setupCartSystem();
  setupOrderModal();
  setupSearchSystem();
  setupNewsletter();
  setupFaqAccordion();
}

/**
 * Render Popular Products
 */
function renderPopularProducts() {
  const container = document.getElementById('popular-products-grid');
  if (!container) return;

  container.innerHTML = POPULAR_PRODUCTS.map((prod) => `
    <article class="px-product-card" id="prod-${prod.id}">
      <span class="px-product-badge">${prod.popularBadge}</span>
      <div class="px-product-img-wrap">
        <img 
          src="${prod.image}" 
          alt="${prod.name} Printing - The Unique Arts Ranchi" 
          class="px-product-img"
          loading="lazy"
          onerror="this.src='/images/samples/led-signboard-retail.jpg'"
        />
      </div>
      <div class="px-product-info">
        <h3 class="px-product-name">${prod.name}</h3>
        <p class="px-product-subtitle">${prod.subtitle}</p>
        
        <div class="px-product-price-row">
          <span class="px-price-current">₹${prod.price.toLocaleString('en-IN')}</span>
          <span class="px-price-original">₹${prod.originalPrice.toLocaleString('en-IN')}</span>
          <span class="px-discount-badge">${prod.discount}</span>
        </div>

        <div class="px-product-actions">
          <button 
            type="button" 
            class="px-btn-order" 
            data-product-id="${prod.id}"
            aria-label="Order ${prod.name} Now"
          >
            ORDER NOW
          </button>
          <button 
            type="button" 
            class="px-btn-cart" 
            data-cart-add="${prod.id}"
            title="Add to Cart"
            aria-label="Add ${prod.name} to Cart"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
          </button>
        </div>
      </div>
    </article>
  `).join('');

  // Event Listeners for Order Now & Add to Cart
  container.querySelectorAll('[data-product-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const prodId = e.currentTarget.getAttribute('data-product-id');
      const product = POPULAR_PRODUCTS.find(p => p.id === prodId);
      if (product) openOrderModal(product);
    });
  });

  container.querySelectorAll('[data-cart-add]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const prodId = e.currentTarget.getAttribute('data-cart-add');
      const product = POPULAR_PRODUCTS.find(p => p.id === prodId);
      if (product) addToCart(product);
    });
  });
}

/**
 * Add Product to Cart
 */
function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  updateCartUI();
  showToast(`Added "${product.name}" to your cart!`);
}

function updateCartUI() {
  const badge = document.getElementById('cart-badge');
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  if (badge) badge.textContent = count;

  const list = document.getElementById('cart-items-list');
  const subtotalElem = document.getElementById('cart-subtotal');
  
  if (list) {
    if (cart.length === 0) {
      list.innerHTML = `
        <div style="text-align: center; padding: 40px 10px; color: #64748b;">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.5" style="margin: 0 auto 10px; display: block;"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
          <p style="margin: 0; font-weight: 700; color: #0f172a;">Your cart is empty</p>
          <p style="margin: 5px 0 0; font-size: 0.8rem;">Browse popular products and add them to cart!</p>
        </div>
      `;
    } else {
      list.innerHTML = cart.map(item => `
        <div style="display: flex; gap: 12px; align-items: center; padding: 12px 0; border-bottom: 1px solid #e2e8f0;">
          <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 6px; border: 1px solid #cbd5e1;" />
          <div style="flex-grow: 1;">
            <div style="font-weight: 700; font-size: 0.85rem; color: #0f172a;">${item.name}</div>
            <div style="font-size: 0.75rem; color: #64748b;">Qty: ${item.quantity} × ₹${item.price}</div>
          </div>
          <button style="background: none; border: none; color: #ef4444; cursor: pointer; padding: 4px;" data-remove-item="${item.id}" title="Remove item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
      `).join('');

      list.querySelectorAll('[data-remove-item]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const id = e.currentTarget.getAttribute('data-remove-item');
          cart = cart.filter(i => i.id !== id);
          updateCartUI();
        });
      });
    }
  }

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  if (subtotalElem) {
    subtotalElem.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  }
}

/**
 * Setup Cart Drawer
 */
function setupCartSystem() {
  const cartBtn = document.getElementById('cart-toggle-btn');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartClose = document.getElementById('cart-close-btn');
  const checkoutBtn = document.getElementById('cart-checkout-btn');

  if (cartBtn && cartDrawer) {
    cartBtn.addEventListener('click', () => {
      cartDrawer.classList.add('open');
    });
  }

  if (cartClose && cartDrawer) {
    cartClose.addEventListener('click', () => {
      cartDrawer.classList.remove('open');
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', async () => {
      if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
      }
      const itemsList = cart.map(i => `• ${i.name} (Qty: ${i.quantity}) - ₹${i.price * i.quantity}`).join('%0A');
      const total = cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
      
      // Save order to backend
      try {
        await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customerName: 'Website Customer',
            phone: 'Pending verification',
            items: cart.map(i => ({ name: i.name, quantity: i.quantity, price: i.price })),
            total: total,
            notes: 'Cart checkout order'
          })
        });
      } catch (err) {
        console.warn('Backend order sync:', err);
      }

      const text = `Hello The Unique Arts, I would like to order the following from your website:%0A%0A${itemsList}%0A%0A*Total: ₹${total}*%0A%0APlease let me know how to proceed.`;
      window.open(`https://wa.me/919304164701?text=${text}`, '_blank');
    });
  }
}

/**
 * Setup Order Modal
 */
function setupOrderModal() {
  const modalOverlay = document.getElementById('order-modal-overlay');
  const modalClose = document.getElementById('order-modal-close');
  if (modalClose && modalOverlay) {
    modalClose.addEventListener('click', () => modalOverlay.classList.remove('active'));
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) modalOverlay.classList.remove('active');
    });
  }

  const orderForm = document.getElementById('quick-order-form');
  if (orderForm) {
    orderForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('order-cust-name').value;
      const phone = document.getElementById('order-cust-phone').value;
      const prodName = document.getElementById('order-product-name').textContent;
      const qty = parseInt(document.getElementById('order-qty').value, 10) || 1;
      const priceText = document.getElementById('order-product-price').textContent.replace(/[^0-9]/g, '');
      const unitPrice = parseInt(priceText, 10) || 500;
      const notes = document.getElementById('order-notes').value;

      // Save order to backend
      try {
        await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customerName: name,
            phone: phone,
            items: [{ name: prodName, quantity: qty, price: unitPrice }],
            total: unitPrice * qty,
            notes: notes || 'Quick modal order'
          })
        });
      } catch (err) {
        console.warn('Backend order sync:', err);
      }

      const text = `Hello The Unique Arts, I want to order:%0A*Product:* ${prodName}%0A*Quantity:* ${qty}%0A*Customer Name:* ${name}%0A*Phone:* ${phone}%0A*Notes:* ${notes || 'Standard specifications'}`;
      window.open(`https://wa.me/919304164701?text=${text}`, '_blank');
      modalOverlay.classList.remove('active');
      showToast('Order recorded & sent to WhatsApp!');
    });
  }
}

function openOrderModal(product) {
  const modalOverlay = document.getElementById('order-modal-overlay');
  if (!modalOverlay) return;

  document.getElementById('order-product-name').textContent = product.name;
  document.getElementById('order-product-specs').textContent = product.specs;
  document.getElementById('order-product-price').textContent = `₹${product.price}`;
  document.getElementById('order-product-img').src = product.image;

  modalOverlay.classList.add('active');
}

/**
 * Setup Search System
 */
function setupSearchSystem() {
  const searchBtn = document.getElementById('search-toggle-btn');
  const searchOverlay = document.getElementById('search-modal-overlay');
  const searchClose = document.getElementById('search-modal-close');
  const searchInput = document.getElementById('global-search-input');
  const searchResults = document.getElementById('search-results-list');

  if (searchBtn && searchOverlay) {
    searchBtn.addEventListener('click', () => {
      searchOverlay.classList.add('active');
      if (searchInput) searchInput.focus();
    });
  }

  if (searchClose && searchOverlay) {
    searchClose.addEventListener('click', () => searchOverlay.classList.remove('active'));
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) searchOverlay.classList.remove('active');
    });
  }

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        searchResults.innerHTML = '<p style="color: #64748b; font-size: 0.85rem;">Type something to search products, signage & printing services...</p>';
        return;
      }

      const matchedProducts = POPULAR_PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );

      if (matchedProducts.length === 0) {
        searchResults.innerHTML = '<p style="color: #64748b; font-size: 0.85rem;">No exact products found. Contact us on WhatsApp for custom jobs!</p>';
      } else {
        searchResults.innerHTML = matchedProducts.map(p => `
          <div style="display: flex; gap: 12px; align-items: center; padding: 10px; border-bottom: 1px solid #e2e8f0; cursor: pointer;" onclick="document.getElementById('search-modal-overlay').classList.remove('active'); document.getElementById('prod-${p.id}')?.scrollIntoView({ behavior: 'smooth' });">
            <img src="${p.image}" alt="${p.name}" style="width: 44px; height: 44px; object-fit: cover; border-radius: 4px;" />
            <div>
              <div style="font-weight: 700; font-size: 0.9rem; color: #0f172a;">${p.name}</div>
              <div style="font-size: 0.75rem; color: #64748b;">${p.subtitle} • ₹${p.price}</div>
            </div>
          </div>
        `).join('');
      }
    });
  }
}

/**
 * Setup Newsletter
 */
function setupNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletter-email');
      if (input && input.value) {
        showToast('Thank you for subscribing! We will send you exclusive offers.');
        input.value = '';
      }
    });
  }
}

/**
 * Setup FAQ Accordion Toggle
 */
function setupFaqAccordion() {
  const faqItems = document.querySelectorAll('.px-faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.px-faq-question');
    const answer = item.querySelector('.px-faq-answer');
    if (btn && answer) {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        // Close siblings if desired or toggle current
        faqItems.forEach(i => {
          if (i !== item) {
            i.classList.remove('active');
            const ans = i.querySelector('.px-faq-answer');
            const q = i.querySelector('.px-faq-question');
            if (ans) ans.style.display = 'none';
            if (q) q.setAttribute('aria-expanded', 'false');
          }
        });

        if (isOpen) {
          item.classList.remove('active');
          answer.style.display = 'none';
          btn.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('active');
          answer.style.display = 'block';
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });
}

/**
 * Show Toast Notification
 */
export function showToast(message) {
  let toast = document.getElementById('px-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'px-toast';
    toast.className = 'px-toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f5b301" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
    <span>${message}</span>
  `;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}
