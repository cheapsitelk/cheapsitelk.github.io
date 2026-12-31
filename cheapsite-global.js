// CheapSite.lk Global Script (Voice AI Assistant + IP Auto Language Switcher + Live Firebase Counter)
(function () {
    // 1. CONFIGURATION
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

    // 2. INJECT STYLES
    const style = document.createElement("style");
    style.innerHTML = `
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Sinhala:wght@400;600;700&display=swap');
        
        /* Floating Bottom Left Bar: Language & Live Stats */
        #cs-bottom-left-bar {
            position: fixed;
            bottom: 16px;
            left: 16px;
            z-index: 9998;
            display: flex;
            flex-direction: column;
            gap: 8px;
            font-family: 'Noto Sans Sinhala', sans-serif;
        }
        .cs-pill-box {
            background: rgba(17, 24, 39, 0.92);
            color: #fff;
            padding: 8px 12px;
            border-radius: 14px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.25);
            backdrop-filter: blur(8px);
            border: 1px solid rgba(255,255,255,0.15);
            font-size: 12px;
            display: flex;
            align-items: center;
            gap: 8px;
            flex-wrap: wrap;
        }
        .cs-lang-btn {
            background: rgba(255,255,255,0.12);
            color: #fff;
            border: 1px solid rgba(255,255,255,0.2);
            padding: 4px 9px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 11px;
            font-weight: 600;
            transition: all 0.2s;
        }
        .cs-lang-btn:hover, .cs-lang-btn.active {
            background: #10b981;
            border-color: #10b981;
            color: #fff;
        }
        .cs-dot-live {
            width: 8px;
            height: 8px;
            background: #22c55e;
            border-radius: 50%;
            display: inline-block;
            box-shadow: 0 0 8px #22c55e;
        }

        /* Floating AI Chat Button & Window */
        #cs-ai-toggle {
            position: fixed;
            bottom: 16px;
            right: 16px;
            z-index: 9999;
            background: linear-gradient(135deg, #059669, #0d9488);
            color: white;
            border: none;
            border-radius: 50px;
            padding: 12px 18px;
            font-size: 14px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 10px 25px rgba(5, 150, 105, 0.45);
            display: flex;
            align-items: center;
            gap: 8px;
            font-family: 'Noto Sans Sinhala', sans-serif;
            transition: transform 0.2s;
        }
        #cs-ai-toggle:hover { transform: scale(1.05); }

        #cs-ai-window {
            position: fixed;
            bottom: 75px;
            right: 16px;
            width: 350px;
            max-width: calc(100vw - 32px);
            height: 460px;
            max-height: 75vh;
            background: #ffffff;
            border-radius: 18px;
            box-shadow: 0 15px 40px rgba(0,0,0,0.3);
            z-index: 9999;
            display: none;
            flex-direction: column;
            overflow: hidden;
            border: 1px solid #e5e7eb;
            font-family: 'Noto Sans Sinhala', sans-serif;
        }
        #cs-ai-header {
            background: linear-gradient(135deg, #065f46, #0f766e);
            color: white;
            padding: 12px 15px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        #cs-ai-messages {
            flex: 1;
            padding: 12px;
            overflow-y: auto;
            background: #f9fafb;
            display: flex;
            flex-direction: column;
            gap: 10px;
            font-size: 13px;
        }
        .cs-msg-bot {
            background: #ffffff;
            color: #1f2937;
            padding: 10px 12px;
            border-radius: 14px 14px 14px 2px;
            border: 1px solid #e5e7eb;
            align-self: flex-start;
            max-width: 85%;
            line-height: 1.5;
            box-shadow: 0 1px 2px rgba(0,0,0,0.05);
        }
        .cs-msg-user {
            background: #059669;
            color: white;
            padding: 10px 12px;
            border-radius: 14px 14px 2px 14px;
            align-self: flex-end;
            max-width: 85%;
            line-height: 1.5;
        }
        #cs-ai-input-area {
            padding: 10px;
            background: #fff;
            border-top: 1px solid #e5e7eb;
            display: flex;
            gap: 6px;
            align-items: center;
        }
        #cs-ai-input {
            flex: 1;
            border: 1px solid #d1d5db;
            border-radius: 20px;
            padding: 8px 14px;
            font-size: 13px;
            outline: none;
        }
        .cs-icon-btn {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 15px;
            transition: 0.2s;
        }
        #cs-mic-btn { background: #fee2e2; color: #dc2626; }
        #cs-mic-btn.listening { background: #dc2626; color: white; animation: pulse 1s infinite; }
        #cs-send-btn { background: #059669; color: white; }
        
        /* Hide Google Translate Top Banner */
        .goog-te-banner-frame.skiptranslate, .goog-te-gadget-icon { display: none !important; }
        body { top: 0px !important; }
        #google_translate_element { display: none; }
    `;
    document.head.appendChild(style);

    // 3. BUILD UI ELEMENTS
    const container = document.createElement("div");
    container.innerHTML = `
        <div id="google_translate_element"></div>

        <!-- Bottom Left: Live Stats & IP Language Switcher -->
        <div id="cs-bottom-left-bar" class="notranslate">
            <div class="cs-pill-box">
                <span class="cs-dot-live"></span>
                <span>Online: <strong id="cs-live-count">1</strong></span>
                <span style="opacity:0.4">|</span>
                <span>Views: <strong id="cs-total-views">...</strong></span>
            </div>
            <div class="cs-pill-box" id="cs-lang-bar">
                <span style="font-size:11px; color:#fbbf24;">🌐 භාෂාව:</span>
                <button class="cs-lang-btn" onclick="csTranslatePage('si')">🇱🇰 සිංහල</button>
                <button class="cs-lang-btn" onclick="csTranslatePage('en')">🇬🇧 English</button>
                <span id="cs-detected-country-btn"></span>
            </div>
        </div>

        <!-- Bottom Right: Voice AI Toggle Button -->
        <button id="cs-ai-toggle" class="notranslate" onclick="csToggleAI()">
            <span>🤖 AI සහායක (Voice)</span>
        </button>

        <!-- AI Chat Window -->
        <div id="cs-ai-window" class="notranslate">
            <div id="cs-ai-header">
                <div>
                    <div style="font-weight:700; font-size:14px;">🤖 CheapSite.lk AI සහායක</div>
                    <div style="font-size:11px; opacity:0.85;">කටහඬින් හෝ ටයිප් කර අසන්න</div>
                </div>
                <div style="display:flex; gap:8px; align-items:center;">
                    <button id="cs-voice-toggle" onclick="csToggleVoiceOutput()" title="Voice On/Off" style="background:rgba(255,255,255,0.2); border:none; color:white; border-radius:8px; padding:4px 8px; cursor:pointer; font-size:13px;">🔊</button>
                    <button onclick="csToggleAI()" style="background:none; border:none; color:white; font-size:20px; cursor:pointer;">&times;</button>
                </div>
            </div>
            <div id="cs-ai-messages">
                <div class="cs-msg-bot">
                    ආයුබෝවන්! මම CheapSite.lk AI සහායකයා. රැකියා, සේවා, පොත්, මෘදුකාංග හෝ හදිසි උදව් (Help) පිටුව ගැන ඕනෑම දෙයක් මගෙන් අහන්න. මයික් (🎤) බොත්තම ඔබලා කතා කරන්නත් පුළුවන්!
                </div>
            </div>
            <div id="cs-ai-input-area">
                <button id="cs-mic-btn" class="cs-icon-btn" onclick="csStartVoiceInput()" title="කටහඬින් අසන්න">🎤</button>
                <input type="text" id="cs-ai-input" placeholder="ප්‍රශ්නය මෙතන ලියන්න..." onkeypress="if(event.key==='Enter') csSendMessage()">
                <button id="cs-send-btn" class="cs-icon-btn" onclick="csSendMessage()" title="යවන්න">➤</button>
            </div>
        </div>
    `;
    document.body.appendChild(container);

    // 4. IP COUNTRY & AUTO LANGUAGE TRANSLATION (GOOGLE TRANSLATE)
    const countryLangMap = {
        "JP": { lang: "ja", label: "🇯🇵 日本語 (Japan)" },
        "KR": { lang: "ko", label: "🇰🇷 한국어 (Korea)" },
        "AE": { lang: "ar", label: "🇦🇪 العربية (UAE)" },
        "SA": { lang: "ar", label: "🇸🇦 العربية (Saudi)" },
        "QA": { lang: "ar", label: "🇶🇦 العربية (Qatar)" },
        "KW": { lang: "ar", label: "🇰🇼 العربية (Kuwait)" },
        "IT": { lang: "it", label: "🇮🇹 Italiano (Italy)" },
        "FR": { lang: "fr", label: "🇫🇷 Français (France)" },
        "DE": { lang: "de", label: "🇩🇪 Deutsch (Germany)" },
        "IN": { lang: "ta", label: "🇮🇳 தமிழ் / हिन्दी" },
        "CN": { lang: "zh-CN", label: "🇨🇳 中文 (China)" },
        "RU": { lang: "ru", label: "🇷🇺 Русский" },
        "ES": { lang: "es", label: "🇪🇸 Español" }
    };

    window.googleTranslateElementInit = function () {
        new google.translate.TranslateElement({
            pageLanguage: 'si',
            autoDisplay: false
        }, 'google_translate_element');
    };

    const gtScript = document.createElement("script");
    gtScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.body.appendChild(gtScript);

    window.csTranslatePage = function (targetLang) {
        if (targetLang === 'si') {
            document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            location.reload();
            return;
        }
        const select = document.querySelector(".goog-te-combo");
        if (select) {
            select.value = targetLang;
            select.dispatchEvent(new Event("change"));
        } else {
            document.cookie = `googtrans=/si/${targetLang}; path=/`;
            location.reload();
        }
    };

    // Detect Visitor Country via IP
    fetch("https://ipapi.co/json/")
        .then(res => res.json())
        .then(data => {
            const code = data.country_code;
            const holder = document.getElementById("cs-detected-country-btn");
            if (code && countryLangMap[code]) {
                const info = countryLangMap[code];
                holder.innerHTML = `<button class="cs-lang-btn" onclick="csTranslatePage('${info.lang}')">${info.label}</button>`;
            } else if (code && code !== "LK") {
                holder.innerHTML = `<span style="font-size:11px; color:#93c5fd;">📍 ${data.country_name}</span>`;
            }
        })
        .catch(() => {});

    // 5. VOICE AI ASSISTANT LOGIC (SPEECH-TO-TEXT & TEXT-TO-SPEECH)
    let voiceEnabled = true;

    window.csToggleAI = function () {
        const win = document.getElementById("cs-ai-window");
        win.style.display = win.style.display === "flex" ? "none" : "flex";
    };

    window.csToggleVoiceOutput = function () {
        voiceEnabled = !voiceEnabled;
        const btn = document.getElementById("cs-voice-toggle");
        btn.innerText = voiceEnabled ? "🔊" : "🔇";
        if (!voiceEnabled && window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
    };

    function csSpeakText(text) {
        if (!voiceEnabled) return;
        const cleanText = text.replace(/[*#_`]/g, "").trim();
        if (!cleanText) return;

        // Check if text contains Sinhala Unicode characters
        const isSinhala = /[඀-෿]/.test(cleanText);

        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(cleanText);
            const voices = window.speechSynthesis.getVoices();

            if (isSinhala) {
                const siVoice = voices.find(v => v.lang.includes('si'));
                if (siVoice) {
                    utterance.voice = siVoice;
                    utterance.lang = 'si-LK';
                    window.speechSynthesis.speak(utterance);
                    return;
                }
            } else {
                utterance.lang = 'en-US';
                window.speechSynthesis.speak(utterance);
                return;
            }
        }

        // Fallback Audio TTS for Sinhala if device lacks local Sinhala voice
        if (isSinhala) {
            const chunks = cleanText.match(/.{1,180}(\s|$)/g) || [cleanText.substring(0, 180)];
            let idx = 0;
            function playNextChunk() {
                if (idx >= chunks.length || !voiceEnabled) return;
                const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=si&q=${encodeURIComponent(chunks[idx].trim())}`;
                const audio = new Audio(url);
                audio.onended = () => { idx++; playNextChunk(); };
                audio.play().catch(() => {});
            }
            playNextChunk();
        }
    }

    window.csStartVoiceInput = function () {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("ඔබගේ බ්‍රව්සරය කටහඬ හඳුනාගැනීමට සහාය නොදක්වයි. කරුණාකර Chrome භාවිතා කරන්න.");
            return;
        }
        const recognition = new SpeechRecognition();
        recognition.lang = 'si-LK'; // Supports Sinhala & English words naturally
        recognition.interimResults = false;

        const micBtn = document.getElementById("cs-mic-btn");
        micBtn.classList.add("listening");

        recognition.onresult = function (event) {
            const transcript = event.results[0][0].transcript;
            document.getElementById("cs-ai-input").value = transcript;
            micBtn.classList.remove("listening");
            csSendMessage();
        };

        recognition.onerror = function () {
            micBtn.classList.remove("listening");
        };

        recognition.onend = function () {
            micBtn.classList.remove("listening");
        };

        recognition.start();
    };

    window.csSendMessage = async function () {
        const input = document.getElementById("cs-ai-input");
        const msgBox = document.getElementById("cs-ai-messages");
        const text = input.value.trim();
        if (!text) return;

        // Add User Bubble
        msgBox.innerHTML += `<div class="cs-msg-user">${text}</div>`;
        input.value = "";
        msgBox.scrollTop = msgBox.scrollHeight;

        // Add Typing Indicator
        const loadingId = "loading-" + Date.now();
        msgBox.innerHTML += `<div id="${loadingId}" class="cs-msg-bot" style="opacity:0.7;">සිතමින් පවතී... ⏳</div>`;
        msgBox.scrollTop = msgBox.scrollHeight;

        try {
            const response = await fetch(WORKER_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: text })
            });
            const data = await response.json();
            const reply = data.reply || "සමාවෙන්න, පිළිතුරක් ලබා ගැනීමට නොහැකි විය.";

            document.getElementById(loadingId).remove();
            msgBox.innerHTML += `<div class="cs-msg-bot">${reply}</div>`;
            msgBox.scrollTop = msgBox.scrollHeight;

            // Speak the reply aloud
            csSpeakText(reply);
        } catch (err) {
            document.getElementById(loadingId).innerText = "සම්බන්ධතා දෝෂයක්. නැවත උත්සාහ කරන්න.";
        }
    };

    // 6. LIVE ONLINE & TOTAL VIEWS COUNTER (FIREBASE)
    function initLiveCounter() {
        if (typeof firebase === "undefined") {
            const s1 = document.createElement("script");
            s1.src = "https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js";
            s1.onload = () => {
                const s2 = document.createElement("script");
                s2.src = "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore-compat.js";
                s2.onload = connectFirestoreStats;
                document.head.appendChild(s2);
            };
            document.head.appendChild(s1);
        } else {
            connectFirestoreStats();
        }
    }

    function connectFirestoreStats() {
        try {
            if (!firebase.apps.length) {
                firebase.initializeApp(firebaseConfig);
            }
            const db = firebase.firestore();
            const statsRef = db.collection("site_stats").doc("global_counter");

            // Increment total views once per session
            if (!sessionStorage.getItem("cs_counted")) {
                statsRef.set({ views: firebase.firestore.FieldValue.increment(1) }, { merge: true });
                sessionStorage.setItem("cs_counted", "1");
            }

            // Listen to total views
            statsRef.onSnapshot((doc) => {
                if (doc.exists && doc.data().views) {
                    document.getElementById("cs-total-views").innerText = doc.data().views.toLocaleString();
                }
            });

            // Live Online Presence Tracking
            const sessionId = "user_" + Math.random().toString(36).substring(2, 12);
            const onlineRef = db.collection("online_users").doc(sessionId);

            function pingOnline() {
                onlineRef.set({ lastActive: Date.now() }).catch(() => {});
            }
            pingOnline();
            setInterval(pingOnline, 30000);

            window.addEventListener("beforeunload", () => {
                onlineRef.delete().catch(() => {});
            });

            // Count users active within last 60 seconds
            db.collection("online_users").onSnapshot((snap) => {
                const now = Date.now();
                let active = 0;
                snap.forEach((doc) => {
                    if (now - (doc.data().lastActive || 0) < 65000) {
                        active++;
                    }
                });
                document.getElementById("cs-live-count").innerText = Math.max(1, active);
            });
        } catch (e) {
            console.log("Counter init:", e);
        }
    }

    initLiveCounter();
})();
