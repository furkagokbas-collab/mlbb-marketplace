
(function () {
  function init() {
    if (document.getElementById("ghMenu")) return;

    const icons = {
      panel: `<rect x="8" y="8" width="48" height="48" rx="10" fill="url(#silver)"/>
      <rect x="13" y="13" width="17" height="17" rx="4" fill="url(#gem)"/>
      <rect x="34" y="13" width="17" height="17" rx="4" fill="url(#gold)"/>
      <rect x="13" y="34" width="17" height="17" rx="4" fill="url(#gold)"/>
      <rect x="34" y="34" width="17" height="17" rx="4" fill="url(#gem)"/>`,

      profile: `<path d="M7 17L20 28L32 7L44 28L57 17L49 48H15Z" fill="url(#gold)" stroke="#fff0ad" stroke-width="1.5"/>
      <path d="M15 48H49V55H15Z" fill="url(#gold)"/>
      <path d="M32 29L40 38L32 47L24 38Z" fill="url(#gem)" stroke="#f5ceff"/>
      <circle cx="7" cy="16" r="4" fill="url(#gold)"/>
      <circle cx="32" cy="7" r="4" fill="url(#gold)"/>
      <circle cx="57" cy="16" r="4" fill="url(#gold)"/>`,

      market: `<path d="M21 24V15C21 1 43 1 43 15V24" fill="none" stroke="url(#gold)" stroke-width="6"/>
      <path d="M13 21H51L58 58H6Z" fill="url(#gold)" stroke="#ffe7a0"/>
      <path d="M13 21L19 58H6Z" fill="#91621e"/>
      <circle cx="33" cy="39" r="13" fill="url(#gem)" stroke="#ffe6a1" stroke-width="2"/>
      <path d="M26 39L31 44L41 33" fill="none" stroke="#ffe9a0" stroke-width="4" stroke-linecap="round"/>`,

      listing: `<rect x="17" y="7" width="37" height="49" rx="6" transform="rotate(9 35 30)" fill="url(#gem)" stroke="#dc9fff"/>
      <rect x="7" y="8" width="39" height="49" rx="6" fill="url(#silver)"/>
      <rect x="13" y="14" width="27" height="22" rx="3" fill="#211036"/>
      <path d="M26 16L36 25L26 34L16 25Z" fill="url(#gem)"/>
      <path d="M15 43H36M15 49H30" stroke="#654879" stroke-width="3" stroke-linecap="round"/>`,

      add: `<rect x="7" y="6" width="43" height="51" rx="7" fill="url(#silver)"/>
      <rect x="13" y="12" width="31" height="38" rx="4" fill="#29133f"/>
      <path d="M20 21H37M20 29H37M20 37H31" stroke="#d4a0ff" stroke-width="4" stroke-linecap="round"/>
      <circle cx="47" cy="47" r="14" fill="url(#gem)" stroke="#efc9ff" stroke-width="2"/>
      <path d="M47 39V55M39 47H55" stroke="white" stroke-width="3" stroke-linecap="round"/>`,

      heart: `<path d="M32 57L7 32C-8 10 18-3 32 16C46-3 72 10 57 32Z" fill="url(#silver)" stroke="white"/>
      <path d="M32 49L12 29C1 13 20 5 32 23C44 5 63 13 52 29Z" fill="url(#gem)"/>
      <path d="M32 23L12 29L32 49Z" fill="#ce8cff"/>
      <path d="M32 23L52 29L32 49Z" fill="#6523b2"/>
      <path d="M12 29L20 13L32 23Z" fill="#f0c6ff"/>`,

      message: `<rect x="4" y="12" width="56" height="42" rx="7" fill="url(#gold)" stroke="#fff0bd"/>
      <path d="M5 49L25 30L39 30L59 49" fill="url(#gold)" stroke="#9a6b26"/>
      <path d="M5 15L28 37Q32 41 36 37L59 15Z" fill="url(#gold)" stroke="#fff2c1" stroke-width="1.5"/>
      <path d="M9 17L29 34" stroke="#fff9d9" stroke-width="2" opacity=".8"/>`,

      bell: `<path d="M12 44L18 35V22C18 4 46 4 46 22V35L52 44Z" fill="url(#gold)" stroke="#fff0ad"/>
      <ellipse cx="32" cy="44" rx="21" ry="5" fill="url(#gold)"/>
      <circle cx="32" cy="51" r="6" fill="url(#gold)"/>
      <circle cx="32" cy="8" r="4" fill="url(#gold)"/>
      <path d="M23 18V31" stroke="#fff3c1" stroke-width="3" stroke-linecap="round"/>`,

      order: `<path d="M4 17L32 3L60 17L32 32Z" fill="url(#gold)" stroke="#fff0b4"/>
      <path d="M4 17L32 32V61L4 45Z" fill="#b17c2d" stroke="#ffe4a0"/>
      <path d="M32 32L60 17V45L32 61Z" fill="url(#gold)" stroke="#ffe4a0"/>
      <path d="M15 11L44 25V40L51 36V21L23 7Z" fill="url(#gem)" stroke="#e4baff"/>
      <path d="M10 28L24 35V43L10 36Z" fill="#fff1bd"/>`,

      wallet: `<rect x="9" y="5" width="44" height="39" rx="8" transform="rotate(-9 30 20)" fill="url(#gold)"/>
      <rect x="4" y="17" width="53" height="40" rx="9" fill="url(#gold)" stroke="#ffe8a7"/>
      <rect x="5" y="20" width="49" height="34" rx="7" fill="none" stroke="#fff0b6" stroke-dasharray="2 3"/>
      <rect x="36" y="29" width="25" height="18" rx="5" fill="url(#gem)" stroke="#ffdf8a" stroke-width="2"/>
      <circle cx="44" cy="38" r="4" fill="url(#gold)"/>`,

      shield: `<path d="M32 3L58 13L53 39Q46 54 32 62Q18 54 11 39L6 13Z" fill="url(#gold)" stroke="#fff0bd"/>
      <path d="M32 10L50 17L46 37Q41 48 32 54Q23 48 18 37L14 17Z" fill="url(#gem)" stroke="#fff0b0"/>
      <path d="M21 31L29 39L44 23" fill="none" stroke="#ffe49b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,

      support: `<path d="M10 35V27A22 22 0 0 1 54 27V35" fill="none" stroke="#77501c" stroke-width="10"/>
      <path d="M10 33V27A22 22 0 0 1 54 27V33" fill="none" stroke="url(#gold)" stroke-width="7"/>
      <rect x="3" y="28" width="17" height="25" rx="7" fill="url(#gold)"/>
      <rect x="13" y="30" width="9" height="21" rx="4" fill="url(#gem)"/>
      <rect x="44" y="28" width="17" height="25" rx="7" fill="url(#gold)"/>
      <rect x="42" y="30" width="9" height="21" rx="4" fill="url(#gem)"/>
      <path d="M54 49Q54 61 34 59" fill="none" stroke="url(#gold)" stroke-width="5"/>
      <rect x="25" y="55" width="15" height="8" rx="4" fill="url(#gem)" stroke="#ffdf86"/>`,

      settings: `<path d="M26 3H38L41 12L49 9L56 17L52 25L61 28V39L52 42L55 50L47 57L39 53L36 62H25L22 53L14 56L7 48L11 40L3 37V26L12 23L9 15L17 8L25 12Z" fill="url(#silver)"/>
      <circle cx="32" cy="32" r="17" fill="url(#gem)" stroke="#d7a1ff" stroke-width="2"/>
      <circle cx="32" cy="32" r="8" fill="#170b28"/>`,

      exit: `<rect x="5" y="5" width="34" height="54" rx="5" fill="url(#silver)"/>
      <rect x="12" y="11" width="20" height="42" rx="3" fill="url(#gem)"/>
      <path d="M27 32H58M46 20L58 32L46 44" fill="none" stroke="url(#gold)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
    };

    let iconCount = 0;

    function icon(name) {
      const id = "ghIcon" + (++iconCount);
      const art = (icons[name] || icons.panel)
        .replace(/url\(#(gold|silver|gem)\)/g,
          (_, color) => "url(#" + id + color + ")");

      return `<svg viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="${id}gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fffbe0"/>
            <stop offset="20%" stop-color="#eac05e"/>
            <stop offset="38%" stop-color="#987020"/>
            <stop offset="55%" stop-color="#fff0ae"/>
            <stop offset="75%" stop-color="#d4a13b"/>
            <stop offset="100%" stop-color="#8a5719"/>
          </linearGradient>
          <linearGradient id="${id}silver" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="30%" stop-color="#cfc4df"/>
            <stop offset="48%" stop-color="#766580"/>
            <stop offset="70%" stop-color="#f7efff"/>
            <stop offset="100%" stop-color="#91819f"/>
          </linearGradient>
          <linearGradient id="${id}gem" x1="0%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stop-color="#f2c7ff"/>
            <stop offset="28%" stop-color="#bd6bff"/>
            <stop offset="55%" stop-color="#8631df"/>
            <stop offset="100%" stop-color="#30085e"/>
          </linearGradient>
        </defs>
        ${art}
      </svg>`;
    }

    const links = [
      ["panel", "Üye Paneli", "panel.html"],
      ["profile", "Profilim", "profil.html"],
      ["market", "İlan Pazaryeri", "pazaryeri.html"],
      ["add", "Yeni İlan Oluştur", "ilan-olustur.html"],
      ["listing", "İlanlarım", "ilanlarim.html"],
      ["heart", "Favorilerim", "favorilerim.html"],
      ["message", "Mesajlarım", "mesajlar.html"],
      ["bell", "Bildirimlerim", "bildirimler.html"],
      ["order", "Siparişlerim", "siparisler.html"],
      ["market", "Satışlarım", "satislar.html"],
      ["wallet", "Cüzdanım", "cuzdan.html"],
      ["shield", "Güvenlik Merkezi", "guvenlik.html"],
      ["support", "Destek Merkezi", "destek.html"],
      ["support", "Canlı Destek", "canli-destek.html"],
      ["settings", "Hesap Ayarları", "ayarlar.html"],
      ["exit", "Demodan Çık", "hesabim.html"]
    ];

    const style = document.createElement("style");

    style.textContent = `
    #ghOverlay {
      position:fixed;
      inset:0;
      background:rgba(5,2,12,.78);
      backdrop-filter:blur(7px);
      z-index:99990;
      opacity:0;
      visibility:hidden;
      transition:.3s;
    }

    #ghOverlay.open {
      opacity:1;
      visibility:visible;
    }

    #ghMenu {
      position:fixed;
      top:0;
      left:0;
      bottom:0;
      width:min(86vw,365px);
      box-sizing:border-box;
      background:
        radial-gradient(ellipse at top,#351750,transparent 45%),
        linear-gradient(150deg,#1a1028,#09060f);
      border-right:1px solid #b15dff;
      box-shadow:0 0 35px #8b27d955;
      z-index:99991;
      transform:translateX(-110%);
      visibility:hidden;
      transition:transform .35s ease,visibility .35s;
      overflow-y:auto;
      overscroll-behavior:contain;
      padding:18px 14px 30px;
      color:#f7edff;
      font-family:Arial,sans-serif;
    }

    #ghMenu.open {
      transform:translateX(0);
      visibility:visible;
    }

    #ghMenu * {
      box-sizing:border-box;
    }

    .gh-menu-head {
      display:flex;
      align-items:center;
      justify-content:space-between;
      gap:10px;
      margin-bottom:20px;
    }

    .gh-menu-brand {
      display:flex;
      align-items:center;
      gap:10px;
    }

    .gh-menu-brand img {
      width:48px;
      height:48px;
      border-radius:12px;
      border:1px solid #c58aff;
      box-shadow:0 0 14px #b94aff88;
      object-fit:cover;
    }

    .gh-menu-brand strong {
      display:block;
      font-size:19px;
      font-style:italic;
      font-weight:950;
      background:linear-gradient(110deg,#fff,#c4a8e7,#be60ff);
      -webkit-background-clip:text;
      background-clip:text;
      color:transparent;
    }

    .gh-menu-brand small {
      font-size:8px;
      letter-spacing:1.5px;
      color:#bca6cf;
    }

    #ghClose {
      width:35px;
      height:35px;
      border:1px solid #9b5ec8;
      border-radius:10px;
      background:#29153c;
      color:#e8baff;
      font-size:23px;
      cursor:pointer;
      flex-shrink:0;
    }

    .gh-menu-label {
      color:#c5a7dc;
      font-size:10px;
      letter-spacing:2px;
      margin:18px 4px;
    }

    .gh-menu-link {
      position:relative;
      display:flex;
      align-items:center;
      gap:13px;
      min-height:70px;
      margin:8px 0;
      padding:10px 12px;
      text-decoration:none;
      color:#f7edff;
      background:linear-gradient(120deg,#28183b,#1b1128);
      border:1px solid #5d3978;
      border-radius:15px;
      transition:background .2s,border-color .2s,box-shadow .2s;
      -webkit-tap-highlight-color:transparent;
      cursor:pointer;
    }

    .gh-menu-icon {
      display:grid;
      place-items:center;
      width:46px;
      height:46px;
      flex-shrink:0;
      border:1px solid #9965bf;
      border-radius:13px;
      background:radial-gradient(at top,#5a3080,#21102f 80%);
      box-shadow:inset 0 1px 2px #d6a4ff44;
    }

    .gh-menu-icon svg {
      width:34px;
      height:34px;
      overflow:visible;
      filter:drop-shadow(0 3px 2px #0009);
    }

    .gh-menu-name {
      font-size:14px;
      font-weight:750;
    }

    .gh-menu-arrow {
      margin-left:auto;
      font-size:20px;
      color:#d6a2ff;
    }

    .gh-menu-link.current {
      background:linear-gradient(110deg,#4b206c,#28123f);
      border-color:#b976ff;
      box-shadow:0 0 14px #a33bff55;
    }

    @media(hover:hover) {
      .gh-menu-link:hover {
        background:linear-gradient(110deg,#6826a2,#36194c);
        border-color:#e5b3ff;
        box-shadow:0 0 18px #bd56ff99;
        animation:ghShake .42s ease-in-out;
      }

      .gh-menu-link:hover svg {
        filter:brightness(1.3) drop-shadow(0 0 7px #ffce68);
      }
    }

    .gh-menu-link.pressed {
      background:linear-gradient(110deg,#6925a5,#40205e);
      border-color:#e7b6ff;
      box-shadow:0 0 20px #bf59ff;
      animation:ghShake .38s ease-in-out;
    }

    .gh-menu-link.pressed svg {
      filter:brightness(1.4) drop-shadow(0 0 8px #ffd675);
    }

    @keyframes ghShake {
      0%,100% {transform:translateX(0)}
      20% {transform:translateX(-4px) rotate(-.5deg)}
      40% {transform:translateX(4px) rotate(.5deg)}
      60% {transform:translateX(-3px)}
      80% {transform:translateX(2px)}
    }

    .gh-online {
      width:8px;
      height:8px;
      flex-shrink:0;
      border-radius:50%;
      background:#63ffb1;
      animation:ghGreen 1.8s ease-in-out infinite;
    }

    @keyframes ghGreen {
      0%,100% {
        opacity:.45;
        box-shadow:0 0 4px #39ff9c;
      }
      50% {
        opacity:1;
        box-shadow:0 0 8px #39ff9c,0 0 17px #39ff9c;
      }
    }

    .gh-menu-footer {
      text-align:center;
      margin:24px 0 5px;
      color:#b69bce;
      font-size:10px;
      line-height:1.8;
      letter-spacing:1px;
    }

    #ghFloatingSupport {
      position:fixed;
      right:16px;
      bottom:18px;
      z-index:9990;
      display:flex;
      flex-direction:column;
      align-items:center;
      text-decoration:none;
      gap:5px;
    }

    .gh-support-circle {
      position:relative;
      display:grid;
      place-items:center;
      width:65px;
      height:65px;
      border:2px solid #ca80ff;
      border-radius:50%;
      background:radial-gradient(#492067,#190c29);
      box-shadow:0 0 20px #b54cff99;
    }

    .gh-support-circle:before {
      content:"";
      position:absolute;
      inset:-7px;
      border:2px solid transparent;
      border-top-color:#d7a1ff;
      border-bottom-color:#9a36ff;
      border-radius:50%;
      animation:ghRotate 4s linear infinite;
    }

    .gh-support-circle svg {
      width:43px;
      height:43px;
      filter:drop-shadow(0 3px 3px #000);
    }

    .gh-support-circle .gh-online {
      position:absolute;
      right:0;
      top:0;
      width:11px;
      height:11px;
    }

    .gh-support-text {
      color:#7affbc;
      background:#103525;
      border-radius:6px;
      padding:4px 7px;
      font-size:9px;
      font-weight:900;
      letter-spacing:.6px;
      animation:ghGreen 1.8s ease-in-out infinite;
    }

    @keyframes ghRotate {
      to {transform:rotate(360deg)}
    }

    @media(prefers-reduced-motion:reduce) {
      #ghMenu *,#ghFloatingSupport *,
      .gh-support-circle:before {
        animation:none!important;
        transition:none!important;
      }
    }
    `;

    document.head.appendChild(style);

    const overlay = document.createElement("div");
    overlay.id = "ghOverlay";

    const menu = document.createElement("nav");
    menu.id = "ghMenu";
    menu.setAttribute("aria-label", "GAMEHAVOX menüsü");
    menu.inert = true;

    const current =
      location.pathname.split("/").pop() || "index.html";

    menu.innerHTML = `
      <div class="gh-menu-head">
        <div class="gh-menu-brand">
          <img src="gamehavox_yeni_kare_logo-1.png" alt="GAMEHAVOX">
          <div>
            <strong>GAMEHAVOX</strong>
            <small>PREMIUM MARKETPLACE</small>
          </div>
        </div>
        <button id="ghClose" type="button"
          aria-label="Menüyü kapat">×</button>
      </div>

      <div class="gh-menu-label">ÜYE NAVİGASYONU</div>

      ${links.map(([symbol, title, url]) => `
        <a href="${url}"
          class="gh-menu-link ${current === url ? "current" : ""}"
          ${current === url ? 'aria-current="page"' : ""}>
          <span class="gh-menu-icon">${icon(symbol)}</span>
          <span class="gh-menu-name">${title}</span>
          ${url === "canli-destek.html"
            ? '<span class="gh-online"></span>' : ""}
          <span class="gh-menu-arrow">›</span>
        </a>
      `).join("")}

      <div class="gh-menu-footer">
        GAMEHAVOX<br>
        MLBB HESAP PAZARYERİ<br>
        BAĞIMSIZ PLATFORM • DEMO
      </div>
    `;

    document.body.append(overlay, menu);

    let oldOverflow = "";
    let lastTrigger = null;

    function openMenu() {
      if (menu.classList.contains("open")) return;

      oldOverflow = document.body.style.overflow;
      lastTrigger = document.activeElement;

      menu.inert = false;
      menu.classList.add("open");
      overlay.classList.add("open");

      document.body.style.overflow = "hidden";

      document.querySelectorAll("[data-gh-menu]")
        .forEach(b => b.setAttribute("aria-expanded", "true"));

      menu.querySelector("#ghClose").focus();
    }

    function closeMenu() {
      if (!menu.classList.contains("open")) return;

      menu.classList.remove("open");
      overlay.classList.remove("open");
      menu.inert = true;

      document.body.style.overflow = oldOverflow;

      document.querySelectorAll("[data-gh-menu]")
        .forEach(b => b.setAttribute("aria-expanded", "false"));

      if (lastTrigger) lastTrigger.focus();
    }

    window.openGHMenu = openMenu;
    window.closeGHMenu = closeMenu;

    document.querySelectorAll("[data-gh-menu]").forEach(button => {
      button.setAttribute("aria-controls", "ghMenu");
      button.setAttribute("aria-expanded", "false");
      button.onclick = openMenu;
    });

    overlay.addEventListener("click", closeMenu);

    menu.querySelector("#ghClose")
      .addEventListener("click", closeMenu);

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeMenu();
    });

    let navigating = false;

    menu.querySelectorAll(".gh-menu-link").forEach(link => {
      link.addEventListener("click", e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

        e.preventDefault();

        if (navigating) return;
        navigating = true;

        link.classList.add("pressed");

        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        setTimeout(() => {
          location.href = link.href;
        }, reduced ? 0 : 380);
      });
    });

    if (current !== "canli-destek.html" &&
        !document.getElementById("ghFloatingSupport")) {

      const support = document.createElement("a");

      support.id = "ghFloatingSupport";
      support.href = "canli-destek.html";
      support.setAttribute("aria-label", "Demo canlı destek");

      support.innerHTML = `
        <span class="gh-support-circle">
          ${icon("support")}
          <span class="gh-online"></span>
        </span>
        <span class="gh-support-text">DEMO DESTEK</span>
      `;

      document.body.appendChild(support);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
