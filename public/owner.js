let products = [];
const adminProductList = document.getElementById("adminProductList");
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch])); }
async function api(url, options={}) {
  const response = await fetch(url, { ...options, headers: { ...(options.headers || {}), ...(options.body ? {"Content-Type":"application/json"} : {}) } });
  if (response.status === 401) { window.location.href = "/owner-login"; throw new Error("Please sign in again."); }
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed.");
  return data;
}
async function loadProducts() {
  products = await api("/api/products");
  adminProductList.innerHTML = products.map(p => `<div class="admin-row"><span><strong>${escapeHTML(p.name)}</strong> — ₹${Number(p.price).toFixed(2)} · Stock ${p.stock}</span><span><button type="button" data-edit="${p.id}">Edit</button> <button type="button" data-delete="${p.id}">Delete</button></span></div>`).join("") || "No products found.";
}
adminProductList.addEventListener("click", async event => {
  const editId = event.target.dataset.edit, deleteId = event.target.dataset.delete;
  if (editId) { const p=products.find(x=>x.id===Number(editId)); if(!p)return; document.getElementById("productId").value=p.id; document.getElementById("productName").value=p.name; document.getElementById("productCategory").value=p.category; document.getElementById("productPrice").value=p.price; document.getElementById("productStock").value=p.stock; document.getElementById("productDescription").value=p.description||""; window.scrollTo({top:300,behavior:"smooth"}); }
  if (deleteId && confirm("Delete this product?")) { try { await api(`/api/products/${deleteId}`,{method:"DELETE"}); await loadProducts(); } catch(e){ alert(e.message); } }
});
document.getElementById("productForm").addEventListener("submit", async event => {
  event.preventDefault(); const id=document.getElementById("productId").value;
  const data={name:document.getElementById("productName").value.trim(),category:document.getElementById("productCategory").value.trim(),price:Number(document.getElementById("productPrice").value),stock:Number(document.getElementById("productStock").value),description:document.getElementById("productDescription").value.trim()};
  try { const result=await api(id?`/api/products/${id}`:"/api/products",{method:id?"PUT":"POST",body:JSON.stringify(data)}); document.getElementById("productMessage").textContent=result.message; event.currentTarget.reset(); document.getElementById("productId").value=""; await loadProducts(); } catch(e){document.getElementById("productMessage").textContent=e.message;}
});
document.getElementById("cancelEdit").addEventListener("click",()=>{document.getElementById("productForm").reset();document.getElementById("productId").value="";document.getElementById("productMessage").textContent="";});
document.getElementById("loadOrders").addEventListener("click", async()=>{
  try { const orders=await api("/api/orders"); document.getElementById("ordersList").innerHTML=orders.map(o=>`<div class="admin-row"><span><strong>Order #${o.id}</strong> — ${escapeHTML(o.customer_name)} (${escapeHTML(o.shop_name)})<br><small>${escapeHTML(o.phone)} · ${o.items.map(i=>`${escapeHTML(i.name)} × ${i.quantity}`).join(", ")}</small></span><strong>₹${Number(o.total).toFixed(2)}</strong></div>`).join("") || "No orders yet."; } catch(e){document.getElementById("ordersList").textContent=e.message;}
});
document.getElementById("logoutBtn").addEventListener("click",async()=>{try{await api("/api/owner/logout",{method:"POST"});}finally{window.location.href="/owner-login";}});
loadProducts().catch(e=>{document.body.innerHTML="<p>Owner session expired. <a href='/owner-login'>Sign in</a></p>";});