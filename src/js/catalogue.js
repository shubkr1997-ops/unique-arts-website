/**
 * The Unique Arts - Catalogue Controller & Lightbox
 * Powers the interactive visual product catalogue, filtering, search, and dynamic WhatsApp inquiries.
 */

import { CATALOGUE_ITEMS, CATALOGUE_CATEGORIES } from '../data/catalogueData.js';
import { getSampleEnquiryUrl } from './whatsapp.js';

let state = {
  category: "All Categories",
  classification: "all", // "all", "actual_work", "design_inspiration"
  search: "",
  activeItem: null
};

export function initCatalogue() {
  const container = document.getElementById('catalogue-grid-container');
  const tabsContainer = document.getElementById('category-tabs-container');
  const searchInput = document.getElementById('catalogue-search-input');
  const countDisplay = document.getElementById('catalogue-count-display');
  const classificationChips = document.querySelectorAll('[data-classification-filter]');
  const lightbox = document.getElementById('catalogue-lightbox');

  if (!container) return;

  // Render category pill tabs with counts
  renderCategoryTabs();

  // Initial catalogue render
  renderCatalogueGrid();

  // Search input handler
  searchInput?.addEventListener('input', (e) => {
    state.search = e.target.value.trim().toLowerCase();
    renderCatalogueGrid();
  });

  // Source classification filter (All / Actual Work / Design Inspiration)
  classificationChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      classificationChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.classification = chip.getAttribute('data-classification-filter');
      renderCatalogueGrid();
    });
  });

  // Render Category Tabs with live counts
  function renderCategoryTabs() {
    if (!tabsContainer) return;
    tabsContainer.innerHTML = '';

    CATALOGUE_CATEGORIES.forEach((cat) => {
      const count = cat === "All Categories"
        ? CATALOGUE_ITEMS.length
        : CATALOGUE_ITEMS.filter(item => item.category === cat).length;

      // Only show categories that have items or are 'All Categories'
      if (count > 0 || cat === "All Categories") {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `category-tab ${state.category === cat ? 'active' : ''}`;
        btn.setAttribute('data-category', cat);
        btn.innerHTML = `
          <span>${cat}</span>
          <span class="category-tab-count">${count}</span>
        `;

        btn.addEventListener('click', () => {
          state.category = cat;
          document.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
          btn.classList.add('active');
          renderCatalogueGrid();
        });

        tabsContainer.appendChild(btn);
      }
    });
  }

  // Filter items based on active state
  function getFilteredItems() {
    return CATALOGUE_ITEMS.filter((item) => {
      // Category match
      const matchesCategory = state.category === "All Categories" || item.category === state.category;

      // Classification match
      const matchesClassification = state.classification === "all" || item.classification === state.classification;

      // Search match
      const query = state.search;
      const matchesSearch = !query || (
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.materials && item.materials.toLowerCase().includes(query)) ||
        item.id.toLowerCase().includes(query)
      );

      return matchesCategory && matchesClassification && matchesSearch;
    });
  }

  // Render catalogue cards
  function renderCatalogueGrid() {
    const items = getFilteredItems();

    if (countDisplay) {
      countDisplay.innerHTML = `Showing <strong>${items.length}</strong> of ${CATALOGUE_ITEMS.length} design samples`;
    }

    if (items.length === 0) {
      container.innerHTML = `
        <div class="catalogue-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin: 0 auto 1rem; color: var(--text-muted);">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <h3>No matching design samples found</h3>
          <p>Try clearing your search or switching to "All Categories" to view available samples.</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-catalogue-filters">
            Reset Filters
          </button>
        </div>
      `;

      document.getElementById('reset-catalogue-filters')?.addEventListener('click', () => {
        state.category = "All Categories";
        state.classification = "all";
        state.search = "";
        if (searchInput) searchInput.value = "";
        classificationChips.forEach(c => c.classList.toggle('active', c.getAttribute('data-classification-filter') === 'all'));
        renderCategoryTabs();
        renderCatalogueGrid();
      });
      return;
    }

    container.innerHTML = items.map((item) => {
      const isActual = item.classification === "actual_work";
      const classificationBadge = isActual
        ? `<span class="badge-classification actual-work">Verified Installation</span>`
        : `<span class="badge-classification design-inspiration">Design Inspiration</span>`;

      const whatsappUrl = getSampleEnquiryUrl(item.name, item.category);

      return `
        <article class="catalogue-card" data-item-id="${item.id}">
          <div class="catalogue-card-media" role="button" tabindex="0" aria-label="View details for ${item.name}" data-action="open-lightbox">
            <img 
              src="${item.image}" 
              alt="${item.name} - ${item.category} by The Unique Arts" 
              class="catalogue-card-img" 
              loading="lazy"
              onerror="this.src='/images/samples/led-signboard-retail.jpg'"
            />
            <div class="catalogue-badges-top">
              <span class="catalogue-category-tag">${item.category}</span>
              ${classificationBadge}
            </div>
            <div class="catalogue-card-overlay">
              <span class="catalogue-preview-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"></path><path d="M10 14L21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>
                View Details
              </span>
            </div>
          </div>
          <div class="catalogue-card-content">
            <div class="catalogue-card-header">
              <h3 class="catalogue-card-title">${item.name}</h3>
              <span class="catalogue-card-id">${item.id}</span>
            </div>
            <p class="catalogue-card-desc">${item.description}</p>
            
            ${item.materials ? `
              <div class="catalogue-specs-summary">
                <div class="catalogue-spec-row">
                  <span class="catalogue-spec-label">Materials:</span>
                  <span class="catalogue-spec-val" title="${item.materials}">${item.materials}</span>
                </div>
                ${item.dimensions ? `
                  <div class="catalogue-spec-row">
                    <span class="catalogue-spec-label">Size:</span>
                    <span class="catalogue-spec-val">${item.dimensions}</span>
                  </div>
                ` : ''}
              </div>
            ` : ''}

            <div class="catalogue-card-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-action="open-lightbox" aria-label="Open details for ${item.name}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                Details
              </button>
              <a 
                href="${whatsappUrl}" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="btn btn-wa btn-sm"
                aria-label="Enquire about ${item.name} on WhatsApp"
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

    // Attach lightbox triggers to rendered cards
    container.querySelectorAll('.catalogue-card').forEach((card) => {
      const itemId = card.getAttribute('data-item-id');
      const item = CATALOGUE_ITEMS.find(i => i.id === itemId);
      
      card.querySelectorAll('[data-action="open-lightbox"]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
          if (item) openLightbox(item);
        });
      });
    });
  }

  // Open Lightbox Modal with selected item
  function openLightbox(item) {
    if (!lightbox) return;
    state.activeItem = item;

    const imgEl = document.getElementById('lightbox-img');
    const titleEl = document.getElementById('lightbox-title');
    const idEl = document.getElementById('lightbox-id');
    const catEl = document.getElementById('lightbox-category');
    const descEl = document.getElementById('lightbox-desc');
    const matEl = document.getElementById('lightbox-materials');
    const dimEl = document.getElementById('lightbox-dimensions');
    const featuresList = document.getElementById('lightbox-features');
    const noteEl = document.getElementById('lightbox-authenticity-note');
    const waBtn = document.getElementById('lightbox-wa-btn');
    const badgeEl = document.getElementById('lightbox-badge');

    if (imgEl) {
      imgEl.src = item.image;
      imgEl.alt = `${item.name} - ${item.category}`;
      imgEl.onerror = () => { imgEl.src = '/images/samples/led-signboard-retail.jpg'; };
    }
    if (titleEl) titleEl.textContent = item.name;
    if (idEl) idEl.textContent = item.id;
    if (catEl) catEl.textContent = item.category;
    if (descEl) descEl.textContent = item.description;
    if (matEl) matEl.textContent = item.materials || "Customized to project specifications";
    if (dimEl) dimEl.textContent = item.dimensions || "Bespoke (Made to customer site dimensions)";

    if (badgeEl) {
      const isActual = item.classification === "actual_work";
      badgeEl.className = `badge-classification ${isActual ? 'actual-work' : 'design-inspiration'}`;
      badgeEl.textContent = isActual ? 'Verified Installation' : 'Design Inspiration';
    }

    if (noteEl) {
      noteEl.textContent = item.classificationNote || "Reference design sample to demonstrate fabrication possibilities.";
    }

    if (featuresList) {
      featuresList.innerHTML = (item.features || [
        "100% Customized Fabrication",
        "High-Grade Commercial Materials",
        "All-Weather Durability",
        "Expert Installation in Ranchi"
      ]).map(f => `
        <li class="lightbox-feature">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>${f}</span>
        </li>
      `).join('');
    }

    if (waBtn) {
      const waUrl = getSampleEnquiryUrl(item.name, item.category);
      waBtn.href = waUrl;
    }

    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  // Close Lightbox
  function closeLightbox() {
    lightbox?.classList.remove('open');
    document.body.style.overflow = '';
    state.activeItem = null;
  }

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox?.classList.contains('open')) {
      closeLightbox();
    }
  });
}

/**
 * Filter catalogue directly to a specified category and scroll to catalogue section
 * Used by "View Samples" button on each service card!
 * @param {string} categoryName
 */
export function filterCatalogueToCategory(categoryName) {
  state.category = categoryName;
  state.search = "";

  const searchInput = document.getElementById('catalogue-search-input');
  if (searchInput) searchInput.value = "";

  // Update tabs active state
  document.querySelectorAll('.category-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.getAttribute('data-category') === categoryName);
  });

  // Re-render
  const container = document.getElementById('catalogue-grid-container');
  if (container) {
    const event = new Event('input');
    searchInput?.dispatchEvent(event);
  }

  // Scroll smoothly to catalogue section
  const catalogueSec = document.getElementById('catalogue');
  if (catalogueSec) {
    const header = document.querySelector('.main-header');
    const headerHeight = header ? header.offsetHeight : 80;
    const topPos = catalogueSec.getBoundingClientRect().top + window.pageYOffset - headerHeight;
    window.scrollTo({
      top: topPos,
      behavior: 'smooth'
    });
  }
}
