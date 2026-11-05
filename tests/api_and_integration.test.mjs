import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const TEST_PORT = 5098;
const BASE_URL = `http://localhost:${TEST_PORT}`;

// Backup original database.json to guarantee non-destructive testing
const DATA_DIR = path.join(PROJECT_ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');
const DB_BACKUP = path.join(DATA_DIR, 'database.test_backup.json');

if (fs.existsSync(DB_FILE)) {
  fs.copyFileSync(DB_FILE, DB_BACKUP);
}

let serverProcess = null;
let passedCount = 0;
let totalCount = 0;

function assert(condition, message) {
  totalCount++;
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    throw new Error(message);
  }
  passedCount++;
  console.log(`  ✓ ${message}`);
}

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const res = await fetch(url, options);
  let json = null;
  const text = await res.text();
  try {
    json = JSON.parse(text);
  } catch (e) {
    // text body
  }
  return { status: res.status, headers: res.headers, text, json };
}

async function runTestSuite() {
  console.log('====================================================');
  console.log('🧪 GRAVITAS COMPREHENSIVE INTEGRATION TEST SUITE');
  console.log('====================================================\n');

  // Start test backend server
  console.log(`▶ Starting backend Express server on port ${TEST_PORT}...`);
  serverProcess = spawn('node', ['server.js'], {
    cwd: PROJECT_ROOT,
    env: { ...process.env, PORT: String(TEST_PORT) },
    stdio: 'pipe'
  });

  serverProcess.stderr.on('data', (d) => {
    const errStr = d.toString();
    if (!errStr.includes('ExperimentalWarning')) {
      console.error('[Server STDERR]:', errStr);
    }
  });

  // Wait for server to bind
  let connected = false;
  for (let i = 0; i < 25; i++) {
    await wait(200);
    try {
      const res = await fetch(`${BASE_URL}/api/health`);
      if (res.ok) {
        connected = true;
        break;
      }
    } catch (e) {
      // waiting
    }
  }

  if (!connected) {
    throw new Error(`Server failed to start on port ${TEST_PORT} within 5s.`);
  }
  console.log('✓ Express server initialized and listening.\n');

  // ----------------------------------------------------
  // TEST SUITE 1: Health & System Diagnostics
  // ----------------------------------------------------
  console.log('▶ [1/4] Testing Health & Diagnostics API...');
  const health = await request('/api/health');
  assert(health.status === 200, 'GET /api/health returns 200 OK');
  assert(health.json && health.json.status === 'online', 'Health payload status is "online"');
  assert(typeof health.json.uptime === 'number', 'Health payload includes valid uptime');
  assert(health.json.service.includes('The Unique Arts'), 'Service name correctly identified in health payload');

  // ----------------------------------------------------
  // TEST SUITE 2: Analytics & Impressions API
  // ----------------------------------------------------
  console.log('\n▶ [2/4] Testing Analytics & Tracking API...');
  const trackRes = await request('/api/analytics/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      page: 'Automated Test Page',
      path: '/test-page.html',
      sessionId: 'sess-gravitas-99',
      referrer: 'Gravitas Test Runner'
    })
  });
  assert(trackRes.status === 200, 'POST /api/analytics/track returns 200 OK');
  assert(trackRes.json.success === true, 'Track payload returns success: true');
  assert(trackRes.json.visitId && trackRes.json.visitId.startsWith('v-'), 'Track payload generates valid visitId');

  const statsRes = await request('/api/analytics/stats');
  assert(statsRes.status === 200, 'GET /api/analytics/stats returns 200 OK');
  assert(statsRes.json.totalImpressions > 0, 'Stats reflects tracked impressions');
  assert(statsRes.json.pages['/test-page.html'] >= 1, 'Specific page view count incremented accurately');
  assert(Array.isArray(statsRes.json.dailyTrends), 'Daily trends array returned');

  // ----------------------------------------------------
  // TEST SUITE 3: Orders CRUD Lifecycle
  // ----------------------------------------------------
  console.log('\n▶ [3/4] Testing Customer Orders Lifecycle (CRUD)...');
  const initialOrdersRes = await request('/api/orders');
  assert(initialOrdersRes.status === 200, 'GET /api/orders returns 200 OK');
  assert(Array.isArray(initialOrdersRes.json), 'Orders response is an array');

  // Create Order
  const newOrderPayload = {
    customerName: 'Gravitas Test Customer',
    customerPhone: '9835000000',
    items: [
      { id: 'acrylic-letters', name: 'Acrylic 3D Letters', price: 2500, qty: 1 }
    ],
    totalAmount: 2500,
    notes: 'Fabricate test signage'
  };
  const createOrderRes = await request('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newOrderPayload)
  });
  assert(createOrderRes.status === 201, 'POST /api/orders returns 201 Created');
  assert(createOrderRes.json.success === true, 'Order created successfully');
  const createdOrderId = createOrderRes.json.order.id;
  assert(createdOrderId && createdOrderId.startsWith('UA-ORD-'), `Valid order ID generated: ${createdOrderId}`);
  assert(createOrderRes.json.order.status === 'Pending', 'Default initial order status is "Pending"');

  // Update Order Status
  const patchOrderRes = await request(`/api/orders/${createdOrderId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'In Production', notes: 'Site survey completed by engineer' })
  });
  assert(patchOrderRes.status === 200, `PATCH /api/orders/${createdOrderId} returns 200 OK`);
  assert(patchOrderRes.json.order.status === 'In Production', 'Order status successfully transitioned to "In Production"');
  assert(patchOrderRes.json.order.notes.includes('Site survey'), 'Order notes updated');

  // 404 on Invalid Order ID
  const patchInvalidOrder = await request('/api/orders/NONEXISTENT_9999', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'Completed' })
  });
  assert(patchInvalidOrder.status === 404, 'PATCH invalid order ID returns 404 Not Found');

  // Delete Order
  const deleteOrderRes = await request(`/api/orders/${createdOrderId}`, { method: 'DELETE' });
  assert(deleteOrderRes.status === 200, `DELETE /api/orders/${createdOrderId} returns 200 OK`);
  assert(deleteOrderRes.json.success === true, 'Delete order returns success: true');

  // 404 on Deleting Nonexistent Order
  const deleteInvalidOrder = await request('/api/orders/NONEXISTENT_9999', { method: 'DELETE' });
  assert(deleteInvalidOrder.status === 404, 'DELETE invalid order ID returns 404 Not Found');

  // ----------------------------------------------------
  // TEST SUITE 4: Enquiries & Quotes Lifecycle (CRUD)
  // ----------------------------------------------------
  console.log('\n▶ [4/5] Testing Enquiries & Quotes API (CRUD)...');
  const initialEnqRes = await request('/api/enquiries');
  assert(initialEnqRes.status === 200, 'GET /api/enquiries returns 200 OK');
  assert(Array.isArray(initialEnqRes.json), 'Enquiries response is an array');

  // Validation: Missing name & phone returns 400
  const invalidEnq = await request('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ details: 'Missing name and phone' })
  });
  assert(invalidEnq.status === 400, 'POST /api/enquiries without name/phone returns 400 Bad Request');

  // Valid Enquiry Creation
  const validEnqRes = await request('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Ranchi Mall Project',
      phone: '9304100000',
      service: 'ACP Signboards and Fabrication',
      details: 'Facade cladding estimate'
    })
  });
  assert(validEnqRes.status === 201, 'POST /api/enquiries with valid data returns 201 Created');
  const enqId = validEnqRes.json.enquiry.id;
  assert(enqId && enqId.startsWith('ENQ-'), `Valid enquiry ID generated: ${enqId}`);

  // Update Enquiry Status
  const patchEnqRes = await request(`/api/enquiries/${enqId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'Quote Sent' })
  });
  assert(patchEnqRes.status === 200, `PATCH /api/enquiries/${enqId} returns 200 OK`);
  assert(patchEnqRes.json.enquiry.status === 'Quote Sent', 'Enquiry status updated to "Quote Sent"');

  // 404 on Invalid Enquiry ID
  const patchInvalidEnq = await request('/api/enquiries/ENQ_FAKE_888', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: 'Contacted' })
  });
  assert(patchInvalidEnq.status === 404, 'PATCH invalid enquiry ID returns 404 Not Found');

  // Delete Enquiry
  const deleteEnqRes = await request(`/api/enquiries/${enqId}`, { method: 'DELETE' });
  assert(deleteEnqRes.status === 200, `DELETE /api/enquiries/${enqId} returns 200 OK`);

  // ----------------------------------------------------
  // TEST SUITE 5: Authentication & Security Log Audit
  // ----------------------------------------------------
  console.log('\n▶ [5/5] Testing Authentication & Audit API...');
  
  // Failed Admin Login
  const failedLogin = await request('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'admin', password: 'wrong_password_99' })
  });
  assert(failedLogin.status === 401, 'POST /api/auth/login with invalid password returns 401 Unauthorized');

  // Successful Admin Login
  const successLogin = await request('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'admin', password: 'admin123' })
  });
  assert(successLogin.status === 200, 'POST /api/auth/login with valid credentials returns 200 OK');
  assert(successLogin.json.success === true, 'Login returns success: true');
  assert(successLogin.json.token && successLogin.json.token.startsWith('ua-token-'), 'Admin session token issued');
  assert(successLogin.json.user.role === 'Administrator', 'Admin role verified');

  // Customer / User Session Login
  const userLogin = await request('/api/auth/user-login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Walk-in Client', phone: '9431100000' })
  });
  assert(userLogin.status === 200, 'POST /api/auth/user-login logs customer session');
  assert(userLogin.json.session.role === 'Customer', 'Role assigned as Customer');

  // Audit Logs Retrieval
  const logsRes = await request('/api/auth/logins');
  assert(logsRes.status === 200, 'GET /api/auth/logins returns 200 OK');
  assert(Array.isArray(logsRes.json), 'Login audit logs returned as array');
  assert(logsRes.json.some(l => l.status === 'Failed'), 'Failed login attempt recorded in security audit log');
  assert(logsRes.json.some(l => l.status === 'Success'), 'Successful login recorded in security audit log');

  // Static / Portal delivery routes
  console.log('\n▶ Testing Static & Admin Portal Route Delivery...');
  const rootRes = await request('/');
  assert(rootRes.status === 200, 'GET / serves HTML portal');
  assert(rootRes.text.includes('Admin Dashboard') || rootRes.text.includes('The Unique Arts'), 'GET / HTML content verified');

  const adminRes = await request('/admin');
  assert(adminRes.status === 200, 'GET /admin serves Admin Dashboard HTML');

  const storeRes = await request('/index.html');
  assert(storeRes.status === 200, 'GET /index.html serves Storefront HTML');

  console.log('\n====================================================');
  console.log(`🎉 ALL ${passedCount}/${totalCount} TEST ASSERTIONS PASSED SUCCESSFULLY!`);
  console.log('====================================================');
}

// Cleanup and run
async function main() {
  try {
    await runTestSuite();
  } catch (err) {
    console.error('\n❌ Test suite failed:', err.message);
    process.exitCode = 1;
  } finally {
    if (serverProcess) {
      serverProcess.kill('SIGTERM');
      await wait(300);
    }
    // Restore original database
    if (fs.existsSync(DB_BACKUP)) {
      fs.copyFileSync(DB_BACKUP, DB_FILE);
      fs.unlinkSync(DB_BACKUP);
      console.log('✓ Database restored to pristine state.');
    }
  }
}

main();
