// Page article : marque-page, « Charger plus » et carrousel « à lire aussi ».
import { markCutCards } from "./cut-cards.js";

// marque-page : enregistre l'article (mémorisé dans le navigateur) avec un petit rebond
document.querySelectorAll(".article-meta__bookmark").forEach((button) => {
  const key = `bookmark:${location.pathname}`;
  // le libellé reste fixe : aria-pressed indique si l'article est enregistré
  const setSaved = (saved) => button.setAttribute("aria-pressed", String(saved));

  setSaved(localStorage.getItem(key) === "1");

  button.addEventListener("click", () => {
    const saved = button.getAttribute("aria-pressed") !== "true";
    setSaved(saved);
    if (saved) localStorage.setItem(key, "1");
    else localStorage.removeItem(key);

    // relance l'animation à chaque enregistrement
    button.classList.remove("is-animating");
    if (saved) {
      void button.offsetWidth;
      button.classList.add("is-animating");
    }
  });

  button.addEventListener("animationend", () => button.classList.remove("is-animating"));
});

document.querySelectorAll(".definitions").forEach((section) => {
  const hiddenItems = section.querySelectorAll(".definitions__more");
  const button = section.querySelector(".definitions__button");
  if (!hiddenItems.length) return;

  // sans JavaScript, toutes les définitions restent visibles
  hiddenItems.forEach((item) => (item.hidden = true));
  button.hidden = false;

  button.addEventListener("click", () => {
    hiddenItems.forEach((item) => (item.hidden = false));
    button.hidden = true;
    hiddenItems[0].querySelector("a").focus();
  });
});

document.querySelectorAll(".related").forEach((section) => {
  const list = section.querySelector(".related__list");
  const cards = [...list.children];
  const previous = section.querySelector(".related__arrow--prev");
  const next = section.querySelector(".related__arrow--next");
  const counter = section.querySelector(".related__counter");
  const current = counter.querySelector("span");
  counter.lastChild.textContent = `/${cards.length}`; // total = nombre de cartes
  let index = 0;

  const show = (target) => {
    index = Math.max(0, Math.min(target, cards.length - 1));
    cards.forEach((card, i) => card.classList.toggle("is-active", i === index));
    current.textContent = index + 1;
    previous.disabled = index === 0;
    next.disabled = index === cards.length - 1;
  };

  const scrollToCurrent = () => {
    const padding = parseFloat(getComputedStyle(list).paddingLeft);
    list.scrollTo({ left: cards[index].offsetLeft - padding, behavior: "smooth" });
  };

  previous.addEventListener("click", () => {
    show(index - 1);
    scrollToCurrent();
  });
  next.addEventListener("click", () => {
    show(index + 1);
    scrollToCurrent();
  });

  markCutCards(list);

  show(0);
});
