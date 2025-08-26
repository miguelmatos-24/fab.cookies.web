import { useStore } from "@nanostores/preact";
import { isOpen } from "../stores/navStore";
import styles from "./MobileNavLinks.module.css";

export default function MobileNavLinks() {
  const $isOpen = useStore(isOpen);

  const links = [
    { href: "/", text: "Home" },
    { href: "/about", text: "About" },
    { href: "/cookies", text: "Cookies" },
  ];

  return (
    <aside hidden={!$isOpen} className={styles.container}>
      <ul>
        {links.map((link) => (
          <li className={styles.list}>
            <a onClick={() => isOpen.set(!$isOpen)} href={link.href}>
              {link.text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
