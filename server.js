const express = require("express");
const path = require("path");
const crypto = require("crypto");
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;
const OWNER_USERNAME = process.env.OWNER_USERNAME || "Sanskruti Tale";
// Default local-demo password hash. Set OWNER_PASSWORD_HASH and OWNER_PASSWORD_SALT
// as environment variables before deploying publicly.
const OWNER_PASSWORD_SALT = process.env.OWNER_PASSWORD_SALT || "de15e3b40755c71e675c16d42ef7d81e";
const OWNER_PASSWORD_HASH = process.env.OWNER_PASSWORD_HASH || "9e9590ff41b459d293e17a973a020b2f3056c30ab5fccb37cd7b3405504a841e4b92ea436ad0a56d64aeed0dc3e0308eeb102560d1dfe62a21a3447f72558393";
const sessions = new Map();
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

app.use(express.json({ limit: "100kb" }));
app.use(express.static(path.join(__dirname, "public")));

function passwordMatches(password) {
  const candidate = crypto.scryptSync(String(password), Buffer.from(OWNER_PASSWORD_SALT, "hex"), 64);
  const expected = Buffer.from(OWNER_PASSWORD_HASH, "hex");
  return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected);
}

function requireOwner(req, res, next) {
  const token = req.cookiesToken || (req.headers.cookie || "").split(";").map(v => v.trim()).find(v => v.startsWith("tale_owner_session="))?.slice("tale_owner_session=".length);
  const session = token && sessions.get(token);
  if (!session || session.expiresAt < Date.now()) {
    if (token) sessions.delete(token);
    return res.status(401).json({ error: "Owner login required." });
  }
  session.expiresAt = Date.now() + SESSION_TTL_MS;
  next();
}

app.get("/owner-login", (req, res) => res.sendFile(path.join(__dirname, "public", "owner-login.html")));
app.get("/owner", (req, res) => {
  const token = (req.headers.cookie || "").split(";").map(v => v.trim()).find(v => v.startsWith("tale_owner_session="))?.slice("tale_owner_session=".length);
  const session = token && sessions.get(token);
  if (!session || session.expiresAt < Date.now()) return res.redirect("/owner-login");
  res.sendFile(path.join(__dirname, "owner.html"));
});

app.post("/api/owner/login", (req, res) => {
  const { username, password } = req.body || {};
  const usernameOk = typeof username === "string" && username.trim().toLowerCase() === OWNER_USERNAME.toLowerCase();
  if (!usernameOk || typeof password !== "string" || !passwordMatches(password)) {
    return res.status(401).json({ error: "Incorrect username or password." });
  }
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, { expiresAt: Date.now() + SESSION_TTL_MS });
  res.setHeader("Set-Cookie", `tale_owner_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL_MS / 1000}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);
  res.json({ message: "Login successful." });
});

app.post("/api/owner/logout", requireOwner, (req, res) => {
  const token = (req.headers.cookie || "").split(";").map(v => v.trim()).find(v => v.startsWith("tale_owner_session="))?.slice("tale_owner_session=".length);
  if (token) sessions.delete(token);
  res.setHeader("Set-Cookie", "tale_owner_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0");
  res.json({ message: "Logged out." });
});

// Public catalogue: customers can read products.
app.get("/api/products", (req, res) => {
  db.all("SELECT * FROM products ORDER BY id DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: "Could not load products." });
    res.json(rows);
  });
});

// Owner-only product management.
app.post("/api/products", requireOwner, (req, res) => {
  const { name, category, price, stock, description } = req.body;
  if (!name || !category || !Number.isFinite(Number(price)) || Number(price) <= 0 || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
    return res.status(400).json({ error: "Enter valid product details." });
  }
  db.run("INSERT INTO products (name, category, price, stock, description) VALUES (?, ?, ?, ?, ?)",
    [name.trim(), category.trim(), Number(price), Number(stock), description || ""], function (err) {
      if (err) return res.status(500).json({ error: "Could not add product." });
      res.status(201).json({ message: "Product added successfully.", id: this.lastID });
    });
});

app.put("/api/products/:id", requireOwner, (req, res) => {
  const { name, category, price, stock, description } = req.body;
  if (!name || !category || !Number.isFinite(Number(price)) || Number(price) <= 0 || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
    return res.status(400).json({ error: "Enter valid product details." });
  }
  db.run("UPDATE products SET name=?, category=?, price=?, stock=?, description=? WHERE id=?",
    [name.trim(), category.trim(), Number(price), Number(stock), description || "", req.params.id], function (err) {
      if (err) return res.status(500).json({ error: "Could not update product." });
      if (!this.changes) return res.status(404).json({ error: "Product not found." });
      res.json({ message: "Product updated successfully." });
    });
});

app.delete("/api/products/:id", requireOwner, (req, res) => {
  db.run("DELETE FROM products WHERE id=?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: "Could not delete product." });
    if (!this.changes) return res.status(404).json({ error: "Product not found." });
    res.json({ message: "Product deleted successfully." });
  });
});

// Customers can place orders; only the owner can read the order list.
app.post("/api/orders", (req, res) => {
  const { customerName, shopName, phone, items, total } = req.body;
  if (!customerName || !shopName || !/^\d{10}$/.test(String(phone || "")) || !Array.isArray(items) || !items.length) {
    return res.status(400).json({ error: "Please complete customer details and add items." });
  }
  const safeItems = items.map(item => ({ id: Number(item.id), name: String(item.name || ""), price: Number(item.price), quantity: Number(item.quantity) }));
  if (safeItems.some(i => !Number.isInteger(i.id) || !i.name || !Number.isFinite(i.price) || i.price < 0 || !Number.isInteger(i.quantity) || i.quantity < 1)) {
    return res.status(400).json({ error: "Order contains invalid items." });
  }
  const computedTotal = safeItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  db.run("INSERT INTO orders (customer_name, shop_name, phone, items, total) VALUES (?, ?, ?, ?, ?)",
    [String(customerName).trim(), String(shopName).trim(), String(phone), JSON.stringify(safeItems), computedTotal], function (err) {
      if (err) return res.status(500).json({ error: "Could not place order." });
      res.status(201).json({ message: "Order placed successfully!", orderId: this.lastID });
    });
});

app.get("/api/orders", requireOwner, (req, res) => {
  db.all("SELECT * FROM orders ORDER BY id DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: "Could not load orders." });
    res.json(rows.map(row => ({ ...row, items: JSON.parse(row.items) })));
  });
});

app.listen(PORT, () => console.log(`EURO B2B Wholesale is running at http://localhost:${PORT}`));
