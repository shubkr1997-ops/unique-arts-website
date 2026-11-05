/**
 * The Unique Arts - Contact Form Controller
 * Transparent client-side validation & direct WhatsApp redirection fallback.
 */

import { getQuoteEnquiryUrl, openWhatsApp } from './whatsapp.js';
import { SERVICES } from '../data/servicesData.js';

export function initContactForm() {
  const form = document.getElementById('contact-enquiry-form');
  const serviceDropdown = document.getElementById('contact-service-select');
  const statusBox = document.getElementById('contact-form-status');

  if (!form) return;

  // Populate services dropdown
  if (serviceDropdown && serviceDropdown.options.length <= 1) {
    SERVICES.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.name;
      opt.textContent = s.name;
      serviceDropdown.appendChild(opt);
    });
  }

  // Interactive quick suggestion chips
  const chips = form.querySelectorAll('.px-chip-btn');
  const detailsInput = document.getElementById('contact-details');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const chipVal = chip.getAttribute('data-chip');
      if (!detailsInput || !chipVal) return;
      if (detailsInput.value.trim().length > 0) {
        if (!detailsInput.value.includes(chipVal)) {
          detailsInput.value += ` • ${chipVal}`;
        }
      } else {
        detailsInput.value = chipVal;
      }
      detailsInput.focus();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('contact-name');
    const phoneInput = document.getElementById('contact-phone');
    const detailsInput = document.getElementById('contact-details');

    const name = nameInput?.value.trim();
    const phone = phoneInput?.value.trim();
    const service = serviceDropdown?.value;
    const details = detailsInput?.value.trim();

    if (!name || !phone || !service) {
      alert("Please fill in your name, contact phone number, and select the required service.");
      return;
    }

    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      alert("Please enter a valid 10-digit mobile phone number.");
      return;
    }

    // Save enquiry to Backend API
    fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        phone,
        service,
        details: details || 'Storefront consultation requested'
      })
    }).catch(() => {});

    // Generate formatted WhatsApp message URL
    const waUrl = getQuoteEnquiryUrl({
      name,
      phone,
      service,
      dimensions: "To be discussed",
      notes: details || "Please share catalog, material options, and pricing."
    });

    // Open WhatsApp
    openWhatsApp(waUrl);

    if (statusBox) {
      statusBox.style.display = 'block';
      statusBox.innerHTML = `
        <div style="background: rgba(37, 211, 102, 0.12); border: 1px solid rgba(37, 211, 102, 0.4); border-radius: var(--radius-sm); padding: 1.25rem; color: #a7f3d0; font-size: 0.9rem; line-height: 1.55; margin-top: 1rem;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.45rem;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="color: #34d399;">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.149.929 3.182 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.768-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.074-1.127-.065-.272-.087-.624-.22-1.077-.417-1.914-.836-3.159-2.784-3.255-2.913-.095-.128-.777-1.033-.777-1.971s.489-1.399.663-1.591c.174-.192.38-.24.507-.24.127 0 .254.002.365.007.118.005.276-.045.431.328.16.386.548 1.336.596 1.433.048.097.08.21.016.337-.064.127-.096.206-.191.317-.095.111-.2.248-.286.333-.095.095-.195.198-.084.389.111.19.493.813 1.058 1.316.727.647 1.34.848 1.531.943.19.095.302.079.413-.048.111-.127.476-.556.603-.746.127-.19.254-.159.429-.095.174.064 1.111.524 1.302.619.19.095.317.143.365.222.048.079.048.46-.096.865z"/>
            </svg>
            <strong style="color: #34d399; font-size: 1rem;">WhatsApp Enquiry Prepared!</strong>
          </div>
          <p style="margin-bottom: 0.5rem; color: #e2e8f0;">
            A direct WhatsApp conversation with The Unique Arts has been initiated with your project details.
          </p>
          <p style="margin-bottom: 0.75rem; color: #94a3b8; font-size: 0.8125rem;">
            Please ensure you click <strong>Send</strong> in your WhatsApp application to deliver the message to our team.
          </p>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-sm">
            Reopen WhatsApp Message
          </a>
        </div>
      `;
    }
  });
}
