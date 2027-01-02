// CheapSite.lk Global Script - Unified Navigation, Action Bar Restoration, Mobile Responsive, Live Counter, Language Switcher, Voice AI & Global Footer
(function () {
  if (window.__CS_GLOBAL_LOADED__) return;
  window.__CS_GLOBAL_LOADED__ = true;

  const WORKER_URL = "https://dawn-mud-6f84.ranjikekirawa.workers.dev";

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

  // Remove any previously injected elements
  document.querySelectorAll("#cs-unified-nav, #cs-action-bar, #cs-bottom-left, #cs-ai-trigger, #cs-ai-window, #cs-unified-footer").forEach(el => el.remove());

  // 1. Inject Google Font & Global Responsive CSS
  const style = document.createElement("style");
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Sinhala:wght@400;600;700&display=swap');

    html, body {
      max-width: 100%;
      overflow-x: hidden;
    }

    /* Hide all old page navbars and top headers so ONLY the unified bar shows */
    body > nav:not(#cs-unified-nav),
    body > header:first-of-type:not(#cs-unified-nav),
    body > div > nav:not(#cs-unified-nav),
    body > div > header:first-of-type:not(#cs-unified-nav) {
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
      padding: 9px 16px;
    }

    #cs-nav-inner {
      max-width: 1360px;
      margin: 0 auto;
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      overflow-x: auto;
    }

    #cs-brand {
      font-size: 1.35rem;
      font-weight: 700;
      color: #ffffff;
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 4px;
      white-space: nowrap;
      flex-shrink: 0;
    }

    #cs-brand span {
      color: #facc15;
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
      font-size: 0.8rem;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: 9999px;
      background: rgba(255, 255, 255, 0.09);
      border: 1px solid rgba(255, 255, 255, 0.12);
      transition: all 0.2s ease;
      white-space: nowrap;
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

    /* Restored Action Bar (Admin & Post Buttons) */
    #cs-action-bar {
      background: #f8fafc;
      border-bottom: 1px solid #e2e8f0;
      padding: 8px 16px;
      font-family: 'Noto Sans Sinhala', sans-serif;
    }

    #cs-action-inner {
      max-width: 1360px;
      margin: 0 auto;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
    }

    .cs-act-btn {
      border: none;
      border-radius: 8px;
      padding: 7px 14px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.2s;
      font-family: 'Noto Sans Sinhala', sans-serif;
      box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    }

    .cs-act-btn:hover {
      transform: translateY(-1px);
      filter: brightness(1.05);
    }

    .cs-act-primary {
      background: #0f766e;
      color: #ffffff;
    }

    .cs-act-admin {
      background: #1e293b;
      color: #f8fafc;
      border: 1px solid #334155;
    }

    /* Unified Global Footer */
    #cs-unified-footer {
      background: #0f172a;
      color: #cbd5e1;
      text-align: center;
      padding: 24px 16px 90px 16px;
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

    /* Bottom Left: Live Viewer & Language Bar */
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

    /* Bottom Right: Floating Voice AI Chatbot */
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

    #cs-ai-trigger:hover {
      transform: scale(1.04);
    }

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

    /* Hide Google Translate Top Banner */
    .goog-te-banner-frame.skiptranslate,
    #goog-gt-tt {
      display: none !important;
    }
    body {
      top: 0px !important;
    }

    /* Mobile Responsive Fixes */
    @media (max-width: 768px) {
      #cs-unified-nav {
        padding: 8px 10px;
      }
      #cs-nav-inner {
        flex-wrap: wrap;
        justify-content: center;
        gap: 6px;
        overflow-x: visible;
      }
      #cs-brand {
        font-size: 1.2rem;
        width: 100%;
        justify-content: center;
        margin-bottom: 2px;
      }
      #cs-nav-links {
        flex-wrap: wrap;
        justify-content: center;
        gap: 4px;
      }
      .cs-nav-btn {
        font-size: 0.72rem;
        padding: 4px 8px;
      }
      #cs-action-inner {
        justify-content: center;
      }
      .cs-act-btn {
        font-size: 12px;
        padding: 6px 10px;
      }
      #cs-bottom-left {
        bottom: 8px;
        left: 8px;
        gap: 4px;
      }
      .cs-pill-box {
        padding: 4px 8px;
        font-size: 10px;
        gap: 5px;
      }
      .cs-lang-btn {
        padding: 2px 6px;
        font-size: 10px;
      }
      #cs-ai-trigger {
        bottom: 8px;
        right: 8px;
        padding: 8px 12px;
        font-size: 11px;
      }
      #cs-unified-footer {
        padding-bottom: 100px;
      }
    }
  `;
  document.head.appendChild(style);

  // 2. Build Unified Navigation Bar
  const navItems = [
    { name: "🏠 මුල් පිටුව", href: "index.html" },
    { name: "💼 රැකියා (Jobs)", href: "jobs.html" },
    { name: "🛠️ සේවා (Services)", href: "services.html" },
    { name: "💍 මංගල (Marriage)", href: "marriage.html", alt: "matrimony.html" },
    { name: "📚 පොත් (Books)", href: "books.html" },
    { name: "🎵 ගීත (Music)", href: "music.html" },
    { name: "🎨 නිර්මාණ (Art)", href: "art.html", alt: "creations.html" },
    { name: "💻 මෘදුකාංග (Software)", href: "software.html" },
    { name: "🤝 උදව් (Help)", href: "help.html", isHelp: true }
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
      <a href="index.html" id="cs-brand">CheapSite<span>.lk</span></a>
      <div id="cs-nav-links">${linksHtml}</div>
    </div>
  `;
  document.body.insertBefore(nav, document.body.firstChild);

  // 2.2 Restore Hidden Admin & Action Buttons Automatically across ALL pages
  function restoreActionButtonsAndFixPages() {
    const allUnified = document.querySelectorAll("#cs-unified-nav");
    for (let i = 1; i < allUnified.length; i++) {
      allUnified[i].remove();
    }

    const extractedButtons = [];
    const seenLabels = new Set();

    document.querySelectorAll("nav, header").forEach(el => {
      if (el.id !== "cs-unified-nav" && !el.closest("#cs-unified-nav")) {
        el.querySelectorAll("button, a").forEach(btn => {
          const txt = (btn.innerText || "").trim();
          const onclickAttr = btn.getAttribute("onclick") || "";
          const isImportant =
            txt.includes("Admin") ||
            txt.includes("පරිපාලක") ||
            txt.includes("දමන්න") ||
            txt.includes("පළ කරන්න") ||
            txt.includes("ඉල්ලීම") ||
            txt.includes("විකුණන්න") ||
            onclickAttr.toLowerCase().includes("admin") ||
            onclickAttr.toLowerCase().includes("modal") ||
            onclickAttr.toLowerCase().includes("post") ||
            onclickAttr.toLowerCase().includes("request");

          if (isImportant && txt.length > 1 && !seenLabels.has(txt)) {
            seenLabels.add(txt);
            extractedButtons.push({
              text: txt,
              isAdmin: txt.includes("Admin") || txt.includes("පරිපාලක") || onclickAttr.toLowerCase().includes("admin"),
              originalBtn: btn
            });
          }
        });

        if (el.offsetTop < 250 && el.offsetHeight < 180) {
          el.style.setProperty("display", "none", "important");
        }
      }
    });

    // Direct bindings for help.html
    if (rawPath === "help.html") {
      if (!seenLabels.has("+ නව උදව් ඉල්ලීමක් ඉදිරිපත් කරන්න")) {
        extractedButtons.unshift({
          text: "+ නව උදව් ඉල්ලීමක් ඉදිරිපත් කරන්න",
          isAdmin: false,
          customClick: () => {
            if (typeof window.openRequestModal === "function") {
              window.openRequestModal();
            } else {
              const m = document.getElementById("requestModal");
              if (m) { m.classList.remove("hidden"); m.classList.add("flex"); }
            }
          }
        });
      }
      if (!Array.from(seenLabels).some(l => l.includes("Admin"))) {
        extractedButtons.push({
          text: "🔒 Help Admin",
          isAdmin: true,
          customClick: () => {
            if (typeof window.openAdminPanel === "function") {
              window.openAdminPanel();
            }
          }
        });
      }
    }

    // Build Action Bar if any Admin or Post buttons were found
    if (extractedButtons.length > 0 && !document.getElementById("cs-action-bar")) {
      const actionBar = document.createElement("div");
      actionBar.id = "cs-action-bar";
      const inner = document.createElement("div");
      inner.id = "cs-action-inner";

      extractedButtons.forEach(item => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `cs-act-btn ${item.isAdmin ? "cs-act-admin" : "cs-act-primary"}`;
        b.innerText = item.text;
        b.onclick = () => {
          if (item.customClick) {
            item.customClick();
          } else if (item.originalBtn) {
            item.originalBtn.click();
          }
        };
        inner.appendChild(b);
      });

      actionBar.appendChild(inner);
      nav.insertAdjacentElement("afterend", actionBar);
    }

    // Hide "Local Mode (Firebase Config දමන්න)" badge on services.html & marriage.html
    document.querySelectorAll("span, div, p, badge").forEach(el => {
      if (el.children.length === 0 && el.innerText && el.innerText.includes("Local Mode")) {
        el.style.setProperty("display", "none", "important");
      }
    });

    // Clarify books.html button labels
    if (rawPath === "books.html") {
      document.querySelectorAll("button, a").forEach(el => {
        const t = (el.innerText || "").trim();
        if (t.includes("අත්පිටපත E-Book / PDF කරගන්න")) {
          el.innerText = "🎨 E-Book / Cover Design සාදා ගැනීමට (අමතර සේවාව - Rs. 1,500)";
        } else if (t.includes("පොතක් විකුණන්න")) {
          el.innerText = "✍️ ඔබේ පොත නොමිලේ පළ කර විකුණන්න (10% කොමිස්)";
        }
      });
    }

    // Hide old static footers so only our unified footer displays
    document.querySelectorAll("footer").forEach(el => {
      if (el.id !== "cs-unified-footer") {
        el.style.setProperty("display", "none", "important");
      }
    });
  }

  restoreActionButtonsAndFixPages();
  window.addEventListener("DOMContentLoaded", restoreActionButtonsAndFixPages);
  setTimeout(restoreActionButtonsAndFixPages, 600);

  // 2.5 Build Unified Global Footer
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
      © 2026 CheapSite.lk - සියලුම හිමිකම් ඇවිරිණි. | No. 15, Pubudupura, Anuradhapura
    </div>
  `;
  document.body.appendChild(footer);

  // 3. Build Bottom-Left Live Counter & IP Country Language Switcher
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
      <button class="cs-lang-btn" onclick="csSetLang('si')">🇱🇰 සිංහල</button>
      <button class="cs-lang-btn" onclick="csSetLang('en')">🇬🇧 English</button>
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
          `<button class="cs-lang-btn" onclick="csSetLang('${info.code}')">${info.label}</button>`;
      }
    })
    .catch(() => {});

  // 4. Live Viewer & Total Views via Firebase Firestore
  function initLiveCounter() {
    if (typeof firebase === "undefined") {
      const s1 = document.createElement("script");
      s1.src = "https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js";
      s1.onload = () => {
        const s2 = document.createElement("script");
        s2.src = "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js";
        s2.onload = connectFirestoreCounter;
        document.head.appendChild(s2);
      };
      document.head.appendChild(s1);
    } else {
      connectFirestoreCounter();
    }
  }

  function connectFirestoreCounter() {
    try {
      if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
      }
      const db = firebase.firestore();
      const statsRef = db.collection("site_stats").doc("global");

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
      const presenceRef = db.collection("online_users").doc(sessionId);

      function pingPresence() {
        presenceRef.set({ lastSeen: Date.now() });
      }
      pingPresence();
      setInterval(pingPresence, 25000);

      db.collection("online_users").onSnapshot(snap => {
        const now = Date.now();
        let active = 0;
        snap.forEach(d => {
          if (now - (d.data().lastSeen || 0) < 60000) active++;
        });
        document.getElementById("cs-online-count").innerText = Math.max(1, active);
      });
    } catch (e) {}
  }
  initLiveCounter();

  // 5. Floating Voice AI Chatbot
  let voiceEnabled = true;

  const aiTrigger = document.createElement("button");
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
        <button id="cs-voice-toggle" title="Voice On/Off" style="background:rgba(255,255,255,0.2); border:none; color:#fff; border-radius:6px; padding:4px 8px; cursor:pointer;">🔊</button>
        <button id="cs-ai-close" style="background:none; border:none; color:#fff; font-size:18px; cursor:pointer;">&times;</button>
      </div>
    </div>
    <div id="cs-ai-messages">
      <div class="cs-msg-ai">ආයුබෝවන්! CheapSite.lk වෙත සාදරයෙන් පිළිගනිමු. රැකියා, සේවා, මංගල, පොත්, මෘදුකාංග හෝ උදව් (Help) ගැන ඕනෑම දෙයක් මගෙන් අහන්න!</div>
    </div>
    <div id="cs-ai-input-row">
      <button id="cs-mic-btn" class="cs-icon-btn" style="background:#fee2e2; color:#dc2626;" title="කටහඬින් අසන්න">🎤</button>
      <input type="text" id="cs-ai-input" placeholder="ප්‍රශ්නය මෙතන ලියන්න..." />
      <button id="cs-send-btn" class="cs-icon-btn" style="background:#0f766e; color:#fff;">➤</button>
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
})();
