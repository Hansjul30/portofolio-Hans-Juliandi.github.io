/* =============================================================
   MAIN SCRIPT — render konten dari data.js + interaksi
   (Biasanya Anda tidak perlu mengedit file ini.)
   ============================================================= */
(function () {
  const D = PORTFOLIO;

  /* ---------- Label UI statis (dua bahasa) ---------- */
  const UI = {
    id: {
      "nav.home": "Beranda", "nav.about": "Tentang", "nav.experience": "Pengalaman",
      "nav.projects": "Proyek", "nav.skills": "Keahlian", "nav.contact": "Kontak", "nav.cta": "Hubungi Saya",
      "hero.explore": "Lihat Portofolio", "hero.cv": "Unduh CV", "hero.available": "Terbuka untuk peluang baru",
      "about.eyebrow": "Apa yang saya kerjakan", "about.title1": "MEMBANGUN", "about.title2": "TEMPAT KERJA",
      "about.title3": "YANG LEBIH BAIK", "about.more": "Lihat Pengalaman",
      "exp.eyebrow": "Pengalaman Kerja", "proj.eyebrow": "Proyek & Inisiatif Unggulan",
      "process.eyebrow": "Cara Saya Bekerja", "skills.eyebrow": "Keahlian & Tools",
      "edu.eyebrow": "Pendidikan", "cert.eyebrow": "Lisensi & Bahasa",
      "cta.line1": "MARI", "cta.line2": "BEKERJA SAMA", "cta.line3": "MEMBANGUN TIM HEBAT.",
      "cta.text": "Punya lowongan atau ingin berdiskusi? Saya selalu terbuka untuk peluang kerja dan kolaborasi baru.",
      "footer.rights": "Hak cipta dilindungi.", "footer.top": "Kembali ke atas ↑",
      "photoAlt": "Foto profil",
    },
    en: {
      "nav.home": "Home", "nav.about": "About", "nav.experience": "Experience",
      "nav.projects": "Projects", "nav.skills": "Skills", "nav.contact": "Contact", "nav.cta": "Let's Connect",
      "hero.explore": "Explore Work", "hero.cv": "Download CV", "hero.available": "Open to new opportunities",
      "about.eyebrow": "What I do", "about.title1": "BUILDING", "about.title2": "A BETTER",
      "about.title3": "WORKPLACE", "about.more": "View Experience",
      "exp.eyebrow": "Work Experience", "proj.eyebrow": "Featured Projects & Initiatives",
      "process.eyebrow": "My Process", "skills.eyebrow": "Skills & Tools",
      "edu.eyebrow": "Education", "cert.eyebrow": "Licenses & Languages",
      "cta.line1": "LET'S", "cta.line2": "WORK TOGETHER", "cta.line3": "TO BUILD GREAT TEAMS.",
      "cta.text": "Have an opening or want to talk? I'm always open to new job opportunities and collaborations.",
      "footer.rights": "All rights reserved.", "footer.top": "Back to top ↑",
      "photoAlt": "Profile photo",
    },
  };

  /* ---------- Ikon (SVG garis sederhana) ---------- */
  const P = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.6c2.4.6 4 2.4 4 5.4"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/><path d="M6 6V5a2 2 0 0 1 2-2h9"/>',
    handshake: '<path d="m11 17 2 2a1.4 1.4 0 0 0 2-2"/><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a5 5 0 0 1 6 -.8l.5.3a3 3 0 0 0 2 .4H21"/><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1.4 1.4 0 0 0 2-2M3 4h8"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 21v-4h6v4M8 7h2M14 7h2M8 11h2M14 11h2"/>',
    laptop: '<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20M9 9l2 2 4-4"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5M9 7h7"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13l1.5 5 2.5-4 2.5 4 1.5-5"/>',
    present: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 21h8M8 12l3-3 2 2 3-3"/>',
    cloud: '<path d="M17.5 19H7a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10.5a4.3 4.3 0 0 1-1.5 8.5z"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
    truck: '<path d="M2 6h12v10H2zM14 9h4l4 4v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    forklift: '<path d="M4 18V8h6l3 6v4M4 12h8"/><circle cx="6" cy="19" r="1.8"/><circle cx="12" cy="19" r="1.8"/><path d="M16 4v15h5"/>',
    chat: '<path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"/>',
  };
  const icon = (name, size = 24, sw = 1.6, cls = "") =>
    `<svg class="${cls}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || P.file}</svg>`;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const STEP_COLORS = ["var(--amber)", "var(--violet)", "var(--blue)", "var(--cyan)"];
  const $ = (id) => document.getElementById(id);

  /* ---------- Render ---------- */
  function render(lang) {
    const t = (o) => (o && typeof o === "object" && !Array.isArray(o) ? o[lang] ?? o.id : o);
    document.documentElement.lang = lang;

    // Label UI statis
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (UI[lang][key]) el.textContent = UI[lang][key];
    });

    // Meta
    document.title = `${D.profile.name} — ${t(D.profile.role)}`;

    // Hero
    $("heroEyebrow").textContent = t(D.hero.eyebrow);
    $("heroLine1").textContent = t(D.hero.titleLine1);
    $("heroAccent").textContent = t(D.hero.titleAccent);
    $("heroLine2").textContent = t(D.hero.titleLine2);
    $("heroSub").textContent = t(D.hero.subtitle);
    $("heroPhoto").src = D.profile.photo;
    $("heroPhoto").alt = `${UI[lang].photoAlt} ${D.profile.name}`;
    $("cvBtn").href = D.profile.cv;
    $("heroSide").innerHTML = D.hero.sideWords.map((w) => `<li>${esc(w)}</li>`).join("");

    // Stats
    $("stats").innerHTML = D.stats.map((s) => `
      <div class="stat">
        <span class="stat__icon">${icon(s.icon, 30, 1.3)}</span>
        <div><div class="stat__value">${esc(s.value)}</div><div class="stat__label">${esc(t(s.label))}</div></div>
      </div>`).join("");

    // About + services
    $("aboutText").textContent = t(D.about.text);
    $("services").innerHTML = D.services.map((s) => `
      <article class="card service glow-${s.color} reveal">
        <span class="c-${s.color}">${icon(s.icon, 44, 1.3, "service__icon")}</span>
        <h3>${esc(t(s.title))}</h3>
        <p>${esc(t(s.text))}</p>
        <span class="circle-arrow c-${s.color}">↗</span>
      </article>`).join("");

    // Experience
    $("timeline").innerHTML = D.experience.map((e) => `
      <article class="card tl-item reveal">
        <div>
          <div class="tl-item__period">${esc(t(e.period))}</div>
          <div class="tl-item__company">${esc(e.company)}</div>
        </div>
        <div>
          <h3>${esc(t(e.role))}</h3>
          <ul>${(e.points[lang] || e.points.id).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        </div>
      </article>`).join("");

    // Projects
    const glow = { violet: "rgba(167,139,250,.38)", blue: "rgba(96,165,250,.38)", cyan: "rgba(103,232,249,.32)", rose: "rgba(251,113,133,.35)" };
    $("projectList").innerHTML = D.projects.map((p) => `
      <article class="card proj glow-${p.color} reveal">
        <div class="proj__art c-${p.color}" style="--glow:${glow[p.color] || glow.violet}">${icon(p.icon, 74, 1.1)}</div>
        <div class="proj__body">
          <div class="proj__top"><h3>${esc(t(p.title))}</h3><span class="circle-arrow">→</span></div>
          <p>${esc(t(p.text))}</p>
          <div class="tags">${p.tags.map((g) => `<span class="tag">${esc(g)}</span>`).join("")}</div>
        </div>
      </article>`).join("");

    // Process
    $("process").innerHTML = D.process.map((s, i) => `
      <div class="step" style="--step-color:${STEP_COLORS[i % STEP_COLORS.length]}">
        <div class="step__num">${String(i + 1).padStart(2, "0")}</div>
        <div class="step__icon">${icon(s.icon, 18, 1.7)}</div>
        <div><h3>${esc(t(s.title))}</h3><p>${esc(t(s.text))}</p></div>
      </div>`).join("");

    // Tools
    const toolColors = ["c-violet", "c-blue", "c-cyan", "c-rose", "c-amber"];
    $("tools").innerHTML = D.tools.map((tool, i) => `
      <div class="card tool"><span class="${toolColors[i % toolColors.length]}">${icon(tool.icon, 30, 1.4)}</span>${esc(tool.name)}</div>`).join("");

    // Education & certifications
    $("eduList").innerHTML = D.education.map((e) => `
      <div class="card edu__item"><span class="edu__year">${esc(e.period)}</span>
        <div><h3>${esc(t(e.title))}</h3><p>${esc(e.place)}</p></div></div>`).join("");
    $("certList").innerHTML = D.certifications.map((c) => `
      <div class="card edu__item"><span class="edu__year">${esc(c.year)}</span>
        <div><h3>${esc(t(c.title))}</h3><p>${esc(t(c.issuer))}</p></div></div>`).join("");

    // Contact
    const links = [];
    if (D.profile.email) links.push({ href: `mailto:${D.profile.email}`, icon: "mail", label: D.profile.email });
    if (D.profile.linkedin) links.push({ href: D.profile.linkedin, icon: "linkedin", label: "LinkedIn", ext: true });
    if (D.profile.whatsapp) links.push({ href: `https://wa.me/${D.profile.whatsapp}`, icon: "chat", label: "WhatsApp", ext: true });
    $("contactLinks").innerHTML = links.map((l) => `
      <a class="contact-link" href="${esc(l.href)}" ${l.ext ? 'target="_blank" rel="noopener"' : ""}>
        <span class="contact-link__icon">${icon(l.icon, 16, 1.8)}</span>${esc(l.label)}</a>`).join("");

    // Footer
    $("year").textContent = new Date().getFullYear();
    $("footerName").textContent = D.profile.name;

    observeReveals();
  }

  /* ---------- Animasi muncul saat scroll ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12 })
    : null;
  function observeReveals() {
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => (io ? io.observe(el) : el.classList.add("visible")));
  }

  /* ---------- Bahasa ---------- */
  let lang = localStorage.getItem("lang") || "id";
  render(lang);
  $("langToggle").addEventListener("click", () => {
    lang = lang === "id" ? "en" : "id";
    localStorage.setItem("lang", lang);
    render(lang);
  });

  /* ---------- Navbar: scroll, menu mobile, link aktif ---------- */
  const nav = $("nav"), burger = $("burger"), links = $("navLinks");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    links.classList.toggle("open");
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => { burger.classList.remove("open"); links.classList.remove("open"); })
  );

  const sections = [...document.querySelectorAll("main section[id]")];
  const navAnchors = [...links.querySelectorAll("a")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));
  // Di dasar halaman, tandai "Kontak" sebagai aktif
  window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#contact"));
    }
  }, { passive: true });
})();
