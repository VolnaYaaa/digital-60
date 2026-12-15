// Page article : « Charger plus » et carrousel « à lire aussi ».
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

  // les cartes qui ne sont pas entièrement visibles deviennent transparentes
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-cut", entry.intersectionRatio < 0.98);
      });
    },
    { root: list, threshold: [0, 0.25, 0.5, 0.75, 0.98, 1] }
  );
  cards.forEach((card) => observer.observe(card));

  show(0);
});
