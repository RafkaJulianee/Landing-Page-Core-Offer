(function () {
    const WA_NUMBER = "6285871444639";
    const htmlEl = document.documentElement;

    // Persist Siang/Malam theme selection across visits
    const themeToggle = document.getElementById("themeToggle");
    const themeLabel = document.getElementById("themeLabel");
    const iconSun = document.getElementById("themeIconSun");
    const iconMoon = document.getElementById("themeIconMoon");

    function applyTheme(mode) {
        htmlEl.setAttribute("data-theme", mode);
        const isDark = mode === "dark";
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggle.setAttribute("aria-label", isDark ? "Ubah ke mode siang" : "Ubah ke mode malam");
        themeLabel.textContent = isDark ? "Siang" : "Malam";
        iconSun.style.display = isDark ? "inline" : "none";
        iconMoon.style.display = isDark ? "none" : "inline";
        try {
            localStorage.setItem("kosinaja-core-theme", mode);
        } catch (_) {}
    }

    try {
        const savedTheme = localStorage.getItem("kosinaja-core-theme");
        if (savedTheme === "dark" || savedTheme === "light") {
            applyTheme(savedTheme);
        }
    } catch (_) {}

    themeToggle.addEventListener("click", function () {
        applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });

    // Mobile navigation sheet with Escape close and focus restoration
    const menuToggleBtn = document.getElementById("menuToggleBtn");
    const menuMobile = document.getElementById("menuMobile");

    function closeMobileMenu(restoreFocus) {
        if (!menuMobile.classList.contains("is-open")) return;
        menuMobile.classList.remove("is-open");
        menuToggleBtn.setAttribute("aria-expanded", "false");
        if (restoreFocus) menuToggleBtn.focus();
    }

    menuToggleBtn.addEventListener("click", function () {
        const open = menuMobile.classList.toggle("is-open");
        menuToggleBtn.setAttribute("aria-expanded", String(open));
    });

    document.querySelectorAll(".mobile-nav-item").forEach(function (link) {
        link.addEventListener("click", function () {
            closeMobileMenu(false);
        });
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeMobileMenu(true);
    });

    // ARIA tabs for the owner control simulation panel
    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
    const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

    function activateTab(targetTab, focusTab) {
        tabs.forEach(function (tab) {
            const active = tab === targetTab;
            tab.setAttribute("aria-selected", String(active));
            tab.setAttribute("tabindex", active ? "0" : "-1");
        });
        panels.forEach(function (panel) {
            panel.hidden = panel.id !== targetTab.getAttribute("aria-controls");
        });
        if (focusTab) targetTab.focus();
    }

    tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
            activateTab(tab, false);
        });
        tab.addEventListener("keydown", function (e) {
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                activateTab(tabs[(index + 1) % tabs.length], true);
            } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                activateTab(tabs[(index - 1 + tabs.length) % tabs.length], true);
            }
        });
    });

    // Empty, loading, error, and populated states on the control panel
    const stateBtns = Array.from(document.querySelectorAll(".state-btn"));
    const panelStateNotice = document.getElementById("panelStateNotice");
    const panelMainView = document.getElementById("panelMainView");

    function setControlState(state) {
        stateBtns.forEach(function (btn) {
            btn.setAttribute("aria-pressed", String(btn.dataset.state === state));
        });

        if (state === "ready") {
            panelStateNotice.style.display = "none";
            panelStateNotice.innerHTML = "";
            panelMainView.style.display = "block";
            return;
        }

        panelMainView.style.display = "none";
        panelStateNotice.style.display = "block";

        if (state === "empty") {
            panelStateNotice.innerHTML =
                '<div class="ui-state-box">' +
                '<h3>Belum Ada Data Kamar pada Akun Baru</h3>' +
                '<p>Begitu akun pengelola Anda aktif, tambahkan profil rumah kos, foto bangunan, serta daftar kamar pertama agar langsung tampil di halaman utama website.</p>' +
                '<button type="button" id="restoreCoreBtn" class="btn btn-courtyard">Tampilkan Contoh Data Kos</button>' +
                '</div>';
            document.getElementById("restoreCoreBtn").addEventListener("click", function () {
                setControlState("ready");
            });
        } else if (state === "loading") {
            panelStateNotice.innerHTML =
                '<div class="ui-state-box">' +
                '<h3>Memuat Status Kamar &amp; Rekap Transaksi...</h3>' +
                '<p>Menyinkronkan daftar pengajuan sewa terbaru, bukti pembayaran penghuni, dan laporan keuangan properti.</p>' +
                '<button type="button" id="finishCoreLoadBtn" class="btn btn-secondary">Tampilkan Layar Kontrol</button>' +
                '</div>';
            document.getElementById("finishCoreLoadBtn").addEventListener("click", function () {
                setControlState("ready");
            });
        } else if (state === "error") {
            panelStateNotice.innerHTML =
                '<div class="ui-state-box" style="border-color:var(--status-err-text);">' +
                '<h3>Gagal Menyinkronkan Data Dashboard</h3>' +
                '<p>Jaringan internet terputus saat mengambil pembaruan transaksi dan laporan keluhan penghuni. Periksa koneksi lalu muat ulang layar kontrol.</p>' +
                '<button type="button" id="retryCoreBtn" class="btn btn-primary">Muat Ulang Dashboard</button>' +
                '</div>';
            document.getElementById("retryCoreBtn").addEventListener("click", function () {
                setControlState("ready");
            });
        }
    }

    stateBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            setControlState(btn.dataset.state);
        });
    });

    // Cycle unit availability across Kosong, Terisi, and Dalam Perbaikan
    const unitStates = [
        { label: "Kosong", cls: "status-pill pill-ready" },
        { label: "Terisi", cls: "status-pill pill-occupied" },
        { label: "Dalam Perbaikan", cls: "status-pill pill-warn" }
    ];
    let currentUnitIndex = 0;
    const unitStatusBadge = document.getElementById("unitStatusBadge");

    document.getElementById("cycleUnitStatusBtn").addEventListener("click", function () {
        currentUnitIndex = (currentUnitIndex + 1) % unitStates.length;
        unitStatusBadge.textContent = unitStates[currentUnitIndex].label;
        unitStatusBadge.className = unitStates[currentUnitIndex].cls;
    });

    // Rental application approval/rejection and digital contract preview
    const requestBadge = document.getElementById("requestBadge");
    const requestNote = document.getElementById("requestNote");

    document.getElementById("approveReqBtn").addEventListener("click", function () {
        requestBadge.textContent = "Disetujui • Akun Aktif";
        requestBadge.className = "status-pill pill-ready";
        requestNote.innerHTML =
            "<strong>Kontrak Digital Terbit:</strong> Akun penghuni aktif otomatis. Dokumen kontrak memuat tanggal mulai 01 Jan, berakhir 30 Jun, ketentuan khusus tata tertib, dan total sewa Rp9.000.000.";
    });

    document.getElementById("rejectReqBtn").addEventListener("click", function () {
        requestBadge.textContent = "Pengajuan Ditolak";
        requestBadge.className = "status-pill pill-err";
        requestNote.textContent =
            "Pengajuan ditolak dan Kamar 201 tetap berstatus Kosong pada halaman depan website kos Anda.";
    });

    // Financial summary period switcher (Mingguan, Bulanan, Tahunan)
    const periodBtns = Array.from(document.querySelectorAll(".period-btn"));
    const financeSummaryLine = document.getElementById("financeSummaryLine");
    const periodTextMap = {
        mingguan: "Periode Mingguan: Pemasukan Sewa Rp4.500.000 • Pengeluaran Operasional Rp480.000",
        bulanan: "Periode Bulanan: Pemasukan Sewa Rp18.000.000 • Pengeluaran Operasional Rp2.150.000",
        tahunan: "Periode Tahunan: Pemasukan Sewa Rp216.000.000 • Pengeluaran Operasional Rp24.800.000"
    };

    periodBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const p = btn.dataset.period;
            periodBtns.forEach(function (b) {
                b.setAttribute("aria-pressed", String(b === btn));
            });
            financeSummaryLine.textContent = periodTextMap[p] || periodTextMap.bulanan;
        });
    });

    // Facility complaint response status toggle
    const ticketStatusBadge = document.getElementById("ticketStatusBadge");
    const updateTicketBtn = document.getElementById("updateTicketBtn");
    let ticketHandled = false;

    updateTicketBtn.addEventListener("click", function () {
        ticketHandled = !ticketHandled;
        if (ticketHandled) {
            ticketStatusBadge.textContent = "Dalam Pengerjaan • Notifikasi Terkirim";
            ticketStatusBadge.className = "status-pill pill-ready";
            updateTicketBtn.textContent = "Kembalikan ke Status Laporan Baru";
        } else {
            ticketStatusBadge.textContent = "Laporan Baru";
            ticketStatusBadge.className = "status-pill pill-warn";
            updateTicketBtn.textContent = "Kirim Tanggapan & Status Perbaikan";
        }
    });

    // Room-count package selector synchronized with the schedule table and WhatsApp link
    const ownerRoomSlider = document.getElementById("ownerRoomSlider");
    const ownerRoomCountText = document.getElementById("ownerRoomCountText");
    const matchedPlanTitle = document.getElementById("matchedPlanTitle");
    const matchedPlanCost = document.getElementById("matchedPlanCost");
    const matchedPlanFeatures = document.getElementById("matchedPlanFeatures");
    const waSelectedPlanLink = document.getElementById("waSelectedPlanLink");
    const trStarter = document.getElementById("trStarter");
    const trPro = document.getElementById("trPro");
    const trEnterprise = document.getElementById("trEnterprise");

    function syncPackageSelection() {
        const rooms = parseInt(ownerRoomSlider.value, 10) || 1;
        const roomLabel = rooms >= 80 ? "80+" : String(rooms);
        let planName = "Paket Starter";
        let planRate = "Rp49.000/bulan";

        ownerRoomCountText.textContent = roomLabel + " Kamar";
        trStarter.classList.remove("is-matched");
        trPro.classList.remove("is-matched");
        trEnterprise.classList.remove("is-matched");

        if (rooms <= 15) {
            planName = "Paket Starter";
            planRate = "Rp49.000/bulan";
            matchedPlanTitle.textContent = planName;
            matchedPlanCost.innerHTML = 'Rp49.000<span style="font-size:1rem; font-family:\'Plus Jakarta Sans\',sans-serif; font-weight:500; color:var(--text-secondary);"> / bulan</span>';
            matchedPlanFeatures.textContent =
                "Kapasitas hingga 15 kamar. Mencakup Akses Dashboard Terpadu, Pengelolaan Profil & Kamar, serta Penagihan Manual & Otomatis.";
            trStarter.classList.add("is-matched");
        } else if (rooms <= 50) {
            planName = "Paket Pro Mitra";
            planRate = "Rp129.000/bulan";
            matchedPlanTitle.textContent = planName;
            matchedPlanCost.innerHTML = 'Rp129.000<span style="font-size:1rem; font-family:\'Plus Jakarta Sans\',sans-serif; font-weight:500; color:var(--text-secondary);"> / bulan</span>';
            matchedPlanFeatures.textContent =
                "Kapasitas hingga 50 kamar. Mencakup Semua Fitur Dasar ditambah Kontrak Digital, Sistem Keluhan Penghuni, serta Laporan Keuangan Bulanan.";
            trPro.classList.add("is-matched");
        } else {
            planName = "Paket Enterprise";
            planRate = "Rp299.000/bulan";
            matchedPlanTitle.textContent = planName;
            matchedPlanCost.innerHTML = 'Rp299.000<span style="font-size:1rem; font-family:\'Plus Jakarta Sans\',sans-serif; font-weight:500; color:var(--text-secondary);"> / bulan</span>';
            matchedPlanFeatures.textContent =
                "Tanpa batas jumlah kamar (" + roomLabel + " kamar). Mencakup Seluruh Fitur Lengkap ditambah Prioritas Layanan Bantuan dan Rekap Transaksi Cetak Langsung.";
            trEnterprise.classList.add("is-matched");
        }

        const msg =
            "Halo KosinAja, saya ingin berlangganan dan mengaktifkan *Sistem Website Manajemen Kos (" +
            planName +
            " - " +
            planRate +
            ")* untuk properti kos saya yang memiliki sekitar " +
            roomLabel +
            " kamar.";
        waSelectedPlanLink.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    }

    ownerRoomSlider.addEventListener("input", syncPackageSelection);
    syncPackageSelection();
})();
