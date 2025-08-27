import { addCartItem, type CartItemDisplayInfo } from "../stores/cartStore";
import styles from "./PlusMinus.module.css";
type Props = {
  item: CartItemDisplayInfo;
};

export default function Plus({ item }: Props) {
  return (
    <button className={styles.buttonStyle} onClick={() => addCartItem(item)}>
      <svg
        className={styles.icon}
        width={20}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    </button>
  );
}
