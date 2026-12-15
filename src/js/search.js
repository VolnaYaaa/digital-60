// Panneau de recherche : envoi, fermeture et réouverture.
// À l'envoi, l'événement "search:submit" est émis avec detail.query.
// Un élément avec data-search-open="search-panel" rouvre le panneau.
import { articles } from "./search-data.js";

const arrowSrc = new URL("../assets/img/icon/next-arrow-icon.svg", import.meta.url);

// minuscules, sans accents : « Noël » et « noel » se valent
const normalize = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// tous les mots de la requête doivent se retrouver dans le titre, les tags ou l'auteur·e
const searchArticles = (query) => {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return articles.filter((article) => {
    const haystack = normalize(`${article.title} ${article.tags} ${article.author || ""}`);
    return words.every((word) => haystack.includes(word));
  });
};

const resultHtml = (article) => `
  <article class="preview-text">
    <p class="preview-text__tags">${escapeHtml(article.tags)}</p>
    <h3 class="preview-text__title">${escapeHtml(article.title)}</h3>
    <a class="preview-text__link" href="${escapeHtml(article.link)}" aria-label="Lire plus : ${escapeHtml(article.title)}">
      Lire plus
      <span class="preview-text__arrow"><img src="${arrowSrc}" width="13.75" height="12.068" alt=""></span>
    </a>
  </article>`;

document.querySelectorAll(".search").forEach((panel) => {
  const form = panel.querySelector(".search__form");
  const input = panel.querySelector(".search__input");
  const closeButton = panel.querySelector(".search__close");
  const status = panel.querySelector(".search__status");
  const output = panel.querySelector(".search__query");
  const icon = panel.querySelector(".menu-icon");
  const results = panel.querySelector(".search__results");
  const count = panel.querySelector(".search__count");
  let opener = null;

  const showQuery = (query) => {
    output.textContent = `" ${query} "`;
    status.hidden = query === "";

    const found = searchArticles(query);
    results.innerHTML = found.map(resultHtml).join("");
    count.textContent =
      query === "" ? "" : found.length ? `(${found.length})` : "— aucun résultat";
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
      showQuery("");
    } else {
      close();
    }
  });

  // recherche au fil de la frappe
  input.addEventListener("input", () => showQuery(input.value.trim()));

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
