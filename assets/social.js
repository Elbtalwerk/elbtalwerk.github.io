/* Social-Media-Links von ELBTALWERK.
   Link zwischen die Anführungszeichen eintragen, z. B. instagram: "https://www.instagram.com/elbtalwerk/".
   Leer = Symbol wird blass als „folgt bald“ gezeigt und ist nicht anklickbar.
   Ganze Zeile löschen = Symbol verschwindet. Reihenfolge hier = Reihenfolge auf der Seite. */
const SOCIAL = {
  instagram:     "https://www.instagram.com/elbtalwerk/",
  pinterest:     "https://www.pinterest.de/elbtalwerk_de/",
  facebook:      "https://www.facebook.com/profile.php?id=61597050255110",
  whatsapp:      "https://wa.me/4935247565080",
  etsy:          "",
  kleinanzeigen: "",
  google:        "",
};

(() => {
  const NAMES = {instagram:"Instagram", pinterest:"Pinterest", facebook:"Facebook", whatsapp:"WhatsApp",
                 etsy:"Etsy", kleinanzeigen:"Kleinanzeigen", google:"Google"};
  const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const ICONS = {
    instagram: `<rect x="3" y="3" width="18" height="18" rx="5" ${S}/><circle cx="12" cy="12" r="4" ${S}/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>`,
    pinterest: `<circle cx="12" cy="12" r="9" ${S}/><path d="M10.5 20 12.6 11.3M11 14.6c.6.9 1.5 1.3 2.5 1.3 2.3 0 3.8-2 3.8-4.6 0-2.8-2.3-4.6-5.1-4.6-3.1 0-5 2.2-5 4.6 0 1 .4 2 1.1 2.5" ${S}/>`,
    facebook:  `<path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H9v3h2.6V21" ${S}/>`,
    whatsapp:  `<path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8.1 19z" ${S}/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1-.4-2-1.4-2.4-2.4l.9-1-1-2z" ${S}/>`,
    etsy:      `<path d="M8 5h9v3M8 5v14h9v-3M8 12h6" ${S}/>`,
    kleinanzeigen: `<path d="M3 12V4h8l10 10-7 7z" ${S}/><circle cx="7.5" cy="8.5" r="1.5" fill="currentColor"/>`,
    google:    `<path d="M20 12.2c0-.6 0-1.1-.1-1.7H12v3.3h4.5a4.6 4.6 0 0 1-8.9-1.8A4.6 4.6 0 0 1 15.2 9l2.3-2.3A8 8 0 1 0 20 12.2z" ${S}/>`,
  };
  const css = document.createElement('style');
  css.textContent = '.social{display:flex;flex-wrap:wrap;gap:10px}.social a,.social span{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1.5px solid currentColor;color:inherit;text-decoration:none}.social a:hover{background:var(--spark);border-color:var(--spark);color:#1a0d00}.social span{opacity:.35;cursor:default}.social svg{width:22px;height:22px}';
  document.head.append(css);
  for (const box of document.querySelectorAll('.social')) {
    for (const [key, url] of Object.entries(SOCIAL)) {
      if (!ICONS[key]) continue;
      const ok = /^https:\/\//.test(url);
      const el = document.createElement(ok ? 'a' : 'span');
      const label = NAMES[key] + (ok ? '' : ' – folgt bald');
      el.title = label; el.setAttribute('aria-label', label);
      if (ok) { el.href = url; el.target = '_blank'; el.rel = 'noopener'; }
      el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[key]}</svg>`;
      box.append(el);
    }
  }
})();
