    /* ====== Menu open/dicht ======
       Gebruikt jouw bestaande klassen: body.toonMenu (scroll-lock +
       logo-kleur) en .kruisje op de hamburger (het kruisje).
       Staat er in script.js al een hamburger-toggle? Haal die weg. */
       (function () {
        const hamburger = document.querySelector('.hamburger');
        const menu      = document.querySelector('.menu');
        const backdrop  = document.querySelector('.backdrop');
 
        function setMenu(open) {
            document.body.classList.toggle('toonMenu', open);
            hamburger.classList.toggle('kruisje', open);
            hamburger.setAttribute('aria-expanded', String(open));
            menu.setAttribute('aria-hidden', String(!open));
        }
 
        hamburger.addEventListener('click', () =>
            setMenu(!document.body.classList.contains('toonMenu'))
        );
        backdrop.addEventListener('click', () => setMenu(false));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setMenu(false);
        });
        menu.querySelectorAll('a').forEach((link) =>
            link.addEventListener('click', () => setMenu(false))
        );
    })();



/****************************************/
/*             Taal switch              */
/****************************************/
function setLanguage(lang) {
  // Tekst veranderen
  document.querySelectorAll("[data-nl]").forEach(el => {
    el.textContent = el.dataset[lang];
  });

  // Active class bij knoppen
  document.querySelectorAll(".lang-btn").forEach(btn => {
    if (btn.dataset.lang === lang) {
      btn.classList.add("active"); // active styling class
    } else {
      btn.classList.remove("active");
    }
  });

  // Opslaan in localStorage
  localStorage.setItem("lang", lang);
}

// Event listeners voor knoppen
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.lang);
  });
});

// Bij laden pagina
const savedLang = localStorage.getItem("lang") || "nl";
setLanguage(savedLang);
