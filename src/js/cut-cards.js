// Les cartes d'un carrousel qui ne sont pas entièrement visibles reçoivent la classe « is-cut »
// (le style les rend transparentes).
export function markCutCards(list) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-cut", entry.intersectionRatio < 0.98);
      });
    },
    { root: list, threshold: [0, 0.25, 0.5, 0.75, 0.98, 1] }
  );
  [...list.children].forEach((card) => observer.observe(card));
}
