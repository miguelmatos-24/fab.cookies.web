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
    totalCart.set(totalCart.get() + parseInt(price))
  } else {
    cartItems.setKey(name, {
      name,
      price,
      imageUrl,
      quantity: 1,
    });
    cartCounter.set(cartCounter.get() + 1);
    totalCart.set(totalCart.get() + parseInt(price))
  }
}
