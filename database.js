const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(path.join(__dirname, "wholesale.db"), (err) => {
  if (err) console.error("Database connection error:", err.message);
  else console.log("Connected to SQLite database.");
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    stock INTEGER NOT NULL,
    description TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    shop_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    items TEXT NOT NULL,
    total REAL NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.get("SELECT COUNT(*) AS count FROM products", (err, row) => {
    if (!err && row.count === 0) {
      const stmt = db.prepare(
        "INSERT INTO products (name, category, price, stock, description) VALUES (?, ?, ?, ?, ?)"
      );
      [
        ["EURO Choco Bites", "Chocolates", 250, 40, "Chocolate-coated bites. Sample catalogue pack; confirm actual pack size and price before selling."],
        ["EURO Fruit Pops", "Candies", 120, 60, "Assorted fruit-flavour lollipops. Sample catalogue pack."],
        ["EURO Cream Biscuits", "Biscuits", 90, 50, "Rich and creamy biscuit pack. Sample catalogue pack."],
        ["EURO Choco Wafer", "Wafers", 150, 35, "Crispy chocolate wafer layers. Sample catalogue pack."],
        ["EURO Jelly Gems", "Candies", 180, 30, "Assorted fruity jelly sweets. Sample catalogue pack."],
        ["EURO Milk Toffees", "Candies", 100, 45, "Rich milk-flavour toffees. Sample catalogue pack."]
      ].forEach(item => stmt.run(item));
      stmt.finalize();
    }
  });
});

module.exports = db;