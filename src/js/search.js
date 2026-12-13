// Panneau de recherche : envoi, fermeture et réouverture.
// À l'envoi, l'événement "search:submit" est émis avec detail.query.
// Un élément avec data-search-open="search-panel" rouvre le panneau.
document.querySelectorAll(".search").forEach((panel) => {
  const form = panel.querySelector(".search__form");
  const input = panel.querySelector(".search__input");
  const closeButton = panel.querySelector(".search__close");
  const status = panel.querySelector(".search__status");
  const output = panel.querySelector(".search__query");
  const icon = panel.querySelector(".menu-icon");
  let opener = null;

  const showQuery = (query) => {
    output.textContent = `" ${query} "`;
    status.hidden = query === "";
  };

  const close = () => {
    icon.classList.remove("is-open");
    panel.hidden = true;
    opener?.setAttribute("aria-expanded", "false");
    opener?.focus();
    panel.dispatchEvent(new CustomEvent("search:close", { bubbles: true }));
  };

  closeButton.addEventListener("click", close);

  // Échap : vide d'abord le champ, puis ferme le panneau
  panel.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();

    if (event.target === input && input.value) {
      input.value = "";
    } else {
      close();
    }
  });

  form.addEventListener("submit", (event) => {
    // pas encore de moteur de recherche : on évite le rechargement
    event.preventDefault();

    const query = input.value.trim();
    if (!query) {
      input.focus();
      return;
    }

    showQuery(query);
    form.dispatchEvent(
      new CustomEvent("search:submit", { bubbles: true, detail: { query } })
    );
  });

  document
    .querySelectorAll(`[data-search-open="${panel.id}"]`)
    .forEach((button) => {
      button.setAttribute("aria-expanded", !panel.hidden);
      button.addEventListener("click", () => {
        opener = button;
        if (!panel.hidden) {
          close();
          return;
        }
        panel.hidden = false;
        button.setAttribute("aria-expanded", "true");
        // recalcul du style : la croix s'anime à partir des deux barres
        void icon.offsetWidth;
        icon.classList.add("is-open");
        input.focus();
      });
    });

  // panneau masqué au chargement : l'icône démarre fermée
  icon.classList.toggle("is-open", !panel.hidden);
  showQuery(input.value.trim());
});
