
(function () {
  "use strict";

  function init() {
    if (document.getElementById("gh-global")) return;

    const current =
      location.pathname.split("/").pop() || "index.html";

    const links = [
      ["index.html", "⌂", "Ana Sayfa"],
      ["panel.html", "▦", "Üye Paneli"],
      ["profil.html", "♛", "Profilim"],
      ["pazaryeri.html", "◇", "İlan Pazaryeri"],
      ["ilan-olustur.html", "⊞", "Yeni İlan Oluştur"],
      ["ilanlarim.html", "▤", "İlanlarım"],
      ["favorilerim.html", "♡", "Favorilerim"],
      ["mesajlar.html", "✉", "Mesajlarım"],
      ["bildirimler.html", "♧", "Bildirimlerim"],
      ["siparisler.html", "▣", "Siparişlerim"],
      ["satislar.html", "♜", "Satışlarım"],
      ["cuzdan.html", "₺", "Cüzdanım"],
      ["guvenlik.html", "⛨", "Güvenlik Merkezi"],
      ["ayarlar.html", "⚙", "Hesap Ayarları"],
      ["destek.html", "?", "Destek Merkezi"],
      ["canli-destek.html", "♬", "Demo Canlı Destek"]
    ];

    const headset = `
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="ghGold"
            x1="0" y1="0" x2="1" y2="1">
            <stop stop-color="#fff4bd"/>
            <stop offset=".25" stop-color="#d6a13d"/>
            <stop offset=".48" stop-color="#fff0a0"/>
            <stop offset=".75" stop-color="#9d6518"/>
            <stop offset="1" stop-color="#ffe49a"/>
          </linearGradient>
          <linearGradient id="ghPurple">
            <stop stop-color="#e4a4ff"/>
            <stop offset="1" stop-color="#6922c8"/>
          </linearGradient>
        </defs>
        <path d="M20 51 V38 A30 30 0 0 1 80 38 V51"
          fill="none" stroke="url(#ghGold)"
          stroke-width="12"/>
        <rect x="12" y="43" width="22" height="34"
          rx="9" fill="url(#ghGold)"/>
        <rect x="24" y="46" width="12" height="28"
          rx="6" fill="url(#ghPurple)"/>
        <rect x="66" y="43" width="22" height="34"
          rx="9" fill="url(#ghGold)"/>
        <rect x="64" y="46" width="12" height="28"
          rx="6" fill="url(#ghPurple)"/>
        <path d="M79 74 Q78 90 55 90"
          fill="none" stroke="url(#ghGold)"
          stroke-width="7"/>
        <rect x="43" y="84" width="20" height="12"
          rx="6" fill="url(#ghPurple)"
          stroke="#ffe6a0" stroke-width="2"/>
      </svg>`;

    const style = document.createElement("style");

    style.textContent = `
      #gh-global {
        font-family: Arial, sans-serif;
        color: #f5eaff;
      }

      #gh-global * {
        box-sizing: border-box;
      }

      #gh-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,.76);
        backdrop-filter: blur(7px);
        z-index: 99990;
        opacity: 0;
        visibility: hidden;
        transition: .35s;
      }

      #gh-overlay.active {
        opacity: 1;
        visibility: visible;
      }

      #gh-drawer {
        position: fixed;
        top: 0;
        bottom: 0;
        left: 0;
        width: min(340px, 87vw);
        z-index: 99991;
        background:
          radial-gradient(ellipse at top,
          #382050, transparent 45%),
          linear-gradient(160deg,#190e29,#090610);
        border-right: 1px solid #b96aff;
        box-shadow: 0 0 35px #9d38ff55;
        transform: translateX(-110%);
        visibility: hidden;
        transition: transform .35s ease,
                    visibility .35s;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 22px 15px;
      }

      #gh-drawer.active {
        transform: translateX(0);
        visibility: visible;
      }

      .gh-brand {
        text-align: center;
        padding: 20px 0;
      }

      .gh-logo {
        width: 94px;
        height: 94px;
        border-radius: 50%;
        object-fit: cover;
        border: 2px solid #c77bff;
        box-shadow: 0 0 22px #a73aff;
      }

      .gh-brand h2 {
        margin: 18px 0 8px;
        font-size: 26px;
        font-style: italic;
        font-weight: 1000;
        background: linear-gradient(
          110deg,#fff,#b8a8c9,#ce75ff);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .gh-brand p {
        font-size: 10px;
        letter-spacing: 2px;
        color: #c6b1d8;
      }

      #gh-close {
        position: absolute;
        right: 12px;
        top: 12px;
        width: 34px;
        height: 34px;
        border: 1px solid #8855b3;
        border-radius: 10px;
        color: #fff;
        background: #251338;
        font-size: 22px;
        cursor: pointer;
      }

      .gh-member {
        margin: 0 0 18px;
        padding: 12px;
        text-align: center;
        border: 1px solid #cba453;
        border-radius: 12px;
        background: #c89a2315;
        color: #ffda82;
        font-size: 12px;
        font-weight: bold;
      }

      .gh-link {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        margin: 7px 0;
        border: 1px solid #73469a66;
        border-radius: 13px;
        background: #21142e;
        text-decoration: none;
        color: #eee2f9;
        font-size: 14px;
        font-weight: bold;
        transition: .25s;
      }

      .gh-link:hover,
      .gh-link.selected {
        background: linear-gradient(
          110deg,#542181,#27143d);
        border-color: #d08aff;
        box-shadow: 0 0 15px #ad43ff55;
      }

      .gh-icon {
        display: grid;
        place-items: center;
        width: 37px;
        height: 37px;
        flex-shrink: 0;
        background: linear-gradient(
          145deg,#482367,#1b1029);
        border: 1px solid #a867d4;
        border-radius: 10px;
        color: #ffdb85;
        font-size: 24px;
        text-shadow: 0 0 8px #d9a64a66;
      }

      .gh-arrow {
        margin-left: auto;
        color: #d6a3ff;
      }

      .gh-footer {
        text-align: center;
        padding: 25px 0;
        color: #aa94bf;
        font-size: 10px;
        letter-spacing: 2px;
      }

      #gh-support {
        position: fixed;
        right: 19px;
        bottom: calc(24px + env(safe-area-inset-bottom));
        width: 68px;
        height: 68px;
        border-radius: 50%;
        border: 2px solid #c581ff;
        background: radial-gradient(
          circle,#49206d,#160b25 75%);
        box-shadow: 0 0 22px #b44aff99;
        display: grid;
        place-items: center;
        z-index: 99980;
        text-decoration: none;
      }

      #gh-support svg {
        width: 46px;
        height: 46px;
        filter: drop-shadow(0 3px 4px #0009);
      }

      #gh-support::before,
      #gh-support::after {
        content: "";
        position: absolute;
        border-radius: 50%;
        pointer-events: none;
      }

      #gh-support::before {
        inset: -7px;
        border: 2px solid transparent;
        border-top-color: #d9a5ff;
        border-bottom-color: #a12dff;
        animation: ghSpin 5s linear infinite;
      }

      #gh-support::after {
        inset: -12px;
        border: 2px solid transparent;
        border-left-color: #8c32ed;
        border-right-color: #d7a3ff;
        animation: ghSpin 8s linear infinite reverse;
      }

      .gh-online {
        position: absolute;
        right: 0;
        top: 0;
        width: 11px;
        height: 11px;
        background: #64ffb3;
        border-radius: 50%;
        animation: ghPulse 1.8s ease-in-out infinite;
      }

      .gh-support-label {
        position: absolute;
        right: -3px;
        bottom: -23px;
        white-space: nowrap;
        font-size: 9px;
        font-weight: bold;
        color: #75efb5;
        letter-spacing: .5px;
        background: #101e1a;
        border-radius: 8px;
        padding: 3px 6px;
        animation: ghTextGlow 1.8s ease-in-out infinite;
      }

      @keyframes ghSpin {
        to { transform: rotate(360deg); }
      }

      @keyframes ghPulse {
        0%,100% {
          opacity: .45;
          box-shadow: 0 0 4px #64ffb3;
        }
        50% {
          opacity: 1;
          box-shadow: 0 0 9px #64ffb3,
                      0 0 18px #39ff9a;
        }
      }

      @keyframes ghTextGlow {
        0%,100% {
          opacity: .7;
          text-shadow: none;
        }
        50% {
          opacity: 1;
          text-shadow: 0 0 10px #39ff9a;
        }
      }

      @media(prefers-reduced-motion:reduce) {
        #gh-global *,
        #gh-global *::before,
        #gh-global *::after {
          animation: none !important;
          transition: none !important;
        }
      }
    `;

    document.head.appendChild(style);

    const root = document.createElement("div");
    root.id = "gh-global";

    root.innerHTML = `
      <div id="gh-overlay"></div>

      <aside id="gh-drawer"
        aria-label="GAMEHAVOX menüsü"
        aria-hidden="true" inert>

        <button id="gh-close"
          type="button"
          aria-label="Menüyü kapat">×</button>

        <div class="gh-brand">
          <img class="gh-logo"
            src="gamehavox_yeni_kare_logo-1.png"
            alt="GAMEHAVOX">
          <h2>GAMEHAVOX</h2>
          <p>PREMIUM NAVIGATION</p>
        </div>

        <div class="gh-member">
          ♛ DEMO ÜYE • STANDART ÜYELİK
        </div>

        <nav>
          ${links.map(([url, icon, name]) => `
            <a href="${url}"
              class="gh-link ${current === url ? "selected" : ""}"
              ${current === url ? 'aria-current="page"' : ""}>
              <span class="gh-icon">${icon}</span>
              <span>${name}</span>
              <span class="gh-arrow">›</span>
            </a>
          `).join("")}
        </nav>

        <div class="gh-footer">
          GAMEHAVOX<br><br>
          BAĞIMSIZ PLATFORM • DEMO
        </div>
      </aside>

      ${current !== "canli-destek.html" ? `
        <a id="gh-support"
          href="canli-destek.html"
          aria-label="Demo canlı desteği aç">
          ${headset}
          <span class="gh-online"></span>
          <span class="gh-support-label">
            DEMO DESTEK
          </span>
        </a>
      ` : ""}
    `;

    document.body.appendChild(root);

    const drawer = document.getElementById("gh-drawer");
    const overlay = document.getElementById("gh-overlay");
    const close = document.getElementById("gh-close");

    let previousFocus = null;
    let previousOverflow = "";

    function openMenu() {
      if (drawer.classList.contains("active")) return;

      previousFocus = document.activeElement;
      previousOverflow = document.body.style.overflow;

      drawer.inert = false;
      drawer.classList.add("active");
      overlay.classList.add("active");
      drawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      close.focus();
    }

    function closeMenu() {
      if (!drawer.classList.contains("active")) return;

      drawer.classList.remove("active");
      overlay.classList.remove("active");

      if (previousFocus) previousFocus.focus();

      drawer.setAttribute("aria-hidden", "true");
      drawer.inert = true;
      document.body.style.overflow = previousOverflow;
    }

    window.openMenu = openMenu;
    window.closeMenu = closeMenu;

    window.toggleMenu = function () {
      drawer.classList.contains("active")
        ? closeMenu()
        : openMenu();
    };

    close.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    document.querySelectorAll(
      "[data-gh-menu]"
    ).forEach(function (button) {
      button.addEventListener("click", function (e) {
        e.preventDefault();
        window.toggleMenu();
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
