const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const menuToggle = document.getElementById("menuToggle");
const loginModal = document.getElementById("loginModal");
const toast = document.getElementById("toast");

function showToast(message) {
  document.getElementById("toastMessage").textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function closeMobileMenu() {
  sidebar.classList.remove("open");
  if (!loginModal.classList.contains("show")) overlay.classList.remove("show");
}

menuToggle.addEventListener("click", () => {
  sidebar.classList.add("open");
  overlay.classList.add("show");
});
overlay.addEventListener("click", () => {
  closeMobileMenu();
  loginModal.classList.remove("show");
  overlay.classList.remove("show");
});

document.querySelectorAll(".nav-item[data-page]").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
    const page = item.dataset.page;
    document.getElementById("pageTitle").innerHTML = page === "Overview"
      ? "Good morning, Rizky! <span>👋</span>"
      : `${page} <span>📊</span>`;
    closeMobileMenu();
  });
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  showToast(document.body.classList.contains("dark") ? "Tema gelap diaktifkan" : "Tema terang diaktifkan");
});

document.getElementById("notificationBtn").addEventListener("click", () => {
  showToast("Anda memiliki 4 notifikasi baru");
});

document.getElementById("downloadBtn").addEventListener("click", () => {
  const csv = "Metric,Value\nRevenue,84254\nCustomers,12640\nOrders,5420\nAvg Order Value,156.20";
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "nexus-report.csv";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Laporan berhasil diunduh");
});

document.getElementById("viewAllBtn").addEventListener("click", () => showToast("Semua pesanan akan ditampilkan"));

const searchInput = document.getElementById("globalSearch");
searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLower.trim();
  document.querySelectorAll("#ordersTable tr").forEach((row) => {
    row.style.display = row.textContent.toLowerCase().includes(term) ? "" : "none";
  });
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();Default();
    searchInput.focus();
  }
  if (event.key === "Escape") {
    loginModal.classList.remove("show");
    overlay.classList.remove("show");
    closeMobileMenu();
  }
});

function openLogin() {
  loginModal.classList.add("show");
  overlay.classList.add("show");
}
document.getElementBy("logoutBtn").addEventListener("click", openLogin);
document.getElementById("loginClose").addEventListener("click", () => {
  loginModal.classList.remove("show");
  overlay.classList.remove("show");
});
document.getElementById("passwordToggle").addEventListener("click", (event) => {
  const password = document.getElementById("passwordInput");
  const visible = password.type === "text";
  password.type = visible ? "password" : "text";
  event.currentTarget.textContent = visible ? "Lihat" : "Sembunyi";
});
document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  loginModal.classList.remove("show");
  overlay.classList.remove("show");
  showToast("Berhasil masuk ke dashboard");
});

const yearlyValues = [58, 68, 54, 76, 62, 83, 72, 88, 69, 92, 78, 96];
const monthlyValues = [42, 55, 48, 70, 64, 78];
function renderChart(values) {
  const bars = document.getElementById("bars");
  bars.innerHTML = "";
  values.forEach((value, index) => {
    const group = document.createElement("div");
    group.className = "bar-group";
    const bar = document.createElement("div");
    bar.className = `bar${index === values.length - 1 ? " highlight" : ""}`;
    bar.style.height = `${value}%`;
    bar.title = `${value}%`;
    const label = document.createElement("span");
    label.className = "bar-label";
    label.style.left = "50%";
    label.textContent = document.getElementById("chartPeriod").value === "year"
      ? ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][index]
      : ["W1","W2","W3","W4","W5","W6"][index];
    group.append(bar, label);
    bars.appendChild(group);
  });
}
renderChart(yearlyValues);
document.getElementById("chartPeriod").addEventListener("change", (event) => {
  renderChart(event.target.value === "year" ? yearlyValues : monthlyValues);
});
