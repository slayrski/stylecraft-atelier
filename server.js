// ==============================================================================
// StyleCraft Atelier - Full REST Backend Server
// Course: CSE326 Internet Programming
// Student: slayrski (B.Tech CSE First Year)
// Real Persistent Backend with Admin IDs, Auth, Email Verification & Database
// ==============================================================================

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = 3000;
const PUBLIC_DIR = __dirname;
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'store.json');

// Ensure data folder and database file exist on disk
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// Default Administrator Accounts
const DEFAULT_ADMINS = [
  {
    id: 10001,
    name: "Master Administrator",
    email: "admin@stylecraft.in",
    username: "admin",
    passwordHash: hashPassword("admin123"),
    role: "Administrator",
    outlet: "Central Flagship (HQ)",
    phone: "+91 98000 00001",
    isVerified: true,
    verificationCode: null,
    createdAt: new Date().toISOString()
  },
  {
    id: 10002,
    name: "Store Director",
    email: "owner@stylecraft.in",
    username: "owner",
    passwordHash: hashPassword("owner123"),
    role: "Administrator",
    outlet: "Executive Management",
    phone: "+91 98000 00002",
    isVerified: true,
    verificationCode: null,
    createdAt: new Date().toISOString()
  },
  {
    id: 10003,
    name: "Lead Administrator",
    email: "superadmin@stylecraft.in",
    username: "superadmin",
    passwordHash: hashPassword("StyleCraft@2026"),
    role: "Administrator",
    outlet: "Central Flagship (HQ)",
    phone: "+91 98000 00003",
    isVerified: true,
    verificationCode: null,
    createdAt: new Date().toISOString()
  }
];

// Helper to read and write database to disk
function readDB() {
  try {
    let db;
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      db = JSON.parse(raw);
    } else {
      db = { users: [], sessions: [], products: [], orders: [], customers: [], suppliers: [] };
    }

    // Ensure admins exist in users table
    if (!Array.isArray(db.users)) db.users = [];
    DEFAULT_ADMINS.forEach(admin => {
      const existing = db.users.find(u => u.email === admin.email || u.username === admin.username);
      if (!existing) {
        db.users.push(admin);
      } else {
        // Ensure role is Administrator and isVerified is true
        existing.role = "Administrator";
        existing.isVerified = true;
      }
    });

    if (!Array.isArray(db.sessions)) db.sessions = [];
    if (!Array.isArray(db.products)) db.products = [];
    if (!Array.isArray(db.orders)) db.orders = [];
    if (!Array.isArray(db.customers)) db.customers = [];
    if (!Array.isArray(db.suppliers)) db.suppliers = [];

    return db;
  } catch (err) {
    console.error('Error reading database file:', err);
    return { users: [...DEFAULT_ADMINS], sessions: [], products: [], orders: [], customers: [], suppliers: [] };
  }
}

function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing database file:', err);
    return false;
  }
}

// Authenticate session from Authorization header
function getSessionUser(req, db) {
  const authHeader = req.headers['authorization'];
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.substring(7).trim();
  const session = db.sessions.find(s => s.token === token);
  if (!session) return null;
  const user = db.users.find(u => u.id === session.userId);
  return user || null;
}

// Helper to parse JSON request bodies
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 1e6) {
        req.connection.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(new Error('Invalid JSON format'));
      }
    });
    req.on('error', reject);
  });
}

// Helper to send JSON responses
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
  });
  res.end(JSON.stringify(data));
}

// MIME types for static files
const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost:3000'}`);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Handle CORS preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
    });
    return res.end();
  }

  // ============================================================================
  // REST API ROUTING (/api/...)
  // ============================================================================
  if (pathname.startsWith('/api/')) {
    const db = readDB();

    try {
      // --- AUTH: REGISTER ---
      if (pathname === '/api/auth/register' && method === 'POST') {
        const body = await parseBody(req);
        const { name, email, password, outlet, phone } = body;

        if (!name || !email || !password) {
          return sendJSON(res, 400, { success: false, message: 'Name, email, and password are required.' });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const existing = db.users.find(u => u.email === normalizedEmail);
        if (existing) {
          return sendJSON(res, 400, { success: false, message: 'An account with this email already exists.' });
        }

        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
        const newUser = {
          id: Date.now(),
          name: name.trim(),
          email: normalizedEmail,
          passwordHash: hashPassword(password),
          role: 'Store Staff',
          outlet: outlet ? outlet.trim() : 'Flagship Store',
          phone: phone ? phone.trim() : '',
          isVerified: false,
          verificationCode: verificationCode,
          codeExpiresAt: Date.now() + 15 * 60 * 1000,
          createdAt: new Date().toISOString()
        };

        db.users.push(newUser);
        writeDB(db);

        console.log(`[AUTH] Registered user: ${normalizedEmail}. Code: ${verificationCode}`);
        return sendJSON(res, 201, {
          success: true,
          message: 'Account created! Verification code generated.',
          email: normalizedEmail,
          verificationCode: verificationCode
        });
      }

      // --- AUTH: VERIFY EMAIL ---
      if (pathname === '/api/auth/verify-email' && method === 'POST') {
        const body = await parseBody(req);
        const { email, code } = body;

        if (!email || !code) {
          return sendJSON(res, 400, { success: false, message: 'Email and verification code are required.' });
        }

        const normalizedEmail = email.toLowerCase().trim();
        const user = db.users.find(u => u.email === normalizedEmail);

        if (!user) {
          return sendJSON(res, 404, { success: false, message: 'User not found.' });
        }

        if (user.isVerified) {
          return sendJSON(res, 200, { success: true, message: 'Email already verified. Please sign in.' });
        }

        if (user.verificationCode !== code.trim()) {
          return sendJSON(res, 400, { success: false, message: 'Invalid verification code.' });
        }

        if (Date.now() > user.codeExpiresAt) {
          return sendJSON(res, 400, { success: false, message: 'Verification code has expired.' });
        }

        user.isVerified = true;
        user.verificationCode = null;

        const token = crypto.randomBytes(32).toString('hex');
        db.sessions.push({ token, userId: user.id, createdAt: Date.now() });
        writeDB(db);

        return sendJSON(res, 200, {
          success: true,
          message: 'Email verified successfully!',
          token,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            outlet: user.outlet,
            phone: user.phone,
            isVerified: true
          }
        });
      }

      // --- AUTH: RESEND CODE ---
      if (pathname === '/api/auth/resend-code' && method === 'POST') {
        const body = await parseBody(req);
        const { email } = body;
        const normalizedEmail = (email || '').toLowerCase().trim();
        const user = db.users.find(u => u.email === normalizedEmail);

        if (!user) return sendJSON(res, 404, { success: false, message: 'User not found.' });

        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
        user.verificationCode = verificationCode;
        user.codeExpiresAt = Date.now() + 15 * 60 * 1000;
        writeDB(db);

        return sendJSON(res, 200, {
          success: true,
          message: 'New verification code generated.',
          verificationCode
        });
      }

      // --- AUTH: LOGIN (Supports email or username like "admin") ---
      if (pathname === '/api/auth/login' && method === 'POST') {
        const body = await parseBody(req);
        const { email, password } = body;

        if (!email || !password) {
          return sendJSON(res, 400, { success: false, message: 'Login ID and password are required.' });
        }

        const loginIdentifier = email.toLowerCase().trim();
        const user = db.users.find(u => u.email === loginIdentifier || (u.username && u.username.toLowerCase() === loginIdentifier));

        if (!user || user.passwordHash !== hashPassword(password)) {
          return sendJSON(res, 401, { success: false, message: 'Invalid Admin / User credentials.' });
        }

        if (!user.isVerified) {
          return sendJSON(res, 403, {
            success: false,
            requiresVerification: true,
            email: user.email,
            message: 'Email address has not been verified yet.'
          });
        }

        const token = crypto.randomBytes(32).toString('hex');
        db.sessions.push({ token, userId: user.id, createdAt: Date.now() });
        writeDB(db);

        return sendJSON(res, 200, {
          success: true,
          token,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            outlet: user.outlet,
            phone: user.phone,
            isVerified: true
          }
        });
      }

      // --- AUTH: ME ---
      if (pathname === '/api/auth/me' && method === 'GET') {
        const user = getSessionUser(req, db);
        if (!user) return sendJSON(res, 401, { success: false, message: 'Unauthorized session.' });
        return sendJSON(res, 200, {
          success: true,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            outlet: user.outlet,
            phone: user.phone,
            isVerified: user.isVerified
          }
        });
      }

      // --- AUTH: PROFILE UPDATE ---
      if (pathname === '/api/auth/profile' && method === 'PUT') {
        const user = getSessionUser(req, db);
        if (!user) return sendJSON(res, 401, { success: false, message: 'Unauthorized.' });

        const body = await parseBody(req);
        if (body.name) user.name = body.name.trim();
        if (body.phone) user.phone = body.phone.trim();
        if (body.outlet) user.outlet = body.outlet.trim();

        writeDB(db);
        return sendJSON(res, 200, {
          success: true,
          message: 'Profile updated in backend database.',
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            outlet: user.outlet,
            phone: user.phone,
            isVerified: user.isVerified
          }
        });
      }

      // --- AUTH: LOGOUT ---
      if (pathname === '/api/auth/logout' && method === 'POST') {
        const authHeader = req.headers['authorization'];
        if (authHeader && authHeader.startsWith('Bearer ')) {
          const token = authHeader.substring(7).trim();
          db.sessions = db.sessions.filter(s => s.token !== token);
          writeDB(db);
        }
        return sendJSON(res, 200, { success: true, message: 'Logged out.' });
      }

      // --- PRODUCTS API ---
      if (pathname === '/api/products' && method === 'GET') {
        return sendJSON(res, 200, db.products);
      }

      if (pathname === '/api/products' && method === 'POST') {
        const body = await parseBody(req);
        const newProduct = {
          id: Date.now(),
          name: body.name,
          category: body.category,
          sizes: body.sizes || ['Standard'],
          colorName: body.colorName || 'Camel',
          colorHex: body.colorHex || '#c19a6b',
          originalPrice: Number(body.originalPrice) || 0,
          salePrice: Number(body.salePrice) || 0,
          stock: Number(body.stock) || 0,
          minThreshold: Number(body.minThreshold) || 5,
          supplier: body.supplier || 'Direct In-House Stock',
          description: body.description || '',
          dateAdded: body.dateAdded || new Date().toISOString().split('T')[0]
        };
        db.products.unshift(newProduct);
        writeDB(db);
        return sendJSON(res, 201, newProduct);
      }

      // Direct Stock Adjustment endpoint for Admin
      if (pathname.startsWith('/api/products/') && pathname.endsWith('/stock') && method === 'PUT') {
        const parts = pathname.split('/');
        const id = parts[3];
        const body = await parseBody(req);
        const product = db.products.find(p => Number(p.id) === Number(id));
        if (!product) return sendJSON(res, 404, { message: 'Product not found' });
        product.stock = Math.max(0, parseInt(body.stock, 10) || 0);
        writeDB(db);
        return sendJSON(res, 200, product);
      }

      if (pathname.startsWith('/api/products/') && method === 'PUT') {
        const id = pathname.replace('/api/products/', '');
        const body = await parseBody(req);
        const idx = db.products.findIndex(p => Number(p.id) === Number(id));
        if (idx === -1) return sendJSON(res, 404, { message: 'Product not found' });

        db.products[idx] = { ...db.products[idx], ...body, id: Number(id) };
        writeDB(db);
        return sendJSON(res, 200, db.products[idx]);
      }

      if (pathname.startsWith('/api/products/') && method === 'DELETE') {
        const id = pathname.replace('/api/products/', '');
        db.products = db.products.filter(p => Number(p.id) !== Number(id));
        writeDB(db);
        return sendJSON(res, 200, { success: true });
      }

      // --- ORDERS API ---
      if (pathname === '/api/orders' && method === 'GET') {
        return sendJSON(res, 200, db.orders);
      }

      if (pathname === '/api/orders' && method === 'POST') {
        const body = await parseBody(req);
        const newOrder = {
          id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
          customerId: body.customerId,
          customerName: body.customerName,
          customerPhone: body.customerPhone,
          customerEmail: body.customerEmail,
          itemId: body.itemId,
          itemName: body.itemName,
          size: body.size || 'Standard',
          colorName: body.colorName || '',
          quantity: Number(body.quantity) || 1,
          unitPrice: Number(body.unitPrice) || 0,
          totalPrice: Number(body.totalPrice) || 0,
          paymentMode: body.paymentMode || 'UPI',
          status: body.status || 'Pending',
          date: new Date().toISOString().split('T')[0]
        };

        const product = db.products.find(p => Number(p.id) === Number(newOrder.itemId));
        if (product && product.stock >= newOrder.quantity) {
          product.stock -= newOrder.quantity;
        }

        const customer = db.customers.find(c => Number(c.id) === Number(newOrder.customerId) || c.phone === newOrder.customerPhone);
        if (customer) {
          customer.totalSpent = (Number(customer.totalSpent) || 0) + newOrder.totalPrice;
          customer.ordersCount = (Number(customer.ordersCount) || 0) + 1;
        }

        db.orders.unshift(newOrder);
        writeDB(db);
        return sendJSON(res, 201, newOrder);
      }

      // Update Order Status
      if (pathname.startsWith('/api/orders/') && pathname.endsWith('/status') && method === 'PUT') {
        const parts = pathname.split('/');
        const id = parts[3];
        const body = await parseBody(req);
        const order = db.orders.find(o => o.id === id);
        if (!order) return sendJSON(res, 404, { message: 'Order not found' });
        order.status = body.status;
        writeDB(db);
        return sendJSON(res, 200, order);
      }

      // Admin Full Order Edit
      if (pathname.startsWith('/api/orders/') && method === 'PUT') {
        const id = pathname.replace('/api/orders/', '');
        const body = await parseBody(req);
        const order = db.orders.find(o => o.id === id);
        if (!order) return sendJSON(res, 404, { message: 'Order not found' });

        if (body.customerName) order.customerName = body.customerName;
        if (body.quantity) order.quantity = Number(body.quantity);
        if (body.totalPrice) order.totalPrice = Number(body.totalPrice);
        if (body.status) order.status = body.status;
        if (body.date) order.date = body.date;
        if (body.paymentMode) order.paymentMode = body.paymentMode;

        writeDB(db);
        return sendJSON(res, 200, order);
      }

      // Admin Order Deletion
      if (pathname.startsWith('/api/orders/') && method === 'DELETE') {
        const id = pathname.replace('/api/orders/', '');
        db.orders = db.orders.filter(o => o.id !== id);
        writeDB(db);
        return sendJSON(res, 200, { success: true });
      }

      // --- CUSTOMERS API ---
      if (pathname === '/api/customers' && method === 'GET') {
        return sendJSON(res, 200, db.customers);
      }

      if (pathname === '/api/customers' && method === 'POST') {
        const body = await parseBody(req);
        const newCustomer = {
          id: Date.now(),
          name: body.name,
          phone: body.phone,
          email: body.email || '',
          city: body.city || '',
          registeredDate: new Date().toISOString().split('T')[0],
          totalSpent: 0,
          ordersCount: 0
        };
        db.customers.unshift(newCustomer);
        writeDB(db);
        return sendJSON(res, 201, newCustomer);
      }

      // --- SUPPLIERS API ---
      if (pathname === '/api/suppliers' && method === 'GET') {
        return sendJSON(res, 200, db.suppliers);
      }

      if (pathname === '/api/suppliers' && method === 'POST') {
        const body = await parseBody(req);
        const newSupplier = {
          id: Date.now(),
          name: body.name,
          contactPerson: body.contactPerson,
          phone: body.phone,
          city: body.city || '',
          category: body.category || 'Textiles'
        };
        db.suppliers.push(newSupplier);
        writeDB(db);
        return sendJSON(res, 201, newSupplier);
      }

      if (pathname.startsWith('/api/suppliers/') && method === 'DELETE') {
        const id = pathname.replace('/api/suppliers/', '');
        db.suppliers = db.suppliers.filter(s => Number(s.id) !== Number(id));
        writeDB(db);
        return sendJSON(res, 200, { success: true });
      }

      return sendJSON(res, 404, { message: 'API Endpoint Not Found' });

    } catch (err) {
      console.error('API Error:', err);
      return sendJSON(res, 500, { success: false, message: 'Server error: ' + err.message });
    }
  }

  // ============================================================================
  // STATIC ASSETS SERVING
  // ============================================================================
  let reqPath = pathname;
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  const filePath = path.join(PUBLIC_DIR, reqPath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=UTF-8' });
        res.end(`<h2>404 Not Found</h2><p>File <code>${reqPath}</code> does not exist.</p><a href="/">Return to Store</a>`);
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${err.code}`);
      }
    } else {
      res.writeHead(200, {
        'Content-Type': contentType,
        'Access-Control-Allow-Origin': '*'
      });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` StyleCraft Atelier Backend Server Active!`);
  console.log(` URL: http://localhost:${PORT}`);
  console.log(` Administrator Accounts Initialized!`);
  console.log(`====================================================`);
});
