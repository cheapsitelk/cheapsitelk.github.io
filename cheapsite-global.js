// CheapSite.lk Global Script - Unified Navigation, Global Admin Panel, Live Counter, IP Language Switcher, Voice AI Assistant & Global Footer
(function () {
  if (window.__CS_GLOBAL_LOADED__) return;
  window.__CS_GLOBAL_LOADED__ = true;

  const WORKER_URL = "https://dawn-mud-6f84.ranjikekirawa.workers.dev";
  const ADMIN_PASS = "Anuradhapura2027";

  const firebaseConfig = {
    apiKey: "AIzaSyDpK1ayTMsPVK2ujiwwEsZvtPhe63nVg6g",
    authDomain: "wijesingheapp.firebaseapp.com",
    databaseURL: "https://wijesingheapp-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "wijesingheapp",
    storageBucket: "wijesingheapp.firebasestorage.app",
    messagingSenderId: "791191649732",
    appId: "1:791191649732:web:ffb77cbad39f61bd717891",
    measurementId: "G-Y5YP574NBY"
  };

  window.csIsAdmin = localStorage.getItem("cs_admin_logged") === "true";

  function broadcastAdminState() {
    window.csIsAdmin = localStorage.getItem("cs_admin_logged") === "true";
    const btn = document.getElementById("cs-global-admin-btn");
    if (btn) {
      btn.innerHTML = window.csIsAdmin ? "⚙️ Admin Panel" : "🔒 Admin";
      btn.style.background = window.csIsAdmin ? "#10b981" : "#facc15";
      btn.style.color = "#0f172a";
    }
    window.dispatchEvent(new CustomEvent("csAdminChanged", { detail: { isAdmin: window.csIsAdmin } }));
  }

  document.addEventListener("keydown", function (e) {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : "";
    const isEditable = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable);
    if (isEditable && (e.key === "a" || e.key === "A")) {
      e.stopPropagation();
    }
  }, true);

  document.querySelectorAll("#cs-unified-nav, #cs-bottom-left, #cs-ai-trigger, #cs-ai-window, #cs-unified-footer, #cs-help-bar, #cs-admin-modal").forEach(el => el.remove());

  const style = document.createElement("style");
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Sinhala:wght@400;600;700&display=swap');

    body > nav:not(#cs-unified-nav),
    body > header:first-of-type:not(#cs-unified-nav),
    body > div > nav:not(#cs-unified-nav),
    body > div > header:first-of-type:not(#cs-unified-nav),
    #cs-help-bar {
      display: none !important;
    }

    #cs-unified-nav ~ #cs-unified-nav {
      display: none !important;
    }

    #cs-unified-nav {
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f766e 100%);
      color: #ffffff;
      font-family: 'Noto Sans Sinhala', sans-serif;
      position: sticky;
      top: 0;
      z-index: 9990;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
      border-bottom: 2px solid rgba(250, 204, 21, 0.35);
      padding: 9px 14px;
    }

    #cs-nav-inner {
      max-width: 1440px;
      margin: 0 auto;
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    #cs-nav-inner::-webkit-scrollbar { display: none; }

    #cs-brand-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    #cs-brand {
      font-size: 1.3rem;
      font-weight: 700;
      color: #ffffff;
      text-decoration: none;
      display: flex;
      align-items: center;
      white-space: nowrap;
    }

    #cs-brand span { color: #facc15; }

    #cs-global-admin-btn {
      background: #facc15;
      color: #0f172a;
      border: none;
      border-radius: 9999px;
      padding: 5px 11px;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 2px 8px rgba(0,0,0,0.25);
      transition: 0.2s;
    }
    #cs-global-admin-btn:hover {
      transform: scale(1.04);
    }

    #cs-nav-links {
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      gap: 5px;
    }

    .cs-nav-btn {
      color: #f1f5f9;
      text-decoration: none;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 5px 9px;
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.09);
      border: 1px solid rgba(255, 255, 255, 0.12);
      transition: all 0.2s ease;
      white-space: nowrap;
      cursor: pointer;
    }

    .cs-nav-btn:hover {
      background: rgba(255, 255, 255, 0.22);
      color: #ffffff;
    }

    .cs-nav-btn.cs-active,
    .cs-nav-help.cs-active {
      background: #facc15 !important;
      color: #0f172a !important;
      font-weight: 700 !important;
      border-color: #fde047 !important;
      box-shadow: 0 2px 10px rgba(250, 204, 21, 0.55) !important;
    }

    .cs-nav-help {
      border: 1px solid #34d399;
      color: #a7f3d0;
    }

    #cs-admin-modal {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.75);
      z-index: 10000;
      justify-content: center;
      align-items: center;
      padding: 15px;
      font-family: 'Noto Sans Sinhala', sans-serif;
    }

    .cs-admin-box {
      background: #ffffff;
      width: 100%;
      max-width: 540px;
      max-height: 90vh;
      overflow-y: auto;
      border-radius: 14px;
      padding: 20px;
      box-shadow: 0 15px 35px rgba(0,0,0,0.3);
      color: #1e293b;
    }

    .cs-admin-hdr {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 10px;
      margin-bottom: 14px;
    }

    .cs-fld { margin-bottom: 10px; }
    .cs-fld label { display: block; font-size: 12px; font-weight: 700; margin-bottom: 4px; color: #334155; }
    .cs-fld input { width: 100%; padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 7px; font-size: 13px; }
    .cs-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .cs-quick-links { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 14px; }
    .cs-quick-links a { background: #f1f5f9; color: #0f172a; text-decoration: none; font-size: 11px; font-weight: 700; padding: 6px 8px; border-radius: 6px; text-align: center; border: 1px solid #cbd5e1; }
    .cs-quick-links a:hover { background: #facc15; }

    #cs-unified-footer {
      background: #0f172a;
      color: #cbd5e1;
      text-align: center;
      padding: 24px 16px 85px 16px;
      margin-top: 40px;
      border-top: 2px solid #0f766e;
      font-family: 'Noto Sans Sinhala', sans-serif;
      font-size: 13px;
    }

    #cs-footer-links {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px 18px;
      margin-bottom: 12px;
    }

    #cs-footer-links a {
      color: #38bdf8;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.2s;
    }

    #cs-footer-links a:hover {
      color: #facc15;
      text-decoration: underline;
    }

    #cs-bottom-left {
      position: fixed;
      bottom: 14px;
      left: 14px;
      z-index: 9995;
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-family: 'Noto Sans Sinhala', sans-serif;
    }

    .cs-pill-box {
      background: #0f172a;
      color: #f8fafc;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 6px 12px;
      font-size: 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
    }

    .cs-dot {
      width: 8px;
      height: 8px;
      background: #22c55e;
      border-radius: 50%;
      display: inline-block;
      animation: cs-pulse 1.5s infinite;
    }

    @keyframes cs-pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }

    .cs-lang-btn {
      background: #1e293b;
      color: #e2e8f0;
      border: 1px solid #475569;
      border-radius: 6px;
      padding: 3px 8px;
      font-size: 11px;
      cursor: pointer;
      font-weight: 600;
      transition: 0.2s;
    }

    .cs-lang-btn:hover {
      background: #0f766e;
      color: #fff;
      border-color: #14b8a6;
    }

    #cs-ai-trigger {
      position: fixed;
      bottom: 14px;
      right: 14px;
      z-index: 9996;
      background: linear-gradient(135deg, #0f766e 0%, #10b981 100%);
      color: #ffffff;
      border: none;
      border-radius: 9999px;
      padding: 11px 18px;
      font-size: 13px;
      font-weight: 700;
      font-family: 'Noto Sans Sinhala', sans-serif;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(15, 118, 110, 0.45);
      display: flex;
      align-items: center;
      gap: 8px;
      transition: transform 0.2s;
    }

    #cs-ai-trigger:hover { transform: scale(1.04); }

    #cs-ai-window {
      position: fixed;
      bottom: 70px;
      right: 14px;
      width: 340px;
      max-width: calc(100vw - 28px);
      height: 440px;
      background: #ffffff;
      border-radius: 16px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25);
      border: 1px solid #e2e8f0;
      z-index: 9999;
      display: none;
      flex-direction: column;
      overflow: hidden;
      font-family: 'Noto Sans Sinhala', sans-serif;
    }

    #cs-ai-header {
      background: linear-gradient(90deg, #0f172a 0%, #0f766e 100%);
      color: #ffffff;
      padding: 12px 14px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    #cs-ai-messages {
      flex: 1;
      padding: 12px;
      overflow-y: auto;
      background: #f8fafc;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 13px;
    }

    .cs-msg-ai {
      background: #ffffff;
      color: #1e293b;
      border: 1px solid #e2e8f0;
      padding: 9px 12px;
      border-radius: 12px 12px 12px 2px;
      align-self: flex-start;
      max-width: 85%;
      line-height: 1.5;
    }

    .cs-msg-user {
      background: #0f766e;
      color: #ffffff;
      padding: 9px 12px;
      border-radius: 12px 12px 2px 12px;
      align-self: flex-end;
      max-width: 85%;
      line-height: 1.5;
    }

    #cs-ai-input-row {
      padding: 8px;
      background: #ffffff;
      border-top: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    #cs-ai-input {
      flex: 1;
      border: 1px solid #cbd5e1;
      border-radius: 9999px;
      padding: 7px 12px;
      font-size: 12px;
      outline: none;
    }

    .cs-icon-btn {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
    }

    .goog-te-banner-frame.skiptranslate,
    #goog-gt-tt {
      display: none !important;
    }
    body { top: 0px !important; }
  `;
  document.head.appendChild(style);

  const navItems = [
    { name: "🏠 මුල් පිටුව", href: "index.html" },
    { name: "💼 රැකියා", href: "jobs.html" },
    { name: "🛠️ සේවා", href: "services.html" },
    { name: "💍 මංගල", href: "marriage.html", alt: "matrimony.html" },
    { name: "📚 පොත්", href: "books.html" },
    { name: "🎵 ගීත", href: "music.html" },
    { name: "🎨 නිර්මාණ", href: "art.html", alt: "creations.html" },
    { name: "💻 Software", href: "software.html" },
    { name: "🤝 උදව්", href: "help.html", isHelp: true }
  ];

  let rawPath = window.location.pathname.split("/").pop() || "index.html";
  rawPath = rawPath.split("?")[0].split("#")[0].toLowerCase();
  if (!rawPath || rawPath === "") rawPath = "index.html";

  const nav = document.createElement("nav");
  nav.id = "cs-unified-nav";
  const linksHtml = navItems.map(item => {
    const isActive = (rawPath === item.href) || (item.alt && rawPath === item.alt);
    const cls = `cs-nav-btn ${item.isHelp ? "cs-nav-help" : ""} ${isActive ? "cs-active" : ""}`;
    return `<a href="${item.href}" class="${cls}">${item.name}</a>`;
  }).join("");

  nav.innerHTML = `
    <div id="cs-nav-inner">
      <div id="cs-brand-wrap">
        <a href="index.html" id="cs-brand">CheapSite<span>.lk</span></a>
        <button type="button" id="cs-global-admin-btn">${window.csIsAdmin ? "⚙️ Admin Panel" : "🔒 Admin"}</button>
      </div>
      <div id="cs-nav-links">
        ${linksHtml}
      </div>
    </div>
  `;
  document.body.insertBefore(nav, document.body.firstChild);

  const adminModal = document.createElement("div");
  adminModal.id = "cs-admin-modal";
  adminModal.innerHTML = `
    <div class="cs-admin-box">
      <div class="cs-admin-hdr">
        <h3 style="margin:0; font-size:16px;">🛡️ CheapSite.lk පොදු Admin පුවරුව</h3>
        <span id="cs-admin-close" style="font-size:22px; cursor:pointer; font-weight:bold; color:#64748b;">&times;</span>
      </div>

      <div id="cs-admin-login-view">
        <div class="cs-fld">
          <label>Admin මුරපදය (Password):</label>
          <input type="password" id="cs-global-pass" placeholder="මුරපදය ඇතුළත් කරන්න..." />
        </div>
        <button type="button" id="cs-global-login-submit" style="width:100%; background:#0f766e; color:white; border:none; padding:10px; border-radius:8px; font-weight:700; cursor:pointer;">🔓 Login වන්න</button>
      </div>

      <div id="cs-admin-panel-view" style="display:none;">
        <div style="background:#ecfdf5; border:1px solid #10b981; padding:8px 12px; border-radius:8px; font-size:12px; color:#065f46; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center;">
          <span>✅ Admin Mode සක්‍රීයයි (සියලුම පිටුවල Approve/Delete බටන් දැන් පෙනේ)</span>
          <button type="button" id="cs-global-logout-btn" style="background:#ef4444; color:white; border:none; padding:4px 10px; border-radius:5px; font-size:11px; font-weight:700; cursor:pointer;">Logout</button>
        </div>

        <div style="font-size:12px; font-weight:700; margin-bottom:6px; color:#334155;">📂 අනුමැතියට ඇති දැන්වීම් පරීක්ෂා කිරීමට පිටුව තෝරන්න:</div>
        <div class="cs-quick-links">
          <a href="index.html">🏠 මුල් පිටුව</a>
          <a href="jobs.html">💼 රැකියා</a>
          <a href="services.html">🛠️ සේවා</a>
          <a href="marriage.html">💍 මංගල</a>
          <a href="books.html">📚 පොත්</a>
          <a href="music.html">🎵 ගීත</a>
          <a href="art.html">🎨 නිර්මාණ</a>
          <a href="software.html">💻 Software</a>
          <a href="help.html">🤝 උදව්</a>
        </div>

        <div style="border-top:1px solid #e2e8f0; padding-top:12px; margin-top:8px;">
          <h4 style="font-size:14px; margin-bottom:10px; color:#0f172a;">🏦 බැංකු, PayHere සහ ගාස්තු සැකසුම් (Settings)</h4>
          <div class="cs-grid-2">
            <div class="cs-fld"><label>සාමාන්‍ය ගාස්තුව (Rs.):</label><input type="number" id="cs-set-fee" value="500" /></div>
            <div class="cs-fld"><label>Featured ගාස්තුව (Rs.):</label><input type="number" id="cs-set-featured" value="1500" /></div>
          </div>
          <div class="cs-fld"><label>PayHere Merchant ID:</label><input type="text" id="cs-set-payhere" placeholder="උදා: 122XXXX" /></div>
          <div class="cs-grid-2">
            <div class="cs-fld"><label>බැංකුවේ නම:</label><input type="text" id="cs-set-bank" value="ලංකා බැංකුව (Bank of Ceylon)" /></div>
            <div class="cs-fld"><label>ශාඛාව:</label><input type="text" id="cs-set-branch" value="අනුරාධපුර නගර ශාඛාව" /></div>
          </div>
          <div class="cs-grid-2">
            <div class="cs-fld"><label>ගිණුම් හිමියාගේ නම:</label><input type="text" id="cs-set-accname" value="ඩබ්.එම්.ආර්.බී. විජේසිංහ" /></div>
            <div class="cs-fld"><label>ගිණුම් අංකය:</label><input type="text" id="cs-set-accno" value="76747462" /></div>
          </div>
          <div class="cs-fld"><label>Admin WhatsApp අංකය (94 සමඟ):</label><input type="text" id="cs-set-wa" value="94776216546" /></div>
          <button type="button" id="cs-save-settings-btn" style="width:100%; background:#facc15; color:#0f172a; border:none; padding:10px; border-radius:8px; font-weight:700; cursor:pointer;">💾 සැකසුම් සුරකින්න (Save Settings)</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(adminModal);

  function updateAdminModalView() {
    const isLogged = localStorage.getItem("cs_admin_logged") === "true";
    document.getElementById("cs-admin-login-view").style.display = isLogged ? "none" : "block";
    document.getElementById("cs-admin-panel-view").style.display = isLogged ? "block" : "none";
    if (isLogged) loadGlobalPaymentSettings();
  }

  document.getElementById("cs-global-admin-btn").onclick = () => {
    updateAdminModalView();
    adminModal.style.display = "flex";
  };

  document.getElementById("cs-admin-close").onclick = () => {
    adminModal.style.display = "none";
  };

  document.getElementById("cs-global-login-submit").onclick = () => {
    const pass = document.getElementById("cs-global-pass").value.trim();
    if (pass === ADMIN_PASS) {
      localStorage.setItem("cs_admin_logged", "true");
      document.getElementById("cs-global-pass").value = "";
      broadcastAdminState();
      updateAdminModalView();
    } else {
      alert("❌ මුරපදය වැරදියි!");
    }
  };

  document.getElementById("cs-global-pass").addEventListener("keypress", e => {
    if (e.key === "Enter") document.getElementById("cs-global-login-submit").click();
  });

  document.getElementById("cs-global-logout-btn").onclick = () => {
    localStorage.removeItem("cs_admin_logged");
    broadcastAdminState();
    adminModal.style.display = "none";
  };

  function cleanOldElements() {
    const allUnified = document.querySelectorAll("#cs-unified-nav");
    for (let i = 1; i < allUnified.length; i++) allUnified[i].remove();

    document.querySelectorAll("nav, header").forEach(el => {
      if (el.id !== "cs-unified-nav" && !el.closest("#cs-unified-nav")) {
        if (el.offsetTop < 250 && el.offsetHeight < 180) {
          el.style.setProperty("display", "none", "important");
        }
      }
    });

    document.querySelectorAll("footer").forEach(el => {
      if (el.id !== "cs-unified-footer") {
        el.style.setProperty("display", "none", "important");
      }
    });

    document.querySelectorAll("button, a").forEach(el => {
      if (el.closest("#cs-unified-nav") || el.closest("#cs-admin-modal") || el.closest("#cs-ai-window")) return;
      const txt = (el.innerText || "").trim();
      const onclickAttr = el.getAttribute("onclick") || "";
      if (
        el.id === "adminLoginBtn" ||
        onclickAttr.includes("openLoginModal") ||
        onclickAttr.includes("openAdminPanel") ||
        txt === "🔒 Admin" ||
        txt === "🔒 Help Admin" ||
        txt === "🔒 Service Admin" ||
        txt === "🔒 Marriage Admin"
      ) {
        el.style.setProperty("display", "none", "important");
      }
    });
  }
  cleanOldElements();
  window.addEventListener("DOMContentLoaded", cleanOldElements);
  setTimeout(cleanOldElements, 600);

  const footer = document.createElement("footer");
  footer.id = "cs-unified-footer";
  footer.innerHTML = `
    <div id="cs-footer-links">
      <a href="about.html">About Us</a>
      <a href="contact.html">Contact Us</a>
      <a href="privacy.html">Privacy Policy</a>
      <a href="terms.html">Terms & Refund Policy</a>
    </div>
    <div style="color: #94a3b8; font-size: 12px;">
      © 2026 CheapSite.lk - සියලුම හිමිකම් ඇවිරිණි. | No. 15, Pubudupura, Anuradhapura | 📞 077 621 6546
    </div>
  `;
  document.body.appendChild(footer);

  const bottomLeft = document.createElement("div");
  bottomLeft.id = "cs-bottom-left";
  bottomLeft.innerHTML = `
    <div class="cs-pill-box">
      <span class="cs-dot"></span>
      <span>Online: <strong id="cs-online-count">1</strong></span>
      <span>|</span>
      <span>Views: <strong id="cs-views-count">1</strong></span>
    </div>
    <div class="cs-pill-box" id="cs-lang-bar">
      <span>🌐 භාෂාව:</span>
      <button type="button" class="cs-lang-btn" onclick="csSetLang('si')">🇱🇰 සිංහල</button>
      <button type="button" class="cs-lang-btn" onclick="csSetLang('en')">🇬🇧 English</button>
      <span id="cs-auto-country-btn"></span>
    </div>
    <div id="google_translate_element" style="display:none;"></div>
  `;
  document.body.appendChild(bottomLeft);

  window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement({ pageLanguage: "si", autoDisplay: false }, "google_translate_element");
  };
  const gtScript = document.createElement("script");
  gtScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  document.body.appendChild(gtScript);

  window.csSetLang = function (langCode) {
    if (langCode === "si") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      location.reload();
      return;
    }
    const select = document.querySelector(".goog-te-combo");
    if (select) {
      select.value = langCode;
      select.dispatchEvent(new Event("change"));
    } else {
      document.cookie = `googtrans=/si/${langCode}; path=/;`;
      location.reload();
    }
  };

  const countryLangMap = {
    JP: { code: "ja", label: "🇯🇵 日本語" },
    KR: { code: "ko", label: "🇰🇷 한국어" },
    AE: { code: "ar", label: "🇦🇪 العربية" },
    SA: { code: "ar", label: "🇸🇦 العربية" },
    IT: { code: "it", label: "🇮🇹 Italiano" },
    FR: { code: "fr", label: "🇫🇷 Français" },
    DE: { code: "de", label: "🇩🇪 Deutsch" },
    IN: { code: "ta", label: "🇮🇳 தமிழ்" },
    CN: { code: "zh-CN", label: "🇨🇳 中文" },
    RU: { code: "ru", label: "🇷🇺 Русский" }
  };

  fetch("https://ipapi.co/json/")
    .then(res => res.json())
    .then(data => {
      const info = countryLangMap[data.country_code];
      if (info) {
        document.getElementById("cs-auto-country-btn").innerHTML =
          `<button type="button" class="cs-lang-btn" onclick="csSetLang('${info.code}')">${info.label}</button>`;
      }
    })
    .catch(() => {});

  let compatDb = null;

  function initFirebaseCompat() {
    if (typeof firebase === "undefined") {
      const s1 = document.createElement("script");
      s1.src = "https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js";
      s1.onload = () => {
        const s2 = document.createElement("script");
        s2.src = "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js";
        s2.onload = connectFirestoreServices;
        document.head.appendChild(s2);
      };
      document.head.appendChild(s1);
    } else {
      connectFirestoreServices();
    }
  }

  function connectFirestoreServices() {
    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
      }
      compatDb = firebase.firestore();
      const statsRef = compatDb.collection("site_stats").doc("global");

      if (!sessionStorage.getItem("cs_counted")) {
        statsRef.set({ views: firebase.firestore.FieldValue.increment(1) }, { merge: true });
        sessionStorage.setItem("cs_counted", "1");
      }

      statsRef.onSnapshot(doc => {
        if (doc.exists && doc.data().views) {
          document.getElementById("cs-views-count").innerText = doc.data().views.toLocaleString();
        }
      });

      const sessionId = sessionStorage.getItem("cs_sid") || ("u_" + Math.random().toString(36).substr(2, 9));
      sessionStorage.setItem("cs_sid", sessionId);
      const presenceRef = compatDb.collection("online_users").doc(sessionId);

      function pingPresence() {
        presenceRef.set({ lastSeen: Date.now() });
      }
      pingPresence();
      setInterval(pingPresence, 25000);

      compatDb.collection("online_users").onSnapshot(snap => {
        const now = Date.now();
        let active = 0;
        snap.forEach(d => {
          if (now - (d.data().lastSeen || 0) < 60000) active++;
        });
        document.getElementById("cs-online-count").innerText = Math.max(1, active);
      });
    } catch (e) {}
  }
  initFirebaseCompat();

  async function loadGlobalPaymentSettings() {
    if (!compatDb) return;
    try {
      const snap = await compatDb.collection("settings").doc("payment").get();
      if (snap.exists) {
        const d = snap.data();
        if (d.adFeeAmount !== undefined) document.getElementById("cs-set-fee").value = d.adFeeAmount;
        if (d.featuredFeeAmount !== undefined) document.getElementById("cs-set-featured").value = d.featuredFeeAmount;
        if (d.payhereMerchantId !== undefined) document.getElementById("cs-set-payhere").value = d.payhereMerchantId;
        if (d.bankName) document.getElementById("cs-set-bank").value = d.bankName;
        if (d.branch) document.getElementById("cs-set-branch").value = d.branch;
        if (d.accName) document.getElementById("cs-set-accname").value = d.accName;
        if (d.accNo) document.getElementById("cs-set-accno").value = d.accNo;
        if (d.adminWhatsapp) document.getElementById("cs-set-wa").value = d.adminWhatsapp;
      }
    } catch (e) {}
  }

  document.getElementById("cs-save-settings-btn").onclick = async () => {
    if (!compatDb) return alert("Firebase සම්බන්ධ වෙමින් පවතී. මොහොතකින් නැවත උත්සාහ කරන්න.");
    const payload = {
      adFeeAmount: Number(document.getElementById("cs-set-fee").value) || 500,
      featuredFeeAmount: Number(document.getElementById("cs-set-featured").value) || 1500,
      payhereMerchantId: document.getElementById("cs-set-payhere").value.trim(),
      bankName: document.getElementById("cs-set-bank").value.trim(),
      branch: document.getElementById("cs-set-branch").value.trim(),
      accName: document.getElementById("cs-set-accname").value.trim(),
      accNo: document.getElementById("cs-set-accno").value.trim(),
      adminWhatsapp: document.getElementById("cs-set-wa").value.replace(/[^0-9]/g, "") || "94776216546"
    };
    try {
      await compatDb.collection("settings").doc("payment").set(payload, { merge: true });
      alert("✅ සියලුම බැංකු, PayHere සහ ගාස්තු සැකසුම් සාර්ථකව සුරැකිණි!");
    } catch (err) {
      alert("❌ දෝෂයකි: " + err.message);
    }
  };

  let voiceEnabled = true;

  const aiTrigger = document.createElement("button");
  aiTrigger.type = "button";
  aiTrigger.id = "cs-ai-trigger";
  aiTrigger.innerHTML = `🤖 AI සහායක (Voice)`;
  document.body.appendChild(aiTrigger);

  const aiWindow = document.createElement("div");
  aiWindow.id = "cs-ai-window";
  aiWindow.innerHTML = `
    <div id="cs-ai-header">
      <div>
        <div style="font-weight:700; font-size:14px;">🤖 CheapSite.lk AI සහායක</div>
        <div style="font-size:10px; opacity:0.9;">කටහඬින් හෝ ටයිප් කර අසන්න</div>
      </div>
      <div style="display:flex; gap:6px;">
        <button type="button" id="cs-voice-toggle" title="Voice On/Off" style="background:rgba(255,255,255,0.2); border:none; color:#fff; border-radius:6px; padding:4px 8px; cursor:pointer;">🔊</button>
        <button type="button" id="cs-ai-close" style="background:none; border:none; color:#fff; font-size:18px; cursor:pointer;">&times;</button>
      </div>
    </div>
    <div id="cs-ai-messages">
      <div class="cs-msg-ai">ආයුබෝවන්! CheapSite.lk වෙත සාදරයෙන් පිළිගනිමු. රැකියා, සේවා, මංගල, පොත්, මෘදුකාංග හෝ උදව් (Help) ගැන ඕනෑම දෙයක් මගෙන් අහන්න!</div>
    </div>
    <div id="cs-ai-input-row">
      <button type="button" id="cs-mic-btn" class="cs-icon-btn" style="background:#fee2e2; color:#dc2626;" title="කටහඬින් අසන්න">🎤</button>
      <input type="text" id="cs-ai-input" placeholder="ප්‍රශ්නය මෙතන ලියන්න..." />
      <button type="button" id="cs-send-btn" class="cs-icon-btn" style="background:#0f766e; color:#fff;">➤</button>
    </div>
  `;
  document.body.appendChild(aiWindow);

  aiTrigger.onclick = () => {
    aiWindow.style.display = aiWindow.style.display === "flex" ? "none" : "flex";
  };
  document.getElementById("cs-ai-close").onclick = () => {
    aiWindow.style.display = "none";
    window.speechSynthesis && window.speechSynthesis.cancel();
  };
  document.getElementById("cs-voice-toggle").onclick = function () {
    voiceEnabled = !voiceEnabled;
    this.innerText = voiceEnabled ? "🔊" : "🔇";
    if (!voiceEnabled && window.speechSynthesis) window.speechSynthesis.cancel();
  };

  function speakText(text) {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*#_`]/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    const hasSinhala = /[\u0D80-\u0DFF]/.test(cleanText);
    utterance.lang = hasSinhala ? "si-LK" : "en-US";
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  }

  async function sendToAI() {
    const input = document.getElementById("cs-ai-input");
    const msgBox = document.getElementById("cs-ai-messages");
    const prompt = input.value.trim();
    if (!prompt) return;

    msgBox.innerHTML += `<div class="cs-msg-user">${prompt}</div>`;
    input.value = "";
    msgBox.scrollTop = msgBox.scrollHeight;

    const loadingId = "cs-load-" + Date.now();
    msgBox.innerHTML += `<div class="cs-msg-ai" id="${loadingId}">සිතමින් පවතී...</div>`;
    msgBox.scrollTop = msgBox.scrollHeight;

    try {
      const res = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      const reply = data.reply || "සමාවෙන්න, පිළිතුරක් ලබාගත නොහැකි විය.";
      document.getElementById(loadingId).innerText = reply;
      speakText(reply);
    } catch (err) {
      document.getElementById(loadingId).innerText = "සම්බන්ධතා දෝෂයකි. නැවත උත්සාහ කරන්න.";
    }
    msgBox.scrollTop = msgBox.scrollHeight;
  }

  document.getElementById("cs-send-btn").onclick = sendToAI;
  document.getElementById("cs-ai-input").addEventListener("keypress", e => {
    if (e.key === "Enter") sendToAI();
  });

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = "si-LK";
    recognition.interimResults = false;

    const micBtn = document.getElementById("cs-mic-btn");
    micBtn.onclick = () => {
      try {
        recognition.start();
        micBtn.style.background = "#dc2626";
        micBtn.style.color = "#ffffff";
      } catch (e) {}
    };

    recognition.onresult = event => {
      const transcript = event.results[0][0].transcript;
      document.getElementById("cs-ai-input").value = transcript;
      sendToAI();
    };

    recognition.onend = () => {
      micBtn.style.background = "#fee2e2";
      micBtn.style.color = "#dc2626";
    };
  }

  broadcastAdminState();
})();
