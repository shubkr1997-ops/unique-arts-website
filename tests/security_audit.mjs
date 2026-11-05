import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

console.log('====================================================');
console.log('🛡️  GRAVITAS SECURITY & OWASP AUDIT VALIDATOR');
console.log('====================================================\n');

let findings = [];
let passedChecks = 0;

function check(title, fn) {
  try {
    const result = fn();
    if (result.pass) {
      passedChecks++;
      console.log(`  ✓ [PASS] ${title}`);
    } else {
      findings.push({ title, severity: result.severity, details: result.details });
      console.log(`  ⚠️ [${result.severity}] ${title}: ${result.details}`);
    }
  } catch (err) {
    findings.push({ title, severity: 'ERROR', details: err.message });
    console.error(`  ❌ [ERROR] ${title}: ${err.message}`);
  }
}

// 1. Check SQL Injection Risk
check('A03 Injection: SQL injection patterns', () => {
  const serverCode = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
  const hasSql = /SELECT|INSERT\s+INTO|UPDATE.*SET|DELETE\s+FROM/i.test(serverCode);
  return {
    pass: !hasSql, // Uses JSON flat-file storage, no raw SQL database queries
    severity: 'INFO',
    details: hasSql ? 'Raw SQL detected' : 'Zero SQL injection vectors (uses JSON flat-file data persistence)'
  };
});

// 2. Check XSS Protection in Admin Portal
check('A03 Injection / XSS: escapeHtml in Admin Portal', () => {
  const adminCode = fs.readFileSync(path.join(ROOT, 'admin.html'), 'utf8');
  const hasEscapeHtml = adminCode.includes('function escapeHtml(str)');
  const usesEscapeHtml = adminCode.includes('escapeHtml(o.customerName)') && adminCode.includes('escapeHtml(i.name)');
  return {
    pass: hasEscapeHtml && usesEscapeHtml,
    severity: 'HIGH',
    details: 'Admin portal implements escapeHtml() entity encoder across orders and enquiries tables'
  };
});

// 3. Check Authentication & Hardcoded Credentials
check('A07 Auth / A02 Secrets: Default hardcoded admin credentials', () => {
  const serverCode = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
  const hasHardcodedAdmin = serverCode.includes("username === 'admin' && password === 'admin123'");
  return {
    pass: !hasHardcodedAdmin,
    severity: 'MEDIUM',
    details: 'server.js contains default admin credentials ("admin" / "admin123"). Recommend moving to environment variables (process.env.ADMIN_USER / ADMIN_PASS).'
  };
});

// 4. Check API Route Authorization Protection
check('A01 Broken Access Control: Sensitive Admin API Endpoints', () => {
  const serverCode = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
  // Check if routes like /api/orders or /api/auth/logins require token verification middleware
  const hasAuthMiddleware = serverCode.includes('req.headers.authorization') || serverCode.includes('verifyToken');
  return {
    pass: hasAuthMiddleware,
    severity: 'MEDIUM',
    details: 'Admin API endpoints (/api/orders, /api/enquiries, /api/auth/logins) lack token verification middleware. Any client can read/mutate orders directly via HTTP.'
  };
});

// 5. Check Concurrency / File System Race Conditions
check('A04 Insecure Design: Concurrency in writeDB', () => {
  const serverCode = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
  const usesSyncWrites = serverCode.includes('fs.writeFileSync');
  return {
    pass: !usesSyncWrites,
    severity: 'LOW',
    details: 'Database uses synchronous fs.writeFileSync which blocks event loop under high load and lacks file locking for concurrent writes.'
  };
});

// 6. Check Rate Limiting on Login & Analytics Endpoints
check('A07 Auth: Rate limiting on /api/auth/login', () => {
  const serverCode = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
  const hasRateLimit = serverCode.includes('rateLimit') || serverCode.includes('express-rate-limit');
  return {
    pass: hasRateLimit,
    severity: 'LOW',
    details: 'No rate limiting middleware configured for /api/auth/login; vulnerable to brute force attempts.'
  };
});

console.log('\n====================================================');
console.log(`Security Audit Completed: ${passedChecks} Passed, ${findings.length} Advisory Findings Identified.`);
console.log('====================================================\n');
for (const f of findings) {
  console.log(`• [${f.severity}] ${f.title}`);
  console.log(`  Details: ${f.details}\n`);
}
