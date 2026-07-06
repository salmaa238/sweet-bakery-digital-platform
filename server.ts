/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { createServer as createViteServer } from 'vite';
import { readDB, writeDB } from './src/db_server.js';
import { Product, Order, Reservation, CustomOrder, User, PaymentMethod } from './src/types.js';

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'sweet_bakery_secret_key_123';

app.use(express.json());

// Serve generated images directory statically
app.use('/src/assets/images', express.static(path.join(process.cwd(), 'src/assets/images')));

// JWT authentication middleware
function authenticateJWT(req: any, res: any, next: any) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    jwt.verify(token, JWT_SECRET, (err: any, decoded: any) => {
      if (err) {
        return res.status(403).json({ error: 'Invalid or expired token' });
      }
      req.user = decoded;
      next();
    });
  } else {
    // Optional Auth: if no token, proceed but req.user is undefined
    next();
  }
}

// Strict Admin middleware
function requireAdmin(req: any, res: any, next: any) {
  authenticateJWT(req, res, () => {
    if (req.user && req.user.isAdmin) {
      next();
    } else {
      res.status(403).json({ error: 'Admin privileges required' });
    }
  });
}

// Helper: Generate Token
function generateToken(user: User): string {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email, isAdmin: user.isAdmin },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// ==========================================
// API ROUTES
// ==========================================

// --- Auth Endpoints ---

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const db = readDB();
  const normalizedEmail = email.toLowerCase().trim();
  const userExists = db.users.find(u => u.email === normalizedEmail);

  if (userExists) {
    return res.status(400).json({ error: 'Email already registered' });
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const newUser: User = {
    id: 'user-' + Date.now(),
    name,
    email: normalizedEmail,
    passwordHash,
    isAdmin: false
  };

  db.users.push(newUser);
  writeDB(db);

  const token = generateToken(newUser);
  res.status(201).json({
    token,
    user: { id: newUser.id, name: newUser.name, email: newUser.email, isAdmin: false }
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const db = readDB();
  const normalizedEmail = email.toLowerCase().trim();
  const user = db.users.find(u => u.email === normalizedEmail);

  if (!user || !user.passwordHash || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(400).json({ error: 'Invalid email or password' });
  }

  const token = generateToken(user);
  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email, isAdmin: user.isAdmin }
  });
});

app.get('/api/auth/me', authenticateJWT, (req: any, res) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  res.json({ user: req.user });
});

// --- Menu/Products Endpoints ---

app.get('/api/menu', (req, res) => {
  const db = readDB();
  res.json(db.products);
});

// Admin-only operations for Menu
app.post('/api/menu', requireAdmin, (req, res) => {
  const { name, description, price, category, image, inStock, popular } = req.body;
  if (!name || !price || !category || !image) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const db = readDB();
  const newProduct: Product = {
    id: 'prod-' + Date.now(),
    name,
    description: description || { ar: '', en: '' },
    price: Number(price),
    category,
    image,
    inStock: inStock !== undefined ? inStock : true,
    popular: popular || false
  };

  db.products.push(newProduct);
  writeDB(db);
  res.status(201).json(newProduct);
});

app.put('/api/menu/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const productIndex = db.products.findIndex(p => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const updatedProduct = {
    ...db.products[productIndex],
    ...req.body,
    id // keep original ID
  };

  db.products[productIndex] = updatedProduct;
  writeDB(db);
  res.json(updatedProduct);
});

app.delete('/api/menu/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const filteredProducts = db.products.filter(p => p.id !== id);

  if (filteredProducts.length === db.products.length) {
    return res.status(404).json({ error: 'Product not found' });
  }

  db.products = filteredProducts;
  writeDB(db);
  res.json({ success: true, message: 'Product deleted' });
});

// --- Order Endpoints (Online Ordering) ---

app.post('/api/orders', authenticateJWT, (req: any, res) => {
  const { name, phone, address, city, items, paymentMethod, paymentDetails, notes } = req.body;

  if (!name || !phone || !address || !items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Missing required order details' });
  }

  const db = readDB();

  // Map and calculate exact prices from database to prevent clients from tempering with prices
  const orderItems = items.map((item: any) => {
    const product = db.products.find(p => p.id === item.productId);
    if (!product) {
      throw new Error(`Product ${item.productId} not found`);
    }
    return {
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: Math.max(1, Number(item.quantity))
    };
  });

  const totalPrice = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const userEmail = req.user ? req.user.email : 'guest@sweetbakery.com';

  const newOrder: Order = {
    id: 'ord-' + Math.floor(100000 + Math.random() * 900000), // friendly 6 digit order number
    userEmail,
    name,
    phone,
    address,
    city: city || 'Cairo',
    items: orderItems,
    totalPrice,
    paymentMethod: paymentMethod as PaymentMethod,
    paymentDetails: paymentDetails || '',
    status: 'Pending',
    notes: notes || '',
    createdAt: new Date().toISOString()
  };

  db.orders.push(newOrder);
  writeDB(db);
  res.status(201).json(newOrder);
});

app.get('/api/orders', authenticateJWT, (req: any, res) => {
  const db = readDB();
  if (req.user && req.user.isAdmin) {
    // Admin sees all
    return res.json(db.orders);
  } else if (req.user) {
    // Logged in user sees theirs
    const userOrders = db.orders.filter(o => o.userEmail === req.user.email);
    return res.json(userOrders);
  } else {
    return res.status(401).json({ error: 'Unauthorized' });
  }
});

app.put('/api/orders/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: 'Status is required' });
  }

  const db = readDB();
  const orderIndex = db.orders.findIndex(o => o.id === id);

  if (orderIndex === -1) {
    return res.status(404).json({ error: 'Order not found' });
  }

  db.orders[orderIndex].status = status;
  writeDB(db);
  res.json(db.orders[orderIndex]);
});

// --- Table Reservation Endpoints ---

app.post('/api/reservations', authenticateJWT, (req: any, res) => {
  const { name, phone, date, time, guests, notes } = req.body;

  if (!name || !phone || !date || !time || !guests) {
    return res.status(400).json({ error: 'Missing reservation details' });
  }

  const db = readDB();
  const userEmail = req.user ? req.user.email : 'guest@sweetbakery.com';

  const newReservation: Reservation = {
    id: 'res-' + Math.floor(1000 + Math.random() * 9000),
    userEmail,
    name,
    phone,
    date,
    time,
    guests: Number(guests),
    status: 'Pending',
    notes: notes || '',
    createdAt: new Date().toISOString()
  };

  db.reservations.push(newReservation);
  writeDB(db);
  res.status(201).json(newReservation);
});

app.get('/api/reservations', authenticateJWT, (req: any, res) => {
  const db = readDB();
  if (req.user && req.user.isAdmin) {
    return res.json(db.reservations);
  } else if (req.user) {
    const userReservations = db.reservations.filter(r => r.userEmail === req.user.email);
    return res.json(userReservations);
  } else {
    return res.status(401).json({ error: 'Unauthorized' });
  }
});

app.put('/api/reservations/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: 'Status is required' });
  }

  const db = readDB();
  const resIndex = db.reservations.findIndex(r => r.id === id);

  if (resIndex === -1) {
    return res.status(404).json({ error: 'Reservation not found' });
  }

  db.reservations[resIndex].status = status;
  writeDB(db);
  res.json(db.reservations[resIndex]);
});

// --- Custom Orders Endpoints ---

app.post('/api/custom-orders', authenticateJWT, (req: any, res) => {
  const { name, phone, cakeType, size, flavor, textOnCake, deliveryDate, description } = req.body;

  if (!name || !phone || !cakeType || !size || !flavor || !deliveryDate || !description) {
    return res.status(400).json({ error: 'Missing custom order details' });
  }

  const db = readDB();
  const userEmail = req.user ? req.user.email : 'guest@sweetbakery.com';

  const newCustomOrder: CustomOrder = {
    id: 'cust-' + Math.floor(1000 + Math.random() * 9000),
    userEmail,
    name,
    phone,
    cakeType,
    size,
    flavor,
    textOnCake: textOnCake || '',
    deliveryDate,
    description,
    estimatedPrice: 0, // Admin will set this during review
    status: 'Pending',
    createdAt: new Date().toISOString()
  };

  db.customOrders.push(newCustomOrder);
  writeDB(db);
  res.status(201).json(newCustomOrder);
});

app.get('/api/custom-orders', authenticateJWT, (req: any, res) => {
  const db = readDB();
  if (req.user && req.user.isAdmin) {
    return res.json(db.customOrders);
  } else if (req.user) {
    const userCustomOrders = db.customOrders.filter(co => co.userEmail === req.user.email);
    return res.json(userCustomOrders);
  } else {
    return res.status(401).json({ error: 'Unauthorized' });
  }
});

app.put('/api/custom-orders/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const { status, estimatedPrice, notes } = req.body;

  const db = readDB();
  const customIndex = db.customOrders.findIndex(co => co.id === id);

  if (customIndex === -1) {
    return res.status(404).json({ error: 'Custom order not found' });
  }

  if (status !== undefined) db.customOrders[customIndex].status = status;
  if (estimatedPrice !== undefined) db.customOrders[customIndex].estimatedPrice = Number(estimatedPrice);
  if (notes !== undefined) db.customOrders[customIndex].notes = notes;

  writeDB(db);
  res.json(db.customOrders[customIndex]);
});

// --- Admin Stats ---

app.get('/api/admin/stats', requireAdmin, (req, res) => {
  const db = readDB();

  // Only calculate revenue from completed / non-cancelled orders
  const validOrders = db.orders.filter(o => o.status !== 'Cancelled');
  const totalRevenue = validOrders.reduce((sum, o) => sum + o.totalPrice, 0);

  // Status breakdowns
  const pendingOrdersCount = db.orders.filter(o => o.status === 'Pending').length;
  const pendingReservationsCount = db.reservations.filter(r => r.status === 'Pending').length;
  const pendingCustomOrdersCount = db.customOrders.filter(co => co.status === 'Pending').length;

  // Category sales counters
  const categorySales: Record<string, number> = {
    bread_pastries: 0,
    cakes: 0,
    drinks: 0,
    cookies: 0
  };

  db.orders.forEach(order => {
    order.items.forEach(item => {
      const prod = db.products.find(p => p.id === item.productId);
      if (prod) {
        categorySales[prod.category] = (categorySales[prod.category] || 0) + item.quantity;
      }
    });
  });

  res.json({
    totalRevenue,
    totalOrders: db.orders.length,
    pendingOrdersCount,
    totalReservations: db.reservations.length,
    pendingReservationsCount,
    totalCustomOrders: db.customOrders.length,
    pendingCustomOrdersCount,
    categorySales
  });
});

// ==========================================
// VITE MIDDLEWARE & STATIC SERVING
// ==========================================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sweet Bakery server running on port ${PORT}`);
  });
}

startServer();
