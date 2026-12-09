const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const loginModal = document.getElementById("loginModal");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  document.getElementById("toastMessage").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function closeOverlay() {
  sidebar.classList.remove("open");
  loginModal.classList.remove("show");
  loginModal.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
}

function openLogin() {
  sidebar.classList.remove("open");
  loginModal.classList.add("show");
  loginModal.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
  document.getElementById("emailInput").focus();
}

document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.add("open");
  overlay.classList.add("show");
});
overlay.addEventListener("click", closeOverlay);
document.getElementById("loginOpen").addEventListener("click", openLogin);
document.getElementById("loginOpenTop").addEventListener("click", openLogin);
document.getElementById("loginClose").addEventListener("click", closeOverlay);
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.getElementById("globalSearch").focus();
  }
  if (event.key === "Escape") closeOverlay();
});

// Navigasi halaman demo: tandai bagian menu yang sedang dipilih.
document.querySelectorAll(".nav-item[data-page]").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item[data-page]").forEach((link) => link.classList.remove("active"));
    item.classList.add("active");
    sidebar.classList.remove("open");
    if (!loginModal.classList.contains("show")) overlay.classList.remove("show");
  });
});

// Tema terang/gelap.
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  showToast(document.body.classList.contains("dark") ? "Tampilan malam diaktifkan 🌙" : "Tampilan terang diaktifkan ☀️");
});

document.getElementById("notificationBtn").addEventListener("click", () => {
  showToast("Ada cerita kuliner baru untuk dijelajahi! 🍲");
});

// Pencarian hidangan berdasarkan nama, bahan, daerah, atau kategori.
const searchInput = document.getElementById("globalSearch");
const foodCards = [...document.querySelectorAll(".food-card")];
let activeFilter = "all";
function filterFoods() {
  const term = searchInput.value.trim().toLocaleLowerCase("id");
  let visibleCount = 0;
  foodCards.forEach((card) => {
    const matchesText = card.dataset.search.toLocaleLowerCase("id").includes(term)
      || card.textContent.toLocaleLowerCase("id").includes(term);
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const visible = matchesText && matchesCategory;
    card.hidden = !visible;
    if (visible) visibleCount++;
  });
  document.getElementById("emptyState").hidden = visibleCount > 0;
}
searchInput.addEventListener("input", filterFoods);
document.querySelectorAll(".category-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".category-chip").forEach((button) => button.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    filterFoods();
  });
});

// Simpan resep favorit (status tersimpan hanya di sesi halaman ini).
document.querySelectorAll(".save-button").forEach((button) => {
  button.addEventListener("click", () => {
    const saved = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(saved));
    button.textContent = saved ? "♥" : "♡";
    const count = document.getElementById("savedCount");
    count.textContent = Number(count.textContent) + (saved ? 1 : -1);
    const foodName = button.closest(".food-card").querySelector("h3").textContent;
    showToast(saved ? `${foodName} ditambahkan ke favorit ♥` : `${foodName} dihapus dari favorit`);
  });
});

document.querySelectorAll(".detail-button").forEach((button) => {
  button.addEventListener("click", () => showToast(`Kisah ${button.dataset.food} segera hadir di ensiklopedia!`));
});

document.getElementById("passwordToggle").addEventListener("click", (event) => {
  const password = document.getElementById("passwordInput");
  const visible = password.type === "text";
  password.type = visible ? "password" : "text";
  event.currentTarget.textContent = visible ? "Lihat" : "Sembunyi";
  event.currentTarget.setAttribute("aria-label", visible ? "Tampilkan kata sandi" : "Sembunyikan kata sandi");
});

// Form sengaja hanya simulasi antarmuka; tidak ada autentikasi atau akun demo.
document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  closeOverlay();
  event.currentTarget.reset();
  showToast("Ini hanya demo tampilan login—dashboard tetap bisa dilihat. 🍃");
});
document.getElementById("forgotPassword").addEventListener("click", () => {
  showToast("Fitur pemulihan akun belum diaktifkan pada demo ini.");
});
