/**
 * The Unique Arts - Main Application Entrypoint
 */

import './styles/main.css';
import './styles/components.css';
import './styles/hero.css';
import './styles/catalogue.css';
import './styles/responsive.css';
import './styles/printx-theme.css';

import { SERVICES } from './data/servicesData.js';
import { PORTFOLIO_PROJECTS } from './data/catalogueData.js';
import { BUSINESS_INFO } from './data/businessInfo.js';
import { getGeneralEnquiryUrl, getServiceEnquiryUrl } from './js/whatsapp.js';

import { initNavigation } from './js/navigation.js';
import { initCatalogue, filterCatalogueToCategory } from './js/catalogue.js';
import { initQuoteModal } from './js/quoteModal.js';
import { initContactForm } from './js/contactForm.js';
import { initHeroSimulator } from './js/heroSimulator.js';
import { initRedesign } from './js/redesignInteractions.js';
import { initHeroMotionGraphics } from './js/heroMotionGraphics.js';

document.addEventListener('DOMContentLoaded', () => {
  // 0. Initialize Modern Redesign (Products, Cart, Order Modal, Search, Newsletter)
  initRedesign();
  // 0.1 Initialize Immersive Hero Motion Graphics (Canvas particles, 3D tilt)
  initHeroMotionGraphics();
  // 1. Initialize Navigation & Controls
  initNavigation();

  // 2. Initialize Hero Day/Night Simulator
  initHeroSimulator();

  // 3. Render 12 Verified Services Grid
  renderServicesGrid();

  // 4. Initialize Catalogue & Filters
  initCatalogue();

  // 5. Render Our Work / Portfolio Projects
  renderPortfolioGrid();

  // 6. Initialize Quote Modal
  initQuoteModal();

  // 7. Initialize Contact Form
  initContactForm();

  // 8. Setup Floating WhatsApp & General CTAs
  setupGlobalWhatsAppLinks();

  // 9. Setup Global Image Fallbacks
  setupImageFallbacks();

  // 10. Automatic Visitor & Impression Tracking to Backend
  trackPageView();
});

/**
 * Log page impression and visit to Backend API
 */
function trackPageView() {
  try {
    let sessionId = localStorage.getItem('ua_session_id');
    if (!sessionId) {
      sessionId = 'sess_' + Math.random().toString(36).substring(2, 10);
      localStorage.setItem('ua_session_id', sessionId);
    }

    const payload = {
      page: document.title.split('|')[0].trim() || 'Unique Arts',
      path: window.location.pathname,
      sessionId,
      referrer: document.referrer || 'Direct'
    };

    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  } catch (e) {
    // Ignore error if offline
  }
}

/**
 * Render 12 Verified Services with "View Samples" & "Enquire on WhatsApp"
 */
function renderServicesGrid() {
  const container = document.getElementById('services-grid-container');
  if (!container) return;

  container.innerHTML = SERVICES.map((service) => {
    const waUrl = getServiceEnquiryUrl(service.name);

    return `
      <article class="service-card" id="service-${service.id}">
        <div class="service-card-media">
          <img 
            src="${service.image}" 
            alt="${service.name} by The Unique Arts Ranchi" 
            class="service-card-img" 
            loading="lazy"
            onerror="this.src='/images/samples/led-signboard-retail.jpg'"
          />
          <span class="service-card-tag">Fabrication</span>
        </div>
        <div class="service-card-content">
          <h3 class="service-card-title">${service.name}</h3>
          <p class="service-card-desc">${service.shortDescription}</p>
          
          <ul class="service-features-list">
            ${service.features.map(f => `
              <li class="service-feature-item">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>${f}</span>
              </li>
            `).join('')}
          </ul>

          <div class="service-card-actions">
            <button 
              type="button" 
              class="btn btn-secondary btn-sm" 
              data-filter-category="${service.categoryFilter}"
              aria-label="View samples for ${service.name}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>
              View Samples
            </button>
            <a 
              href="${waUrl}" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn btn-wa btn-sm"
              aria-label="Enquire about ${service.name} on WhatsApp"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.149.929 3.182 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.768-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.074-1.127-.065-.272-.087-.624-.22-1.077-.417-1.914-.836-3.159-2.784-3.255-2.913-.095-.128-.777-1.033-.777-1.971s.489-1.399.663-1.591c.174-.192.38-.24.507-.24.127 0 .254.002.365.007.118.005.276-.045.431.328.16.386.548 1.336.596 1.433.048.097.08.21.016.337-.064.127-.096.206-.191.317-.095.111-.2.248-.286.333-.095.095-.195.198-.084.389.111.19.493.813 1.058 1.316.727.647 1.34.848 1.531.943.19.095.302.079.413-.048.111-.127.476-.556.603-.746.127-.19.254-.159.429-.095.174.064 1.111.524 1.302.619.19.095.317.143.365.222.048.079.048.46-.096.865z"/>
              </svg>
              Enquire
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  // Attach event listener to "View Samples" buttons to navigate to catalogue and set filter
  container.querySelectorAll('[data-filter-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter-category');
      if (cat) filterCatalogueToCategory(cat);
    });
  });
}

/**
 * Render Portfolio Gallery (Our Work Section)
 */
function renderPortfolioGrid() {
  const container = document.getElementById('portfolio-grid-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_PROJECTS.map((item) => `
    <article class="service-card">
      <div class="service-card-media" style="aspect-ratio: 16/10;">
        <img 
          src="${item.image}" 
          alt="${item.title} - ${item.location}" 
          class="service-card-img" 
          loading="lazy"
          onerror="this.src='/images/samples/acp-cladding-facade.jpg'"
        />
        <span class="service-card-tag" style="background: rgba(16, 185, 129, 0.85); color: #ffffff; border-color: rgba(16, 185, 129, 0.5);">
          ${item.category}
        </span>
      </div>
      <div class="service-card-content">
        <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.35rem;">
          <h3 class="service-card-title" style="font-size: 1.15rem; margin-bottom: 0;">${item.title}</h3>
          <span style="font-size: 0.775rem; color: var(--accent-orange-light); font-weight: 600;">${item.location}</span>
        </div>
        <p class="service-card-desc" style="font-size: 0.875rem; margin-bottom: 1rem;">${item.description}</p>
        <div style="background: var(--bg-secondary); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 0.65rem 0.85rem; font-size: 0.775rem; color: var(--text-muted); margin-top: auto;">
          <strong style="color: var(--text-secondary);">Materials:</strong> ${item.materials}
        </div>
      </div>
    </article>
  `).join('');
}

/**
 * Global WhatsApp links setup
 */
function setupGlobalWhatsAppLinks() {
  const generalUrl = getGeneralEnquiryUrl();

  document.querySelectorAll('[data-wa-general]').forEach((el) => {
    el.setAttribute('href', generalUrl);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  const floatWa = document.getElementById('floating-wa-btn');
  if (floatWa) {
    floatWa.setAttribute('href', generalUrl);
  }
}

/**
 * Image Fallback Handler to prevent broken icons
 */
function setupImageFallbacks() {
  window.addEventListener('error', (e) => {
    if (e.target && e.target.tagName === 'IMG') {
      const fallbackUrl = '/images/samples/led-signboard-retail.jpg';
      if (e.target.src !== fallbackUrl) {
        e.target.src = fallbackUrl;
      }
    }
  }, true);
}
