import { useStore } from "@nanostores/preact";
import { cartItems, isCartOpen } from "../stores/cartStore";
import styles from "./CartFlyout.module.css";

export default function CartFlyout() {
  const $isCartOpen = useStore(isCartOpen);
  const $cartItems = useStore(cartItems);

  return (
    <aside hidden={!$isCartOpen} className={styles.container}>
      <div className={styles.checkoutLayout}>
        {Object.values($cartItems).length ? (
          <ul className={styles.list} role="list">
            {Object.values($cartItems).map((cartItem) => (
              <li className={styles.listItem}>
                <img
                  className={styles.listItemImg}
                  src={cartItem.imageUrl}
                  alt={cartItem.name}
                />
                <div>
                  <h3>{cartItem.name}</h3>
                  <p>Quantity: {cartItem.quantity}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>Your cart is empty!</p>
        )}

        <button className={styles.checkoutButton}>Checkout</button>
      </div>
    </aside>
  );
}
