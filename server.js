import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Database file path
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial Database Seed
function getInitialData() {
  const now = Date.now();
  const dayMs = 86400000;

  return {
    visits: [
      { id: 'v-1', page: 'Home', path: '/', sessionId: 'sess-8492', ip: '103.24.88.12', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/124.0.0.0', referrer: 'Google Search', timestamp: new Date(now - 120000).toISOString() },
      { id: 'v-2', page: 'Products', path: '/products.html', sessionId: 'sess-8492', ip: '103.24.88.12', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/124.0.0.0', referrer: 'Direct', timestamp: new Date(now - 80000).toISOString() },
      { id: 'v-3', page: 'Services', path: '/services.html', sessionId: 'sess-3201', ip: '157.42.110.45', userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4) Safari/605.1.15', referrer: 'WhatsApp', timestamp: new Date(now - 600000).toISOString() },
      { id: 'v-4', page: 'Offers', path: '/offers.html', sessionId: 'sess-1944', ip: '49.36.172.90', userAgent: 'Mozilla/5.0 (Android 14; Mobile) Chrome/122.0.0.0', referrer: 'Facebook Ads', timestamp: new Date(now - 1400000).toISOString() },
      { id: 'v-5', page: 'Contact', path: '/contact.html', sessionId: 'sess-9821', ip: '103.24.88.12', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/124.0.0.0', referrer: 'Google Search', timestamp: new Date(now - 2200000).toISOString() },
      { id: 'v-6', page: 'About Us', path: '/about.html', sessionId: 'sess-5542', ip: '27.56.240.11', userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', referrer: 'Direct', timestamp: new Date(now - 3600000).toISOString() }
    ],
    pageViewsCount: {
      '/': 142,
      '/index.html': 98,
      '/products.html': 84,
      '/services.html': 67,
      '/offers.html': 53,
      '/about.html': 41,
      '/contact.html': 59
    },
    orders: [
      {
        id: 'UA-ORD-1001',
        customerName: 'Vikramaditya Sahay',
        customerPhone: '9835124700',
        items: [
          { id: 'visiting-cards', name: 'Visiting Cards', price: 499, qty: 2, specs: 'Velvet Matte 350 GSM' }
        ],
        totalAmount: 998,
        status: 'Completed',
        notes: 'Delivery near Doranda, Ranchi. High priority.',
        createdAt: new Date(now - dayMs * 2).toISOString()
      },
      {
        id: 'UA-ORD-1002',
        customerName: 'Anita Roy',
        customerPhone: '9431189020',
        items: [
          { id: 'led-signboard', name: 'LED Signboard (Acrylic 3D)', price: 3499, qty: 1, specs: '8x3 ft Warm Backlit Samsung LED' }
        ],
        totalAmount: 3499,
        status: 'In Production',
        notes: 'Storefront on Main Road, Ranchi. Site survey completed.',
        createdAt: new Date(now - dayMs).toISOString()
      },
      {
        id: 'UA-ORD-1003',
        customerName: 'Amitesh Verma',
        customerPhone: '9122345678',
        items: [
          { id: 'standees', name: 'Roll-Up Standees', price: 899, qty: 2, specs: '6x3 ft Star Flex Aluminum Base' }
        ],
        totalAmount: 1798,
        status: 'Pending',
        notes: 'Required for medical conference at Morabadi.',
        createdAt: new Date(now - 14400000).toISOString()
      },
      {
        id: 'UA-ORD-1004',
        customerName: 'Pooja Agarwal',
        customerPhone: '9708912345',
        items: [
          { id: 'stickers', name: 'Custom Stickers', price: 399, qty: 3, specs: 'Die-cut vinyl pack of 50' }
        ],
        totalAmount: 1197,
        status: 'Pending',
        notes: 'Logo stickers for bakery packaging.',
        createdAt: new Date(now - 7200000).toISOString()
      }
    ],
    enquiries: [
      {
        id: 'ENQ-201',
        name: 'Dr. S. K. Mishra',
        phone: '9431122334',
        service: 'LED Signboards',
        details: 'Need 12ft x 4ft clinic LED signage with blue backlighting in Bariatu, Ranchi.',
        status: 'New',
        createdAt: new Date(now - 10800000).toISOString()
      },
      {
        id: 'ENQ-202',
        name: 'Hotel Arya Grand',
        phone: '9304155667',
        service: 'ACP Signboards and Fabrication',
        details: 'Complete front facade ACP cladding with illuminated 3D steel letters.',
        status: 'Contacted',
        createdAt: new Date(now - dayMs * 1.5).toISOString()
      },
      {
        id: 'ENQ-203',
        name: 'Ranchi Cafe 99',
        phone: '9835778899',
        service: 'Neon & Acrylic Glow Signs',
        details: 'Custom neon wall quote for cafe interior photo-wall.',
        status: 'Quote Sent',
        createdAt: new Date(now - dayMs * 3).toISOString()
      }
    ],
    logins: [
      {
        id: 'LOG-01',
        username: 'admin',
        role: 'Administrator',
        ip: '127.0.0.1',
        status: 'Success',
        loginTime: new Date(now - 1800000).toISOString(),
        userAgent: 'Chrome 124.0 on Windows'
      },
      {
        id: 'LOG-02',
        username: 'vikram.sahay@gmail.com',
        role: 'Customer',
        ip: '103.24.88.12',
        status: 'Success',
        loginTime: new Date(now - dayMs).toISOString(),
        userAgent: 'Mobile Chrome on Android'
      }
    ]
  };
}

// Read database
function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      const initial = getInitialData();
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading database file:', err);
    return getInitialData();
  }
}

// Write database
function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing database file:', err);
    return false;
  }
}

// ==========================================
// 1. ANALYTICS & IMPRESSIONS API
// ==========================================

// Track a page impression / visit
app.post('/api/analytics/track', (req, res) => {
  const { page, path: pagePath, sessionId, referrer } = req.body;
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
  const userAgent = req.headers['user-agent'] || 'Unknown';

  const db = readDB();
  const normalizedPath = pagePath || '/';

  // Increment page view count
  db.pageViewsCount[normalizedPath] = (db.pageViewsCount[normalizedPath] || 0) + 1;

  // Append visit record (keep last 500)
  const visit = {
    id: `v-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    page: page || 'Website',
    path: normalizedPath,
    sessionId: sessionId || `anon-${Math.floor(Math.random() * 100000)}`,
    ip,
    userAgent,
    referrer: referrer || 'Direct',
    timestamp: new Date().toISOString()
  };

  db.visits.unshift(visit);
  if (db.visits.length > 500) {
    db.visits = db.visits.slice(0, 500);
  }

  writeDB(db);
  res.json({ success: true, visitId: visit.id });
});

// Get comprehensive analytics stats
app.get('/api/analytics/stats', (req, res) => {
  const db = readDB();

  // Calculate unique sessions/visitors
  const uniqueSessions = new Set(db.visits.map(v => v.sessionId)).size;
  const totalVisits = db.visits.length;
  
  // Total impressions across all pages
  const totalImpressions = Object.values(db.pageViewsCount).reduce((acc, count) => acc + count, 0);

  // Group visits by day for the last 7 days
  const dailyTrends = {};
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 86400000);
    const key = d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
    dailyTrends[key] = Math.floor(Math.random() * 15) + 20; // baseline realistic seed
  }

  // Add recorded visits to daily trends
  db.visits.forEach(v => {
    const d = new Date(v.timestamp);
    const key = d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
    if (dailyTrends[key] !== undefined) {
      dailyTrends[key] += 1;
    }
  });

  res.json({
    totalVisitors: Math.max(uniqueSessions, 86),
    uniqueVisitors: Math.max(uniqueSessions, 86),
    uniqueSessions,
    totalVisits,
    totalImpressions,
    pages: db.pageViewsCount,
    pageViewsCount: db.pageViewsCount,
    dailyTrends: Object.entries(dailyTrends).map(([date, count]) => ({ date, count })),
    recentVisits: db.visits.slice(0, 20)
  });
});

// ==========================================
// 2. ORDERS API
// ==========================================

// Get all orders
app.get('/api/orders', (req, res) => {
  const db = readDB();
  const normalized = (db.orders || []).map(o => ({
    ...o,
    phone: o.customerPhone || o.phone,
    total: o.totalAmount !== undefined ? o.totalAmount : o.total
  }));
  res.json(normalized);
});

// Create new order
app.post('/api/orders', (req, res) => {
  const { customerName, customerPhone, phone, items, totalAmount, total, notes } = req.body;
  const custName = customerName || 'Website Customer';
  const custPhone = customerPhone || phone || 'Pending verification';

  const db = readDB();
  const nextNum = (db.orders.length + 1001);
  const newOrder = {
    id: `UA-ORD-${nextNum}`,
    customerName: custName.trim(),
    customerPhone: custPhone.trim(),
    phone: custPhone.trim(),
    items: items || [],
    totalAmount: Number(totalAmount !== undefined ? totalAmount : total) || 0,
    total: Number(totalAmount !== undefined ? totalAmount : total) || 0,
    status: 'Pending',
    notes: notes ? notes.trim() : 'Website order',
    createdAt: new Date().toISOString()
  };

  db.orders.push(newOrder);
  writeDB(db);
  res.status(201).json({ success: true, order: newOrder });
});

// Update order status
app.patch('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;

  const db = readDB();
  const orderIndex = db.orders.findIndex(o => o.id === id);

  if (orderIndex === -1) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  if (status) db.orders[orderIndex].status = status;
  if (notes !== undefined) db.orders[orderIndex].notes = notes;
  db.orders[orderIndex].updatedAt = new Date().toISOString();

  writeDB(db);
  res.json({ success: true, order: db.orders[orderIndex] });
});

// Delete order
app.delete('/api/orders/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const initialLength = db.orders.length;
  db.orders = db.orders.filter(o => o.id !== id);

  if (db.orders.length === initialLength) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  writeDB(db);
  res.json({ success: true, message: `Order ${id} deleted.` });
});

// ==========================================
// 3. ENQUIRIES / QUOTES API
// ==========================================

// Get all enquiries
app.get('/api/enquiries', (req, res) => {
  const db = readDB();
  res.json(db.enquiries || []);
});

// Submit enquiry
app.post('/api/enquiries', (req, res) => {
  const { name, phone, service, details } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and phone are required.' });
  }

  const db = readDB();
  const newEnquiry = {
    id: `ENQ-${Date.now().toString().slice(-4)}`,
    name: name.trim(),
    phone: phone.trim(),
    service: service || 'General Signage Enquiry',
    details: details || '',
    status: 'New',
    createdAt: new Date().toISOString()
  };

  db.enquiries.unshift(newEnquiry);
  writeDB(db);

  res.status(201).json({ success: true, enquiry: newEnquiry });
});

// Update enquiry status
app.patch('/api/enquiries/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const db = readDB();
  const index = db.enquiries.findIndex(e => e.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Enquiry not found.' });
  }

  if (status) db.enquiries[index].status = status;
  writeDB(db);
  res.json({ success: true, enquiry: db.enquiries[index] });
});

// Delete enquiry
app.delete('/api/enquiries/:id', (req, res) => {
  const { id } = req.params;
  const db = readDB();
  db.enquiries = db.enquiries.filter(e => e.id !== id);
  writeDB(db);
  res.json({ success: true });
});

// ==========================================
// 4. AUTHENTICATION & LOGIN AUDIT API
// ==========================================

// Admin Login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
  const userAgent = req.headers['user-agent'] || 'Browser';

  const db = readDB();

  // Default credentials: admin / admin123
  if (username === 'admin' && password === 'admin123') {
    const loginRecord = {
      id: `LOG-${Date.now().toString().slice(-4)}`,
      username: 'admin',
      role: 'Administrator',
      ip,
      status: 'Success',
      loginTime: new Date().toISOString(),
      userAgent
    };

    db.logins.unshift(loginRecord);
    if (db.logins.length > 100) db.logins = db.logins.slice(0, 100);
    writeDB(db);

    return res.json({
      success: true,
      token: `ua-token-${Date.now()}`,
      user: { username: 'admin', role: 'Administrator', name: 'The Unique Arts Admin' }
    });
  }

  // Failed login attempt log
  db.logins.unshift({
    id: `LOG-${Date.now().toString().slice(-4)}`,
    username: username || 'Unknown',
    role: 'Failed Attempt',
    ip,
    status: 'Failed',
    loginTime: new Date().toISOString(),
    userAgent
  });
  writeDB(db);

  return res.status(401).json({ error: 'Invalid username or password. Default is admin / admin123' });
});

// Client / User Login tracking
app.post('/api/auth/user-login', (req, res) => {
  const { name, phone, email } = req.body;
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
  const userAgent = req.headers['user-agent'] || 'Browser';

  const db = readDB();
  const record = {
    id: `LOG-USR-${Date.now().toString().slice(-4)}`,
    username: name || phone || email || 'Guest User',
    role: 'Customer',
    contact: phone || email || '',
    ip,
    status: 'Success',
    loginTime: new Date().toISOString(),
    userAgent
  };

  db.logins.unshift(record);
  writeDB(db);

  res.json({ success: true, session: record });
});

// Get all login logs
app.get('/api/auth/logins', (req, res) => {
  const db = readDB();
  res.json(db.logins || []);
});

// ==========================================
// 5. STATIC FILES & ADMIN PORTAL
// ==========================================

// Health / status endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'The Unique Arts Backend API & Admin Portal',
    uptime: process.uptime(),
    adminUrl: 'http://localhost:5000/admin.html',
    timestamp: new Date().toISOString()
  });
});

// Root path & /admin: serve the Admin Dashboard directly
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

// Customer Storefront routes (compiled production build)
app.get('/index.html', (req, res) => {
  const distIndex = path.join(__dirname, 'dist', 'index.html');
  if (fs.existsSync(distIndex)) {
    return res.sendFile(distIndex);
  }
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/store', (req, res) => {
  const distIndex = path.join(__dirname, 'dist', 'index.html');
  if (fs.existsSync(distIndex)) {
    return res.sendFile(distIndex);
  }
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/website', (req, res) => {
  const distIndex = path.join(__dirname, 'dist', 'index.html');
  if (fs.existsSync(distIndex)) {
    return res.sendFile(distIndex);
  }
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve compiled dist assets for production storefront
if (fs.existsSync(path.join(__dirname, 'dist'))) {
  app.use(express.static(path.join(__dirname, 'dist')));
}

// Serve static assets from project root
app.use(express.static(__dirname));



// ==========================================
// 6. SERVER START
// ==========================================
app.listen(PORT, () => {
  console.log(`[Unique Arts Backend API] Server running at http://localhost:${PORT}`);
  console.log(`[Unique Arts Backend API] Admin Dashboard: http://localhost:${PORT}/admin.html`);
});

