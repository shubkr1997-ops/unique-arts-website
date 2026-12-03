/**
 * The Unique Arts - WhatsApp Enquiry URL Utility
 * Strictly conforms to prompt specifications:
 * Primary Number: +91 88930 44909 (wa.me/918893044909)
 */

export const WA_PHONE_NUMBER = "918893044909";

/**
 * Generates properly URL-encoded WhatsApp link
 * @param {string} text - Message to pre-populate
 * @returns {string}
 */
export function createWhatsAppUrl(text) {
  const encodedText = encodeURIComponent(text.trim());
  return `https://wa.me/${WA_PHONE_NUMBER}?text=${encodedText}`;
}

/**
 * A. General enquiry message
 */
export function getGeneralEnquiryUrl() {
  const message = "Hello The Unique Arts, I would like to enquire about your signage, fabrication, and printing services. Please contact me to discuss my requirements.";
  return createWhatsAppUrl(message);
}

/**
 * B. Service-specific enquiry message
 * @param {string} serviceName - e.g. "LED Signboards"
 */
export function getServiceEnquiryUrl(serviceName) {
  const message = `Hello The Unique Arts, I am interested in ${serviceName}. Please share the available options and pricing.`;
  return createWhatsAppUrl(message);
}

/**
 * C. Sample-specific enquiry message
 * @param {string} sampleName - e.g. "Commercial LED Glow Signboard"
 * @param {string} category - e.g. "LED Signboards"
 */
export function getSampleEnquiryUrl(sampleName, category) {
  const message = `Hello The Unique Arts, I saw the sample '${sampleName}' in the '${category}' category. I am interested in a similar customized design. Please share the pricing and available options.`;
  return createWhatsAppUrl(message);
}

/**
 * Custom Quote enquiry message
 * @param {Object} details - { name, phone, service, dimensions, notes }
 */
export function getQuoteEnquiryUrl({ name, phone, service, dimensions, notes }) {
  let message = `Hello The Unique Arts, I would like to request a quotation for my project:\n`;
  if (name) message += `• Name: ${name}\n`;
  if (phone) message += `• Phone: ${phone}\n`;
  if (service) message += `• Service Required: ${service}\n`;
  if (dimensions) message += `• Approximate Size / Dimensions: ${dimensions}\n`;
  if (notes) message += `• Requirements / Location: ${notes}\n`;
  message += `Please review and share the estimated pricing and available fabrication options.`;
  return createWhatsAppUrl(message);
}

/**
 * Opens WhatsApp in new tab or native app safely
 * @param {string} url - WhatsApp URL
 */
export function openWhatsApp(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
}
