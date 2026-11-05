/**
 * The Unique Arts - Interactive Quote Request Modal
 * Generates transparent prefilled WhatsApp quote inquiries.
 */

import { getQuoteEnquiryUrl, openWhatsApp } from './whatsapp.js';
import { SERVICES } from '../data/servicesData.js';

export function initQuoteModal() {
  const modal = document.getElementById('quote-modal');
  const openButtons = document.querySelectorAll('[data-open-quote-modal]');
  const closeButton = document.getElementById('quote-modal-close');
  const form = document.getElementById('quote-form');
  const serviceSelect = document.getElementById('quote-service-select');
  const noticeBox = document.getElementById('quote-confirm-notice');

  if (!modal) return;

  // Populate services dropdown
  if (serviceSelect && serviceSelect.options.length <= 1) {
    SERVICES.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.name;
      opt.textContent = s.name;
      serviceSelect.appendChild(opt);
    });
  }

  function openModal(preselectedService = null) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (preselectedService && serviceSelect) {
      serviceSelect.value = preselectedService;
    }
    if (noticeBox) noticeBox.style.display = 'none';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  openButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-preselect-service');
      openModal(service);
    });
  });

  closeButton?.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // Form submission
  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('quote-name')?.value.trim();
    const phone = document.getElementById('quote-phone')?.value.trim();
    const service = serviceSelect?.value;
    const dimensions = document.getElementById('quote-dimensions')?.value.trim();
    const notes = document.getElementById('quote-notes')?.value.trim();

    // Basic validation
    if (!name || !phone || !service) {
      alert("Please enter your name, phone number, and select a service.");
      return;
    }

    // Phone format verification (India standard 10 digits)
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      alert("Please enter a valid 10-digit mobile phone number.");
      return;
    }

    const waUrl = getQuoteEnquiryUrl({
      name,
      phone,
      service,
      dimensions,
      notes
    });

    // Open WhatsApp
    openWhatsApp(waUrl);

    // Show transparent customer instruction
    if (noticeBox) {
      noticeBox.style.display = 'block';
      noticeBox.innerHTML = `
        <div style="background: rgba(37, 211, 102, 0.12); border: 1px solid rgba(37, 211, 102, 0.4); border-radius: var(--radius-sm); padding: 1rem; color: #a7f3d0; font-size: 0.875rem; line-height: 1.5; margin-top: 1rem;">
          <strong style="color: #34d399; display: block; margin-bottom: 0.35rem;">WhatsApp window opened!</strong>
          Your quote request has been prepared. Please click <strong>Send</strong> in WhatsApp to deliver your project requirements to The Unique Arts team.
        </div>
      `;
    }
  });
}
