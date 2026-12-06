document.getElementById("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const response = await fetch("/api/owner/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: form.get("username"), password: form.get("password") }) });
  const result = await response.json();
  if (response.ok) window.location.href = "/owner";
  else document.getElementById("loginMessage").textContent = result.error || "Login failed.";
});