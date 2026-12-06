let products = [];
let cart = [];

const productList = document.getElementById("productList");

async function loadProducts() {
  const response = await fetch("/api/products");
  products = await response.json();
  renderProducts(products);
}

function iconFor(category) {
  const c = category.toLowerCase();
  if (c.includes("choc")) return "🍫";
  if (c.includes("candy")) return "🍬";
  if (c.includes("biscuit")) return "🍪";
  if (c.includes("wafer")) return "🧇";
  return "🍭";
}

function imageFor(product) {
  const name = product.name.toLowerCase();
  if (name.includes("choco bites")) return "images/choco-bites.jpg";
  if (name.includes("fruit pops")) return "images/fruit-pops.jpg";
  if (name.includes("cream biscuits")) return "images/cream-biscuits.jpg";
  if (name.includes("choco wafer")) return "images/choco-wafer.jpg";
  if (name.includes("jelly gems")) return "images/jelly-gems.jpg";
  if (name.includes("milk toffees")) return "images/milk-toffees.jpg";
  return "";
}

function renderProducts(items) {
  productList.innerHTML = items.length ? items.map(p => `
    <article class="product-card">
      ${imageFor(p) ? `<img class="product-image" src="${imageFor(p)}" alt="${escapeHTML(p.name)} product pack" loading="lazy">` : `<div class="product-icon">${iconFor(p.category)}</div>`}
      <h3>${escapeHTML(p.name)}</h3>
      <p>${escapeHTML(p.category)} · Stock: ${p.stock}</p>
      <p>${escapeHTML(p.description || "")}</p>
      <div class="price">₹${Number(p.price).toFixed(2)}</div>
      <button class="primary-btn" onclick="addToCart(${p.id})">Add to Cart</button>
    </article>`).join("") : "<p>No products found.</p>";
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[ch]));
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity++;
  else cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
  renderCart();
}

function changeQuantity(id, change) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(p => p.id !== id);
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = cart.length ? cart.map(item => `
    <div class="cart-row">
      <span>${escapeHTML(item.name)} × ${item.quantity}</span>
      <span><button onclick="changeQuantity(${item.id},-1)">−</button>
      <button onclick="changeQuantity(${item.id},1)">+</button></span>
    </div>`).join("") : "Your cart is empty.";
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartTotal").textContent = total.toFixed(2);
}

document.getElementById("searchInput").addEventListener("input", e => {
  const term = e.target.value.toLowerCase();
  renderProducts(products.filter(p =>
    p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)
  ));
});

document.getElementById("orderForm").addEventListener("submit", async e => {
  e.preventDefault();
  if (!cart.length) return alert("Please add at least one product to your cart.");
  const form = new FormData(e.target);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = {
    customerName: form.get("customerName"),
    shopName: form.get("shopName"),
    phone: form.get("phone"),
    items: cart,
    total
  };
  const response = await fetch("/api/orders", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order)
  });
  const result = await response.json();
  const message = document.getElementById("orderMessage");
  message.textContent = response.ok ? `${result.message} Order ID: ${result.orderId}` : result.error;
  if (response.ok) { cart = []; renderCart(); e.target.reset(); }
});


loadProducts();
renderCart();