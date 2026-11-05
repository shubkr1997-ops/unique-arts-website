import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const HTML_FILES = [
  'index.html',
  'about.html',
  'services.html',
  'products.html',
  'offers.html',
  'contact.html',
  'privacy.html',
  'admin.html'
];

let checksPassed = 0;
let totalChecks = 0;

function assert(condition, message) {
  totalChecks++;
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    throw new Error(message);
  }
  checksPassed++;
  console.log(`  ✓ ${message}`);
}

console.log('====================================================');
console.log('🔍 HTML ASSETS & LINK INTEGRITY VALIDATOR');
console.log('====================================================\n');

for (const htmlFile of HTML_FILES) {
  const filePath = path.join(ROOT, htmlFile);
  assert(fs.existsSync(filePath), `HTML file exists: ${htmlFile}`);

  const content = fs.readFileSync(filePath, 'utf8');

  // Viewport & Charset
  assert(content.includes('viewport'), `${htmlFile} contains responsive viewport meta tag`);
  assert(content.includes('UTF-8') || content.includes('utf-8'), `${htmlFile} declares UTF-8 charset`);
  assert(/<title>[\s\S]*?<\/title>/i.test(content), `${htmlFile} has valid <title> tag`);

  // Check images
  const imgMatches = [...content.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)];
  for (const match of imgMatches) {
    const src = match[1];
    if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
      continue;
    }
    // Clean path
    const cleanSrc = src.split('?')[0].split('#')[0].replace(/^\//, '');
    const publicPath = path.join(ROOT, 'public', cleanSrc);
    const rootPath = path.join(ROOT, cleanSrc);
    const exists = fs.existsSync(publicPath) || fs.existsSync(rootPath);
    assert(exists, `${htmlFile} image reference exists on disk: ${src}`);
  }

  // Check script tags
  const scriptMatches = [...content.matchAll(/<script[^>]+src=["']([^"']+)["']/gi)];
  for (const match of scriptMatches) {
    const src = match[1];
    if (src.startsWith('http://') || src.startsWith('https://')) {
      continue;
    }
    const cleanSrc = src.split('?')[0].replace(/^\//, '');
    const exists = fs.existsSync(path.join(ROOT, cleanSrc)) || fs.existsSync(path.join(ROOT, 'public', cleanSrc));
    assert(exists, `${htmlFile} script tag target exists: ${src}`);
  }

  // Check local navigation links
  const linkMatches = [...content.matchAll(/href=["']([a-zA-Z0-9_\-\.\/]+\.html)(#[^"']*)?["']/gi)];
  for (const match of linkMatches) {
    const targetFile = match[1].replace(/^\//, '');
    const exists = fs.existsSync(path.join(ROOT, targetFile));
    assert(exists, `${htmlFile} relative link target exists: ${targetFile}`);
  }
}

console.log('\n====================================================');
console.log(`🎉 ALL ${checksPassed}/${totalChecks} HTML ASSET CHECKS PASSED!`);
console.log('====================================================');
