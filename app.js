const app = document.querySelector("#app");
const toast = document.querySelector("#toast");

const reports = [
  { id: "LP-2026-001", title: "Kipas angin rusak", location: "Ruang XII IPA 2", category: "Elektronik", status: "waiting", date: "20 Des 2026" },
  { id: "LP-2026-002", title: "Lampu mati", location: "Kelas X IPS 1", category: "Listrik", status: "process", date: "19 Des 2026" },
  { id: "LP-2026-003", title: "Kursi patah", location: "Ruang XI IPA 1", category: "Mebel", status: "done", date: "18 Des 2026" },
  { id: "LP-2026-004", title: "WiFi tidak terhubung", location: "Laboratorium Komputer", category: "Jaringan", status: "process", date: "17 Des 2026" }
];

const statusLabel = { waiting: "Menunggu", process: "Diproses", done: "Selesai" };
const statusIcon = { waiting: "◷", process: "↻", done: "✓" };
const categoryIcon = { Elektronik: "♬", Listrik: "⚡", Mebel: "▦", Jaringan: "⌁", Sanitasi: "◫" };

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function loginPage() {
  app.innerHTML = `
    <main class="login-page">
      <section class="brand-panel">
        <div class="brand"><span class="brand-mark">S</span><span>SARPRAS SMKS PELAYARAN 1 CIASEM</span></div>
        <div class="brand-copy">
          <h1>Sistem Pelaporan<br>Fasilitas Sekolah</h1>
          <p>Laporkan kerusakan fasilitas sekolah dengan cepat, mudah, dan transparan.</p>
        </div>
        <div class="illustration">⌂</div>
      </section>
      <section class="login-panel">
        <form class="login-card" id="login-form">
          <h2>Selamat Datang</h2>
          <p>Silakan masuk untuk melanjutkan</p>
          <div class="field">
            <label for="username">Username atau Email</label>
            <div class="input-wrap"><span class="icon">♙</span><input id="username" value="pelcis123" required></div>
          </div>
          <div class="field">
            <label for="password">Kata Sandi</label>
            <div class="input-wrap"><span class="icon">◆</span><input id="password" type="password" value="pelcis123" required></div>
          </div>
          <div class="login-options">
            <label><input type="checkbox" checked> Ingat saya</label>
            <a href="#" id="forgot-link">Lupa kata sandi?</a>
          </div>
          <button class="primary-btn" type="submit">Masuk</button>
        </form>
      </section>
    </main>`;
  document.querySelector("#login-form").addEventListener("submit", e => { e.preventDefault(); dashboardPage(); });
  document.querySelector("#forgot-link").addEventListener("click", e => { e.preventEvent?.(); e.preventDefault(); showToast("Hubungi administrator sekolah untuk reset kata sandi."); });
}

function shell(title, content) {
  app.innerHTML = `
    <div class="shell">
      <aside class="sidebar" id="sidebar">
        <div class="brand"><span class="brand-mark">S</span><span>SARPRAS SMKS PELAYARAN 1 CIASEM</span></div>
        <nav class="nav">
          <button data-page="dashboard" class="${title === "Dashboard" ? "active" : ""}"><span class="nav-icon">▦</span>Dashboard</button>
          <button data-page="create" class="${title === "Buat Laporan" ? "active" : ""}"><span class="nav-icon">＋</span>Buat Laporan</button>
          <button data-page="history" class="${title === "Riwayat Laporan" ? "active" : ""}"><span class="nav-icon">↺</span>Riwayat Laporan</button>
        </nav>
        <div class="sidebar-footer nav">
          <button data-page="admin" class="${title === "Halaman Admin" ? "active" : ""}"><span class="nav-icon">⚙</span>Kelola Laporan</button>
          <button class="logout" id="logout"><span class="nav-icon">↪</span>Keluar</button>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div><button class="mobile-menu" id="menu-btn">☰</button><h2>${title}</h2></div>
          <div class="profile"><div class="avatar">AN</div><div class="profile-info"><strong>Ade Nurcahya</strong><small>Sarpras sekolah</small></div></div>
        </header>
        <div class="content">${content}</div>
      </main>
    </div>`;
  document.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click", () => {
    const page = button.dataset.page;
    if (page === "dashboard") dashboardPage();
    if (page === "create") createPage();
    if (page === "history") historyPage();
    if (page === "admin") adminPage();
  }));
  document.querySelector("#logout").addEventListener("click", loginPage);
  document.querySelector("#menu-btn").addEventListener("click", () => document.querySelector("#sidebar").classList.toggle("open"));
}

function tableRows(items) {
  return items.map(r => `
    <tr>
      <td><strong>${r.id}</strong></td>
      <td><div class="category"><span class="category-dot">${categoryIcon[r.category] || "•"}</span><div><strong>${r.title}</strong><br><small style="color:#758397">${r.location}</small></div></div></td>
      <td>${r.category}</td>
      <td><span class="badge ${r.status}">${statusLabel[r.status]}</span></td>
      <td>${r.date}</td>
      <td><button class="row-action" data-detail="${r.id}">Detail</button></td>
    </tr>`).join("");
}

function dashboardPage() {
  const counts = { waiting: reports.filter(r => r.status === "waiting").length, process: reports.filter(r => r.status === "process").length, done: reports.filter(r => r.status === "done").length };
  shell("Dashboard", `
    <div class="welcome"><div><h1>Halo, Ade Nurcahya 👋</h1><p>Berikut ringkasan laporan fasilitas sekolah Anda.</p></div><button class="primary-btn add-btn" id="quick-add"><span>＋</span> Buat Laporan</button></div>
    <div class="stats">
      <div class="stat-card"><div class="stat-icon waiting">${statusIcon.waiting}</div><div><strong>${counts.waiting}</strong><span>Menunggu</span></div></div>
      <div class="stat-card"><div class="stat-icon process">${statusIcon.process}</div><div><strong>${counts.process}</strong><span>Diproses</span></div></div>
      <div class="stat-card"><div class="stat-icon done">${statusIcon.done}</div><div><strong>${counts.done}</strong><span>Selesai</span></div></div>
    </div>
    <section class="panel">
      <div class="panel-head"><h3>Laporan Terbaru</h3><button class="text-btn" id="all-reports">Lihat semua</button></div>
      <table class="report-table"><thead><tr><th>ID</th><th>Fasilitas</th><th>Kategori</th><th>Status</th><th>Tanggal</th><th></th></tr></thead><tbody>${tableRows(reports.slice(0, 4))}</tbody></table>
    </section>`);
  document.querySelector("#quick-add").addEventListener("click", createPage);
  document.querySelector("#all-reports").addEventListener("click", historyPage);
  bindDetails();
}

function createPage() {
  shell("Buat Laporan", `
    <section class="panel form-card">
      <div class="panel-head"><h3>Formulir Pelaporan Kerusakan</h3></div>
      <form class="body" id="report-form">
        <div class="form-grid">
          <div class="field"><label for="reporter">Nama Pelapor</label><input id="reporter" value="Nura Siswa" required></div>
          <div class="field"><label for="location">Lokasi Kerusakan</label><input id="location" placeholder="Contoh: Ruang XI IPA 2" required></div>
          <div class="field"><label for="category">Kategori Fasilitas</label><select id="category" required><option value="">Pilih kategori</option><option>Mebel</option><option>Elektronik</option><option>Listrik</option><option>Jaringan</option><option>Sanitasi</option></select></div>
          <div class="field"><label for="title">Judul Laporan</label><input id="title" placeholder="Ringkasan kerusakan" required></div>
        </div>
        <div class="field"><label for="description">Deskripsi Kerusakan</label><textarea id="description" placeholder="Jelaskan kondisi kerusakan secara singkat..." required></textarea></div>
        <div class="field"><label>Foto Bukti Kerusakan</label><label class="upload"><input id="photo" type="file" accept="image/*"><span><span class="upload-icon">☁</span><strong>Klik untuk unggah foto</strong><br><small>PNG atau JPG, maksimal 5 MB</small></span></label></div>
        <div class="form-actions"><button type="button" class="secondary-btn" id="cancel-report">Batal</button><button type="submit" class="primary-btn">Kirim Laporan</button></div>
      </form>
    </section>`);
  document.querySelector("#cancel-report").addEventListener("click", dashboardPage);
  document.querySelector("#photo").addEventListener("change", e => {
    if (e.target.files[0]) document.querySelector(".upload strong").textContent = e.target.files[0].name;
  });
  document.querySelector("#report-form").addEventListener("submit", e => {
    e.preventDefault();
    const title = document.querySelector("#title").value;
    const location = document.querySelector("#location").value;
    const category = document.querySelector("#category").value;
    reports.unshift({ id: `LP-2026-${String(reports.length + 1).padStart(3, "0")}`, title, location, category, status: "waiting", date: "20 Des 2026" });
    showToast("Laporan berhasil dikirim.");
    setTimeout(historyPage, 300);
  });
}

function historyPage(filter = "all") {
  const items = filter === "all" ? reports : reports.filter(r => r.status === filter);
  shell("Riwayat Laporan", `
    <div class="filters">
      ${["all","waiting","process","done"].map(f => `<button class="filter-btn ${filter === f ? "active" : ""}" data-filter="${f}">${f === "all" ? "Semua" : statusLabel[f]}</button>`).join("")}
    </div>
    <section class="panel">
      <div class="panel-head"><h3>Daftar Laporan Saya</h3><button class="text-btn" id="new-report">+ Buat baru</button></div>
      ${items.length ? `<table class="report-table"><thead><tr><th>ID</th><th>Fasilitas</th><th>Kategori</th><th>Status</th><th>Tanggal</th><th></th></tr></thead><tbody>${tableRows(items)}</tbody></table>` : `<div class="empty">Belum ada laporan pada status ini.</div>`}
    </section>`);
  document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => historyPage(button.dataset.filter)));
  document.querySelector("#new-report").addEventListener("click", createPage);
  bindDetails();
}

function bindDetails() {
  document.querySelectorAll("[data-detail]").forEach(button => button.addEventListener("click", () => detailPage(button.dataset.detail)));
}

function detailPage(id) {
  const r = reports.find(item => item.id === id) || reports[0];
  shell("Detail Laporan", `
    <div class="detail-grid">
      <section class="panel"><div class="detail-photo">${categoryIcon[r.category] || "•"}</div><div class="detail-body"><h3>${r.title}</h3>
        <div class="detail-row"><span>Nomor Laporan</span><strong>${r.id}</strong></div>
        <div class="detail-row"><span>Lokasi</span><strong>${r.location}</strong></div>
        <div class="detail-row"><span>Kategori</span><strong>${r.category}</strong></div>
        <div class="detail-row"><span>Status</span><span class="badge ${r.status}">${statusLabel[r.status]}</span></div>
      </div></section>
      <section class="panel"><div class="panel-head"><h3>Riwayat Status</h3></div><div class="timeline">
        ${r.status === "done" ? `<div class="timeline-item"><span class="timeline-dot"></span><strong>Selesai ditangani</strong><small>20 Des 2026 · 10:30</small></div>` : ""}
        ${r.status !== "waiting" ? `<div class="timeline-item"><span class="timeline-dot"></span><strong>Mulai diproses</strong><small>20 Des 2026 · 09:15</small></div>` : ""}
        <div class="timeline-item"><span class="timeline-dot"></span><strong>Laporan diterima</strong><small>${r.date} · 08:40</small></div>
      </div></section>
    </div>
    <div style="margin-top:18px"><button class="secondary-btn" id="back-history">← Kembali</button></div>`);
  document.querySelector("#back-history").addEventListener("click", historyPage);
}

function adminPage() {
  shell("Halaman Admin", `
    <div class="welcome"><div><h1>Kelola Laporan</h1><p>Perbarui status penanganan laporan masuk.</p></div></div>
    <section class="panel">
      <div class="panel-head"><h3>Laporan Masuk</h3></div>
      <table class="report-table"><thead><tr><th>ID</th><th>Fasilitas</th><th>Kategori</th><th>Status</th><th>Tanggal</th><th>Aksi</th></tr></thead><tbody>
        ${reports.map(r => `<tr><td><strong>${r.id}</strong></td><td><strong>${r.title}</strong><br><small style="color:#758397">${r.location}</small></td><td>${r.category}</td><td><span class="badge ${r.status}">${statusLabel[r.status]}</span></td><td>${r.date}</td><td><select class="admin-status" data-id="${r.id}" style="width:125px;padding:8px;border:1px solid #e5ebf3;border-radius:8px"><option value="waiting" ${r.status === "waiting" ? "selected" : ""}>Menunggu</option><option value="process" ${r.status === "process" ? "selected" : ""}>Diproses</option><option value="done" ${r.status === "done" ? "selected" : ""}>Selesai</option></select></td></tr>`).join("")}
      </tbody></table>
    </section>`);
  document.querySelectorAll(".admin-status").forEach(select => select.addEventListener("change", e => {
    const r = reports.find(item => item.id === e.target.dataset.id);
    r.status = e.target.value;
    showToast(`Status ${r.id} diperbarui menjadi ${statusLabel[r.status]}.`);
    adminPage();
  }));
}

loginPage();
