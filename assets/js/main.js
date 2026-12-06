/* =========================================================
   Toyekola Elongo — en-tête, menu et pied de page communs
   Modifier le menu ICI : il se met à jour sur toutes les pages.
   ========================================================= */

const MENU = [
  { label: "Accueil",        href: "index.html" },
  { label: "À propos",       href: "a-propos.html" },
  { label: "Nos programmes", href: "nos-programmes.html" },
  { label: "Équipe",         href: "equipe.html" },
  { label: "Blog",           href: "blog.html" },
  { label: "Contact",        href: "contact.html" },
];

// Même ordre que le menu principal
const FOOTER_LINKS = MENU;

// Pages juridiques (textes à vérifier avant publication)
const LEGAL_LINKS = [
  { label: "Mentions légales",               href: "#" },
  { label: "Politique de confidentialité",   href: "#" },
  { label: "Conditions d'utilisation",       href: "#" },
];

// Coordonnées (document de la cliente, page Contact).
const CONTACT = {
  about: "Toyekola Elongo est une initiative éducative à vocation communautaire, engagée pour la littératie et la numératie.",
  email: "info@toyekolaelongo.org",
  email2: "toyekolaelokgo@gmail.com",
  phone: "+243 991 696 235",
};

// Réseaux sociaux officiels (liens communiqués par la cliente, paramètres de suivi retirés)
// (Facebook et X retirés : ils pointaient vers les pages d'accueil génériques)
const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/toyekolaelongo/", icon: "insta" },
  { label: "Facebook",  href: "https://www.facebook.com/share/1A7hLsxyMN/", icon: "fb" },
];

(function () {
  const here = location.pathname.split("/").pop() || "index.html";
  const li = (items, current) =>
    items.map(i => `<li><a href="${i.href}"${current && i.href === here ? ' aria-current="page"' : ""}>${i.label}</a></li>`).join("");

  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="site-header__bar">
        <a class="brand" href="index.html" aria-label="Toyekola Elongo — Accueil"><img src="assets/img/logo-toyekola-elongo.webp" alt="Toyekola Elongo"></a>
        <button class="nav-toggle" aria-label="Ouvrir le menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <nav class="nav" aria-label="Menu principal"><ul>${li(MENU, true)}</ul></nav>
      </div>`;
    const btn = header.querySelector(".nav-toggle");
    const nav = header.querySelector(".nav");
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open);
    });
  }

  const ICON = {
    mail:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>',
    fb:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M15 3h-3a4 4 0 0 0-4 4v3H6v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  };

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="site-footer__grid">
          <div class="footer-brand">
            <a class="footer-brand__logo" href="index.html" aria-label="Toyekola Elongo — Accueil"><img src="assets/img/logo-toyekola-elongo-blanc.webp" alt="Toyekola Elongo"></a>
            <p>${CONTACT.about}</p>
            <p class="footer-brand__motto">Apprenons ensemble · Let’s Learn Together</p>
          </div>
          <div>
            <p class="site-footer__title">Navigation</p>
            <ul>${li(FOOTER_LINKS)}</ul>
          </div>
          <div>
            <p class="site-footer__title">Contact</p>
            <ul class="footer-contact">
              <li>${ICON.mail}<span><a href="mailto:${CONTACT.email}">${CONTACT.email}</a><br><a href="mailto:${CONTACT.email2}">${CONTACT.email2}</a></span></li>
              <li>${ICON.phone}<span>${CONTACT.phone}<br><small>Téléphone / WhatsApp</small></span></li>
            </ul>
          </div>
          <div>
            <p class="site-footer__title">Restons connectés</p>
            <ul class="footer-social">${SOCIAL.map(s => `<li><a href="${s.href}" target="_blank" rel="noopener">${ICON[s.icon]}${s.label}</a></li>`).join("")}</ul>
          </div>
        </div>
        <div class="site-footer__bottom">
          <span>© ${new Date().getFullYear()} Toyekola Elongo. Tous droits réservés.</span>
          <ul class="legal-links">${LEGAL_LINKS.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}</ul>
        </div>
      </div>`;
  }
})();
