import { isCartOpen } from "../stores/cartStore";

document.addEventListener("astro:after-swap", () => {
  isCartOpen.set(false);
});
