// Menu : <dialog> modale (Échap et focus gérés par le navigateur).
// Un élément avec data-menu-open="site-menu" l'ouvre.
document.querySelectorAll("dialog.menu").forEach((menu) => {
  const icon = menu.querySelector(".menu-icon");
  const openers = document.querySelectorAll(`[data-menu-open="${menu.id}"]`);

  const setExpanded = (value) => {
    openers.forEach((button) => button.setAttribute("aria-expanded", value));
  };

  openers.forEach((button) => {
    button.addEventListener("click", () => {
      menu.showModal();
      setExpanded(true);
      // recalcul du style : la croix s'anime à partir des deux barres
      void icon.offsetWidth;
      icon.classList.add("is-open");
    });
  });

  menu
    .querySelector(".menu__close")
    .addEventListener("click", () => menu.close());

  // bouton Close ou touche Échap
  menu.addEventListener("close", () => {
    icon.classList.remove("is-open");
    setExpanded(false);
  });

  setExpanded(false);
});
