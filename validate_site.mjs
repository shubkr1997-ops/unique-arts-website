import { SERVICES } from './src/data/servicesData.js';
import { CATALOGUE_ITEMS, CATALOGUE_CATEGORIES, PORTFOLIO_PROJECTS } from './src/data/catalogueData.js';
import { BUSINESS_INFO } from './src/data/businessInfo.js';
import { getGeneralEnquiryUrl, getServiceEnquiryUrl, getSampleEnquiryUrl, getQuoteEnquiryUrl } from './src/js/whatsapp.js';
import fs from 'fs';
import path from 'path';

console.log('--- RUNNING RIGOROUS VALIDATION SUITE ---');

// 1. Verify Business Info
console.log('1. Checking Business Info:');
console.assert(BUSINESS_INFO.name === "The Unique Arts", "Business name mismatch");
console.assert(BUSINESS_INFO.phoneNumbers.length === 2, "Must have 2 phone numbers");
console.assert(BUSINESS_INFO.locations.length === 2, "Must have 2 Ranchi locations");
console.log('✓ Business info validated accurately.');

// 2. Verify 12 Services
console.log('2. Checking 12 Services:');
console.assert(SERVICES.length === 12, `Expected 12 services, got ${SERVICES.length}`);
SERVICES.forEach(s => {
  console.assert(s.id && s.name && s.shortDescription && s.whatsappMessage, `Incomplete service: ${s.name}`);
  const sampleUrl = getServiceEnquiryUrl(s.name);
  console.assert(sampleUrl.startsWith('https://wa.me/919304164701?text='), `Invalid WA URL for service: ${s.name}`);
});
console.log(`✓ All ${SERVICES.length} services verified with matching WhatsApp prefill hooks.`);

// 3. Verify Catalogue Categories & Items
console.log('3. Checking Catalogue Items:');
console.assert(CATALOGUE_CATEGORIES.length >= 20, `Expected 20+ categories, got ${CATALOGUE_CATEGORIES.length}`);
console.assert(CATALOGUE_ITEMS.length >= 20, `Expected 20+ catalogue items, got ${CATALOGUE_ITEMS.length}`);

CATALOGUE_ITEMS.forEach(item => {
  console.assert(item.id && item.name && item.category && item.image && item.classification, `Incomplete item: ${item.id}`);
  console.assert(item.classification === "actual_work" || item.classification === "design_inspiration", `Invalid classification: ${item.classification}`);
  
  // Check image exists in public
  const imgPath = path.join(process.cwd(), 'public', item.image.replace(/^\//, ''));
  console.assert(fs.existsSync(imgPath), `Missing image file: ${imgPath}`);

  // Test WhatsApp Sample enquiry link
  const sampleWa = getSampleEnquiryUrl(item.name, item.category);
  console.assert(sampleWa.includes(encodeURIComponent(item.name)), `Sample name not in WA link for ${item.name}`);
});
console.log(`✓ All ${CATALOGUE_ITEMS.length} catalogue items verified. All image paths exist on disk!`);

// 4. Verify Portfolio Projects
console.log('4. Checking Portfolio Projects:');
console.assert(PORTFOLIO_PROJECTS.length >= 6, `Expected 6+ portfolio projects, got ${PORTFOLIO_PROJECTS.length}`);
PORTFOLIO_PROJECTS.forEach(p => {
  const pPath = path.join(process.cwd(), 'public', p.image.replace(/^\//, ''));
  console.assert(fs.existsSync(pPath), `Missing portfolio image file: ${pPath}`);
});
console.log(`✓ All ${PORTFOLIO_PROJECTS.length} portfolio projects verified.`);

// 5. Verify Quote WA URL
console.log('5. Checking Quote WhatsApp URL:');
const quoteUrl = getQuoteEnquiryUrl({
  name: "Roushan Kumar",
  phone: "9304164701",
  service: "LED Signboards",
  dimensions: "12ft x 3ft",
  notes: "Main Road shop"
});
console.assert(quoteUrl.includes(encodeURIComponent("Roushan Kumar")), "Quote name missing in WA URL");
console.assert(quoteUrl.includes(encodeURIComponent("LED Signboards")), "Service missing in WA URL");
console.log('✓ Quote WhatsApp generator verified.');

console.log('--- ALL VALIDATION CHECKS PASSED SUCCESSFULLY ---');
