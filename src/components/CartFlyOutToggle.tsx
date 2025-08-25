import { useStore } from "@nanostores/preact";
import { isCartOpen } from "../stores/cartStore";
import Cart from "./Cart";
import styles from "./CartFlyoutToggle.module.css";

export default function CartFlyoutToggle() {
  const $isCartOpen = useStore(isCartOpen);
  return (
    <button
      class={styles.buttonStyle}
      onClick={() => isCartOpen.set(!$isCartOpen)}
    >
      <Cart />
    </button>
  );
}
