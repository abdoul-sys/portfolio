const EMAIL = "abdoulgassimou@gmail.com";

/* ===== TRANSLATIONS ===== */
const i18n = {
  de: {
    nav_skills: "Kompetenzen",
    nav_profile: "Profil & Lernlog",
    nav_contact: "Kontakt",
    status: "Umschulung FISI (Wifa GmbH, Aachen) • Düren / NRW",
    h_s1: "Systeme & LAN",
    h_s2: "Code & Web",
    h_s3: "Design & Medien",
    h_r1: "Standort",
    h_r2: "Sprachen",
    h_r3: "Mobilität",
    h_r3_desc: "Führerschein Klasse B<br />eigener PKW vorhanden",
    skills_title: "Kompetenzen",
    flip_hint: "Details →",
    c1_t: "Systeme & LAN",
    c1_back: "Rechnerarchitektur, IP-Grundlagen, lokale Netzwerke und MS-365-Administration.",
    c2_t: "Code & Web",
    c2_back: "Skripting und objektorientierte Grundlagen sowie responsive Webseiten mit WordPress.",
    c3_t: "KI & Workflows",
    c3_back: "Effiziente Dokumentation, Präsentationen und strukturierte Nutzung moderner KI-Tools.",
    c4_t: "Design & Medien",
    c4_back: "9+ Jahre Erfahrung in Grafikdesign, Branding, UI/UX, Print und Videoproduktion.",
    profile_eye: "Überblick & Praxis",
    profile_title: "Profil & Lernlog",
    sum1_t: "Umschulung FISI (IHK)",
    sum2_t: "Medien- & Grafikdesigner",
    sum3_t: "Bachelor Mediengestaltung",
    btn_open_cv: ">_ Vollständigen CV im Terminal öffnen",
    sn1_t: "Einfacher Host-Check im lokalen Netz",
    sn2_t: "IP-Konfiguration schnell prüfen",
    sn3_t: "Klassen & Einstiegspunkt",
    btn_linkedin: "Mehr Lern-Updates auf LinkedIn →",
    contact_sub: "Verfügbar für ein FISI-Praktikum",
    contact_title: "Kontakt aufnehmen",
    contact_lead: "Ich suche ein Praktikum im Bereich Fachinformatik für Systemintegration in der Region Düren, Aachen oder Köln.",
    toast_copied: "E-Mail kopiert!"
  },
  fr: {
    nav_skills: "Compétences",
    nav_profile: "Profil & Lernlog",
    nav_contact: "Contact",
    status: "Reconversion FISI (Wifa GmbH, Aachen) • Düren / NRW",
    h_s1: "Systèmes & LAN",
    h_s2: "Code & Web",
    h_s3: "Design & Médias",
    h_r1: "Localisation",
    h_r2: "Langues",
    h_r3: "Mobilité",
    h_r3_desc: "Permis de conduire B<br />véhicule personnel",
    skills_title: "Compétences",
    flip_hint: "Détails →",
    c1_t: "Systèmes & LAN",
    c1_back: "Architecture matérielle, bases IP, réseaux locaux et administration MS-365.",
    c2_t: "Code & Web",
    c2_back: "Scripting et bases orientées objet ainsi que sites responsives avec WordPress.",
    c3_t: "IA & Workflows",
    c3_back: "Documentation efficace, présentations et usage structuré des outils IA.",
    c4_t: "Design & Médias",
    c4_back: "9+ ans d'expérience en graphisme, branding, UI/UX, print et montage vidéo.",
    profile_eye: "Aperçu & Pratique",
    profile_title: "Profil & Lernlog",
    sum1_t: "Reconversion FISI (IHK)",
    sum2_t: "Designer média & graphiste",
    sum3_t: "Bachelor Design média",
    btn_open_cv: ">_ Ouvrir le CV complet dans le Terminal",
    sn1_t: "Vérification rapide d'un hôte local",
    sn2_t: "Contrôler la configuration IP",
    sn3_t: "Classes et point d'entrée",
    btn_linkedin: "Plus de notes sur LinkedIn →",
    contact_sub: "Disponible pour un stage FISI",
    contact_title: "Me contacter",
    contact_lead: "Je recherche un stage en intégration système (FISI) dans la région de Düren, Aachen ou Cologne.",
    toast_copied: "E-mail copié !"
  }
};

const cmdResponses = {
  de: {
    whoami: "Abdoul — angehender Fachinformatiker für Systemintegration (Umschulung @ Wifa GmbH, Aachen)\nmit 9+ Jahren Erfahrung in Grafikdesign, UI/UX und Videoproduktion.",
    cv: [
      "08/2026 – heute   Umschulung Fachinformatiker Systemintegration (IHK) | Wifa GmbH, Aachen",
      "07/2026           Umschulungsvorbereitung | Wifa GmbH, Aachen",
      "07/2021 – 02/2026 Medien- und Grafikdesigner | Carstyle, Niederzier",
      "07/2020 – 02/2021 Selbständigkeit — Grafikdesigner & Videoproduzent",
      "05/2018 – 02/2019 Produktionsmitarbeiter Druckindustrie | EKÜ GmbH, Düren",
      "2014 – 2015       Videoeditor | Showbiz Agency SA, Conakry",
      "2007 – 2021       Bachelor Mediengestaltung | Institut für Kunst, Dubreka",
      "2003 – 2006       Abitur | Conakry"
    ].join("\n"),
    skills: "Systeme & LAN : LAN, Netzwerktechnik, Rechnerarchitektur, MS-365\nCode & Web    : Python, Java, HTML/CSS, JavaScript, WordPress\nKI & Tools    : Prompting, Gamma, Dokumentation\nDesign & Video: Photoshop, Illustrator, InDesign, Premiere Pro, Final Cut, CapCut",
    personendaten: "Name      : Diallo\nVorname   : Abdoulaye Gassimou\nE-Mail    : " + EMAIL + "\nAdresse   : Eintrachtstraße 30a, 52353 Düren, NRW\nMobilität : Führerschein Klasse B, eigener PKW",
    contact: "E-Mail   : " + EMAIL + "\nStandort : Düren, NRW (Aachen / Köln )\nTelefone: +49 163 88438876",
    coffee: "Sehr gerne! Ich bringe gute Laune mit — sag einfach Bescheid für ein Gespräch in Düren, Aachen oder Köln.",
    help: "Verfügbare Befehle: whoami, cv, skills, personendaten, contact, coffee, clear"
  },
  fr: {
    whoami: "Abdoul — futur Fachinformatiker für Systemintegration (reconversion @ Wifa GmbH, Aachen)\navec 9+ ans d'expérience en graphisme, UI/UX et montage vidéo.",
    cv: [
      "08/2026 – présent Reconversion Fachinformatiker Systemintegration (IHK) | Wifa GmbH, Aachen",
      "07/2026           Préparation à la reconversion | Wifa GmbH, Aachen",
      "07/2021 – 02/2026 Designer média & graphiste | Carstyle, Niederzier",
      "07/2020 – 02/2021 Indépendant — Graphiste & producteur vidéo",
      "05/2018 – 02/2019 Opérateur de production imprimerie | EKÜ GmbH, Düren",
      "2014 – 2015       Monteur vidéo | Showbiz Agency SA, Conakry",
      "2007 – 2021       Bachelor Design média | Institut für Kunst, Dubreka",
      "2003 – 2006       Baccalauréat (Abitur) | Conakry"
    ].join("\n"),
    skills: "Systèmes & LAN : LAN, réseaux, architecture matérielle, MS-365\nCode & Web     : Python, Java, HTML/CSS, JavaScript, WordPress\nIA & Outils    : Prompting, Gamma, documentation\nDesign & Vidéo : Photoshop, Illustrator, InDesign, Premiere Pro, Final Cut, CapCut",
    personendaten: "Nom       : Diallo\nPrénom    : Abdoulaye Gassimou\nE-Mail    : " + EMAIL + "\nAdresse   : Eintrachtstraße 30as, 52353 Düren, NRW\nMobilité  : Permis B, véhicule personnel",
    contact: "E-Mail       : " + EMAIL + "\nLocalisation : Düren, NRW (Aachen / Köln)\nTelephone : +49 163 88438876",
    coffee: "Avec plaisir ! Dis-moi simplement quand tu es disponible pour échanger à Düren, Aachen ou Cologne.",
    help: "Commandes disponibles : whoami, cv, skills, personendaten, contact, coffee, clear"
  }
};

/* ===== STATE ===== */
let currentLang = "de";
let cmdHistory = [];
let historyIndex = -1;

/* ===== THEME ===== */
const htmlEl = document.documentElement;
const themeBtn = document.getElementById("theme-btn");
const savedTheme = localStorage.getItem("abdoul_theme") || "dark";
htmlEl.setAttribute("data-theme", savedTheme);
themeBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";

themeBtn.addEventListener("click", () => {
  const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
  htmlEl.setAttribute("data-theme", next);
  localStorage.setItem("abdoul_theme", next);
  themeBtn.textContent = next === "dark" ? "☀️" : "🌙";
});

/* ===== LANGUAGE ===== */
const langBtn = document.getElementById("lang-btn");
langBtn.addEventListener("click", () => {
  currentLang = currentLang === "de" ? "fr" : "de";
  htmlEl.lang = currentLang;
  langBtn.textContent = currentLang === "de" ? "FR" : "DE";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (i18n[currentLang][key]) {
      el.innerHTML = i18n[currentLang][key];
    }
  });
});

/* ===== MOBILE MENU ===== */
const hamburgerBtn = document.getElementById("hamburger-btn");
const mobileMenu = document.getElementById("mobile-menu");
hamburgerBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});
mobileMenu.querySelectorAll("a, button").forEach((el) => {
  el.addEventListener("click", () => mobileMenu.classList.remove("open"));
});

/* ===== TERMINAL ===== */
const termSection = document.getElementById("terminal-section");
const termBody = document.getElementById("term-body");
const termInput = document.getElementById("term-input");
const termForm = document.getElementById("term-form");

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function runCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;

  cmdHistory.push(raw.trim());
  historyIndex = cmdHistory.length;

  if (cmd === "clear") {
    termBody.innerHTML = "";
    return;
  }

  const dict = cmdResponses[currentLang];
  let output = "";

  if (cmd === "personendaten" || cmd === "daten" || cmd === "personen daten") {
    output = dict.personendaten;
  } else if (dict[cmd]) {
    output = dict[cmd];
  } else {
    output = (currentLang === "de" ? "Unbekannter Befehl: " : "Commande inconnue : ") + raw + "\n" + dict.help;
  }

  const entry = document.createElement("div");
  entry.className = "term-entry";
  entry.innerHTML =
    '<div><span class="term-prompt">abdoul-sys:~$</span>' + escapeHtml(raw) + "</div>" +
    '<div class="term-out">' + escapeHtml(output) + "</div>";
  termBody.appendChild(entry);
  termBody.scrollTop = termBody.scrollHeight;
}

function openTerminal(autoCmd) {
  termSection.classList.add("open");
  if (autoCmd) {
    runCommand(autoCmd);
  } else if (termBody.children.length === 0) {
    runCommand("whoami");
  }
  termSection.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => termInput.focus(), 350);
}

function closeTerminal() {
  termSection.classList.remove("open");
}

document.getElementById("open-terminal-nav").addEventListener("click", () => openTerminal());
document.getElementById("open-terminal-mobile").addEventListener("click", () => openTerminal());
document.getElementById("open-terminal-contact").addEventListener("click", () => openTerminal());
document.getElementById("open-cv-terminal").addEventListener("click", () => openTerminal("cv"));
document.getElementById("term-close-btn").addEventListener("click", closeTerminal);
document.getElementById("term-dot-close").addEventListener("click", closeTerminal);

document.querySelectorAll(".term-pill").forEach((pill) => {
  pill.addEventListener("click", () => runCommand(pill.getAttribute("data-cmd")));
});

termForm.addEventListener("submit", (e) => {
  e.preventDefault();
  runCommand(termInput.value);
  termInput.value = "";
});

termInput.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && historyIndex > 0) {
    historyIndex--;
    termInput.value = cmdHistory[historyIndex];
  } else if (e.key === "ArrowDown") {
    if (historyIndex < cmdHistory.length - 1) {
      historyIndex++;
      termInput.value = cmdHistory[historyIndex];
    } else {
      historyIndex = cmdHistory.length;
      termInput.value = "";
    }
  }
});

/* ===== COPY EMAIL & TOAST ===== */
const toast = document.getElementById("toast");
document.getElementById("copy-email-btn").addEventListener("click", () => {
  navigator.clipboard.writeText(EMAIL).catch(() => {});
  toast.textContent = i18n[currentLang].toast_copied;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
});
