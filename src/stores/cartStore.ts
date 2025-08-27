import { atom, map } from "nanostores";

export const isCartOpen = atom(false);

export type CartItem = {
  name: string;
  price: string;
  imageUrl: string;
  quantity: number;
};

export type CartItemDisplayInfo = Pick<CartItem, "name" | "imageUrl" | "price">;

export const cartItems = map<Record<string, CartItem>>({});

export const cartCounter = atom(0);

export const totalCart = atom(0);

export function addCartItem({ name, price, imageUrl }: CartItemDisplayInfo) {
  const existingEntry = cartItems.get()[name];
  if (existingEntry) {
    cartItems.setKey(name, {
      ...existingEntry,
      quantity: existingEntry.quantity + 1,
    });
    cartCounter.set(cartCounter.get() + 1);
    totalCart.set(totalCart.get() + parseInt(price));
  } else {
    cartItems.setKey(name, {
      name,
      price,
      imageUrl,
      quantity: 1,
    });
    cartCounter.set(cartCounter.get() + 1);
    totalCart.set(totalCart.get() + parseInt(price));
  }
}

export function removeCartItem({ name, price }: CartItemDisplayInfo) {
  const existingEntry = cartItems.get()[name];
  if (existingEntry) {
    const newQuantity = existingEntry.quantity - 1;

    if (newQuantity <= 0) {
      // Remove item completely by creating a new object without the key
      const { [name]: _, ...rest } = cartItems.get();
      cartItems.set(rest);
    } else {
      // Otherwise, just update the quantity
      cartItems.setKey(name, {
        ...existingEntry,
        quantity: newQuantity,
      });
    }

    // Update counters
    cartCounter.set(cartCounter.get() - 1);
    totalCart.set(totalCart.get() - parseInt(price));
  }
}
