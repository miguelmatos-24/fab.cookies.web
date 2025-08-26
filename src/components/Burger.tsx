import { useStore } from "@nanostores/preact";
import { isOpen } from "../stores/navStore";
import styles from "./Burger.module.css";

export default function Burger() {
  const $isOpen = useStore(isOpen);
  return (
    <button onClick={() => isOpen.set(!$isOpen)} className={styles.buttonStyle}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        stroke-width="3"
        stroke="currentColor"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path stroke="none" d="M0 0h24v24H0z" />
        <line x1="4" y1="6" x2="20" y2="6" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="18" x2="20" y2="18" />
      </svg>
    </button>
  );
}
