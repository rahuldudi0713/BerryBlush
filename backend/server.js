import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "./db.js";

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "berryblush_secret_2026";

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// ─── AUTH MIDDLEWARE ────────────────────────────────────────────────
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

// ─── AUTH ROUTES ────────────────────────────────────────────────────
app.post("/api/auth/register", (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ error: "Name, email and password are required" });
  try {
    const hash = bcrypt.hashSync(password, 10);
    const stmt = db.prepare("INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)");
    const result = stmt.run(name, email, hash, phone || null);
    const token = jwt.sign({ id: result.lastInsertRowid, email, name }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: result.lastInsertRowid, name, email } });
  } catch (e) {
    if (e.message.includes("UNIQUE")) return res.status(409).json({ error: "Email already registered" });
    res.status(500).json({ error: "Registration failed" });
  }
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user || !bcrypt.compareSync(password, user.password))
    return res.status(401).json({ error: "Invalid credentials" });
  const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

app.get("/api/auth/me", auth, (req, res) => {
  const user = db.prepare("SELECT id, name, email, phone, address, created_at FROM users WHERE id = ?").get(req.user.id);
  res.json(user);
});

app.put("/api/auth/me", auth, (req, res) => {
  const { name, phone, address } = req.body;
  db.prepare("UPDATE users SET name = ?, phone = ?, address = ? WHERE id = ?").run(name, phone, address, req.user.id);
  res.json({ success: true });
});

// ─── PRODUCTS ROUTES ────────────────────────────────────────────────
app.get("/api/products", (req, res) => {
  const { category, search, limit = 50, offset = 0 } = req.query;
  let query = "SELECT * FROM products WHERE in_stock = 1";
  const params = [];
  if (category && category !== "all") { query += " AND category = ?"; params.push(category); }
  if (search) { query += " AND name LIKE ?"; params.push(`%${search}%`); }
  query += " LIMIT ? OFFSET ?";
  params.push(Number(limit), Number(offset));
  const products = db.prepare(query).all(...params);
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const product = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// ─── ORDERS ROUTES ──────────────────────────────────────────────────
app.post("/api/orders", (req, res) => {
  const { name, email, phone, address, city, state, pincode, payMethod, items, total } = req.body;
  if (!name || !items?.length || !total)
    return res.status(400).json({ error: "Missing required order fields" });

  const insertOrder = db.prepare(`
    INSERT INTO orders (customer_name, user_email, phone, address, city, state, pincode, pay_method, total)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insertItem = db.prepare(`
    INSERT INTO order_items (order_id, product_id, product_name, price, quantity)
    VALUES (?, ?, ?, ?, ?)
  `);

  const placeOrder = db.transaction(() => {
    const result = insertOrder.run(name, email || null, phone || null, address || null, city || null, state || null, pincode || null, payMethod || "cod", total);
    const orderId = result.lastInsertRowid;
    for (const item of items) {
      insertItem.run(orderId, item.id, item.name, item.price, item.qty || 1);
    }
    return orderId;
  });

  try {
    const orderId = placeOrder();
    res.json({ success: true, orderId, message: "Order placed successfully!" });
  } catch (e) {
    res.status(500).json({ error: "Failed to place order" });
  }
});

app.get("/api/orders", auth, (req, res) => {
  const orders = db.prepare("SELECT * FROM orders WHERE user_email = ? ORDER BY created_at DESC").all(req.user.email);
  const withItems = orders.map(order => ({
    ...order,
    items: db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(order.id),
  }));
  res.json(withItems);
});

app.get("/api/orders/:id", auth, (req, res) => {
  const order = db.prepare("SELECT * FROM orders WHERE id = ? AND user_email = ?").get(req.params.id, req.user.email);
  if (!order) return res.status(404).json({ error: "Order not found" });
  order.items = db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(order.id);
  res.json(order);
});

// ─── CONTACT ROUTE ──────────────────────────────────────────────────
app.post("/api/contact", (req, res) => {
  const { firstName, lastName, email, message } = req.body;
  if (!email || !message) return res.status(400).json({ error: "Email and message are required" });
  db.prepare("INSERT INTO contacts (first_name, last_name, email, message) VALUES (?, ?, ?, ?)").run(firstName, lastName, email, message);
  res.json({ success: true, message: "Message received! We'll get back to you soon." });
});

// ─── NEWSLETTER ROUTE ────────────────────────────────────────────────
app.post("/api/newsletter", (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required" });
  try {
    db.prepare("INSERT INTO newsletter (email) VALUES (?)").run(email);
    res.json({ success: true });
  } catch {
    res.status(409).json({ error: "Already subscribed" });
  }
});

// ─── HEALTH CHECK ────────────────────────────────────────────────────
app.get("/api/health", (req, res) => res.json({ status: "ok", service: "Berry Blush API" }));

app.listen(PORT, () => console.log(`🍓 Berry Blush backend running on http://localhost:${PORT}`));
