// Accueil (mobile) : les vignettes coupées par le bord des carrousels sont transparentes.
import { markCutCards } from "./cut-cards.js";

document
  .querySelectorAll(".category__texts, .category__videos")
  .forEach(markCutCards);
