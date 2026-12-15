/* =============================================================
   DATA PORTOFOLIO — EDIT FILE INI UNTUK MENGGANTI ISI WEBSITE
   -------------------------------------------------------------
   - Setiap teks punya dua versi: id (Indonesia) dan en (English).
   - Jangan menaruh data sensitif (NIK, alamat rumah lengkap, dll.).
   ============================================================= */

const PORTFOLIO = {
  profile: {
    name: "Hans Juliandi Joan",
    initials: "HJ",
    role: { id: "Staff Human Resource & General Affair", en: "Human Resource & General Affair Staff" },
    photo: "assets/img/profile.jpg",
    location: { id: "Bandung, Indonesia", en: "Bandung, Indonesia" },
    email: "Hansjuliandi07@gmail.com",
    linkedin: "", // isi jika punya, contoh: "https://www.linkedin.com/in/username"
    whatsapp: "", // contoh: "6282219579204" — isi hanya jika nomor boleh tampil publik
    cv: "assets/CV.pdf",
  },

  hero: {
    eyebrow: { id: "Staff HRGA · Bandung", en: "HRGA Staff · Bandung" },
    titleLine1: { id: "MENGELOLA", en: "PEOPLE," },
    titleAccent: { id: "ORANG & ASET,", en: "ASSETS" },
    titleLine2: { id: "MENJAGA OPERASIONAL", en: "& SMOOTH OPERATIONS" },
    subtitle: {
      id: "Staff Human Resource & General Affair dengan pengalaman lebih dari 3 tahun di beberapa perusahaan di Kota Bandung, mulai dari rekrutmen, absensi & payroll, hingga aset, vendor, dan maintenance kantor.",
      en: "Human Resource & General Affair staff with 3+ years of experience at several companies in Bandung, covering recruitment, attendance & payroll, assets, vendors, and office maintenance.",
    },
    sideWords: ["PEOPLE", "ASSETS", "VENDORS", "ORDER"],
  },

  stats: [
    { value: "4+", label: { id: "Tahun Pengalaman Kerja", en: "Years of Work Experience" }, icon: "briefcase" },
    { value: "3", label: { id: "Tahun di Bidang HRGA", en: "Years in HRGA" }, icon: "users" },
    { value: "5", label: { id: "Perusahaan", en: "Companies" }, icon: "building" },
    { value: "S1", label: { id: "Sistem Informasi", en: "Information Systems" }, icon: "book" },
  ],

  about: {
    title: { id: "TENTANG SAYA", en: "ABOUT ME" },
    text: {
      id: "Saya Hans Juliandi Joan, Staff HRGA berbasis di Bandung. Saya terbiasa menangani dua sisi pekerjaan sekaligus: sisi HR seperti penjadwalan interview & psikotes, rekap absensi dan payroll, serta penilaian karyawan; dan sisi GA seperti pengelolaan aset, kendaraan, asuransi, perizinan, pengadaan barang, dan koordinasi vendor. Latar belakang Sistem Informasi membantu saya membuat solusi praktis, termasuk website absensi karyawan.",
      en: "I'm Hans Juliandi Joan, an HRGA staff member based in Bandung. I handle both sides of the role: HR tasks such as scheduling interviews & psychological tests, attendance and payroll recaps, and employee evaluations; and GA tasks such as managing assets, vehicles, insurance, permits, procurement, and vendor coordination. My Information Systems background helps me build practical solutions, including an employee attendance website.",
    },
  },

  services: [
    {
      icon: "search",
      color: "violet",
      title: { id: "Rekrutmen & Penilaian", en: "Recruitment & Evaluation" },
      text: {
        id: "Menjadwalkan interview & psikotes, serta membuat form penilaian karyawan.",
        en: "Scheduling interviews & psych tests, and building employee evaluation forms.",
      },
    },
    {
      icon: "wallet",
      color: "blue",
      title: { id: "Absensi & Payroll", en: "Attendance & Payroll" },
      text: {
        id: "Rekap data absensi dan payroll, serta mengurus mesin absensi karyawan.",
        en: "Attendance and payroll recaps, plus managing employee attendance machines.",
      },
    },
    {
      icon: "box",
      color: "cyan",
      title: { id: "Aset, Vendor & Pengadaan", en: "Assets, Vendors & Procurement" },
      text: {
        id: "Arsip aset, asuransi gedung & kendaraan, perizinan, pembelian barang, dan koordinasi vendor.",
        en: "Asset records, building & vehicle insurance, permits, purchasing, and vendor coordination.",
      },
    },
    {
      icon: "gear",
      color: "rose",
      title: { id: "Maintenance & IT Support", en: "Maintenance & IT Support" },
      text: {
        id: "Perawatan listrik, AC, jaringan internet, dan perakitan komputer sesuai kebutuhan.",
        en: "Electrical, AC, and network maintenance, plus assembling computers to spec.",
      },
    },
  ],

  experience: [
    {
      period: { id: "Nov 2025 — Sekarang", en: "Nov 2025 — Present" },
      role: { id: "Staff HRGA", en: "HRGA Staff" },
      company: "PT Ansell Jaya Indonesia",
      points: {
        id: [
          "Koordinasi dan komunikasi dengan berbagai vendor untuk kebutuhan perusahaan.",
          "Mengontrol dan mengarsip setiap berkas aset perusahaan, termasuk aset tools teknisi (pribadi / project).",
          "Mengurus berkas lahan dan perizinan ke lembaga-lembaga terkait.",
          "Mengurus asuransi gedung dan aset kendaraan, serta perpanjangan berkas dan maintenance kendaraan.",
          "Mengatur jadwal driver dan pembelian barang habis pakai maupun kebutuhan mendadak.",
          "Maintenance fasilitas perusahaan (listrik, AC, dan lainnya).",
        ],
        en: [
          "Coordinated and communicated with various vendors for company needs.",
          "Controlled and archived all company asset records, including technician tools (personal / project).",
          "Handled land documents and permits with the relevant institutions.",
          "Managed building and vehicle insurance, document renewals, and vehicle maintenance.",
          "Scheduled drivers and handled purchases of consumables and urgent needs.",
          "Maintained company facilities (electrical, AC, and more).",
        ],
      },
    },
    {
      period: { id: "Jan 2024 — Nov 2025", en: "Jan 2024 — Nov 2025" },
      role: { id: "Staff HRGA", en: "HRGA Staff" },
      company: "CV Subur Jaya",
      points: {
        id: [
          "Membuat jadwal interview dan psikotes kandidat.",
          "Merekap data absensi dan payroll, serta mengurus mesin-mesin absensi karyawan.",
          "Membuat form penilaian karyawan dan website untuk absensi karyawan.",
          "Maintenance jaringan internet dan listrik, serta merakit komputer sesuai spesifikasi kebutuhan.",
          "Mengurus asuransi mobil, bangunan, dan mesin.",
          "Pengadaan barang secara online maupun offline, serta koordinasi dan penjadwalan vendor.",
          "Mengarsip berkas aset perusahaan dan mengatur jadwal driver.",
        ],
        en: [
          "Scheduled candidate interviews and psychological tests.",
          "Prepared attendance and payroll recaps, and managed employee attendance machines.",
          "Built an employee evaluation form and a website for employee attendance.",
          "Maintained internet network and electrical systems, and assembled computers to spec.",
          "Managed car, building, and machinery insurance.",
          "Handled online and offline procurement, plus vendor coordination and scheduling.",
          "Archived company asset records and scheduled drivers.",
        ],
      },
    },
    {
      period: { id: "Mar 2023 — Jul 2023", en: "Mar 2023 — Jul 2023" },
      role: { id: "Administrasi PPIC", en: "PPIC Administrator" },
      company: "PT Adetex",
      points: {
        id: ["Administrasi Production Planning & Inventory Control (PPIC)."],
        en: ["Production Planning & Inventory Control (PPIC) administration."],
      },
    },
    {
      period: { id: "Nov 2022 — Mar 2023", en: "Nov 2022 — Mar 2023" },
      role: { id: "Administrasi Kantor", en: "Office Administrator" },
      company: "CV Taja Mitra Lestari",
      points: {
        id: ["Menangani administrasi kantor sehari-hari."],
        en: ["Handled day-to-day office administration."],
      },
    },
    {
      period: { id: "Sep 2021 — Sep 2022", en: "Sep 2021 — Sep 2022" },
      role: { id: "Admin & Staff Mandor Warehouse", en: "Warehouse Admin & Foreman Staff" },
      company: "PT Kahatex",
      points: {
        id: ["Administrasi dan pengawasan operasional gudang."],
        en: ["Warehouse administration and operational supervision."],
      },
    },
  ],

  projects: [
    {
      icon: "laptop",
      color: "violet",
      title: { id: "Website Absensi Karyawan", en: "Employee Attendance Website" },
      text: {
        id: "Membangun website untuk absensi karyawan di CV Subur Jaya, memadukan kebutuhan HR dengan kemampuan web development.",
        en: "Built an employee attendance website at CV Subur Jaya, combining HR needs with web development skills.",
      },
      tags: ["Web Developer", "Absensi", "HR"],
    },
    {
      icon: "file",
      color: "blue",
      title: { id: "Form Penilaian Karyawan", en: "Employee Evaluation Form" },
      text: {
        id: "Menyusun form penilaian karyawan sebagai alat evaluasi kinerja yang terstruktur.",
        en: "Designed an employee evaluation form as a structured performance review tool.",
      },
      tags: ["Penilaian Kinerja", "HR", "Administrasi"],
    },
    {
      icon: "shield",
      color: "cyan",
      title: { id: "Pengelolaan Aset & Perizinan", en: "Asset & Permit Management" },
      text: {
        id: "Mengarsip berkas aset, mengurus asuransi gedung & kendaraan, serta perizinan lahan ke lembaga terkait.",
        en: "Archiving asset records, managing building & vehicle insurance, and handling land permits with authorities.",
      },
      tags: ["General Affair", "Asuransi", "Perizinan"],
    },
  ],

  process: [
    {
      icon: "bulb",
      title: { id: "PAHAMI", en: "UNDERSTAND" },
      text: { id: "Memahami kebutuhan karyawan dan perusahaan.", en: "Understand employee and company needs." },
    },
    {
      icon: "pen",
      title: { id: "RENCANAKAN", en: "PLAN" },
      text: { id: "Menyusun jadwal, anggaran, dan vendor.", en: "Plan schedules, budgets, and vendors." },
    },
    {
      icon: "gear",
      title: { id: "JALANKAN", en: "EXECUTE" },
      text: { id: "Eksekusi dan koordinasi lintas divisi.", en: "Execute with cross-team coordination." },
    },
    {
      icon: "chart",
      title: { id: "ARSIPKAN", en: "DOCUMENT" },
      text: { id: "Mendokumentasikan dan mengevaluasi hasil.", en: "Document and evaluate the results." },
    },
  ],

  tools: [
    { name: "Leadership", icon: "users" },
    { name: "Communication", icon: "chat" },
    { name: "Time Management", icon: "clock" },
    { name: "Administration", icon: "file" },
    { name: "Payroll & Absensi", icon: "wallet" },
    { name: "Vendor Management", icon: "handshake" },
    { name: "Asset Management", icon: "box" },
    { name: "Web Developer", icon: "code" },
    { name: "IT & Jaringan", icon: "laptop" },
    { name: "Forklift", icon: "forklift" },
    { name: "Engkel Box Car", icon: "truck" },
  ],

  education: [
    {
      period: "2021 — 2026",
      title: { id: "S1 Sistem Informasi", en: "Bachelor of Information Systems" },
      place: "School of Business | STMIK LIKMI — IPK / GPA 3.14 / 4.0",
    },
  ],

  certifications: [
    { year: "SIM A", title: { id: "Surat Izin Mengemudi A (mobil)", en: "Driving License A (car)" }, issuer: "POLRI" },
    { year: "SIM C", title: { id: "Surat Izin Mengemudi C (motor)", en: "Driving License C (motorcycle)" }, issuer: "POLRI" },
    { year: "EN", title: { id: "Bahasa Inggris", en: "English" }, issuer: { id: "Fasih", en: "Fluent" } },
  ],
};
