import { useStore } from "@nanostores/preact";
import { cartItems, isCartOpen, totalCart } from "../stores/cartStore";
import styles from "./CartFlyout.module.css";
import Plus from "./Plus";
import Minus from "./Minus";

export default function CartFlyout() {
  const $isCartOpen = useStore(isCartOpen);
  const $cartItems = useStore(cartItems);
  const total = useStore(totalCart);

  return (
    <aside hidden={!$isCartOpen} className={styles.container}>
      <div className={styles.checkoutLayout}>
        {Object.values($cartItems).length ? (
          <>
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
                    <div className={styles.quantityDisplay}>
                      <p>Quantity:</p>
                      <div className={styles.quantity}>
                        <Plus item={cartItem} />
                        <span> {cartItem.quantity}</span>
                        <Minus item={cartItem} />
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>Your cart is empty!</p>
        )}
        <div className={styles.total}>
          <div className={styles.subTotal}>
            <p>Total:</p>
            <p>{total}€</p>
          </div>
          <button className={styles.checkoutButton}>
            <a href="/checkout">Checkout</a>
          </button>
        </div>
      </div>
    </aside>
  );
}
