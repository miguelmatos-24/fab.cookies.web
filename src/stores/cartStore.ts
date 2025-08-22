import { atom, map } from "nanostores";

export const isCartOpen = atom(false);

export type CartItem = {
  id: string;
  name: string;
  price: string;
  imageUrl: string;
  quantity: number;
};

export type CartItemDisplayInfo = Pick<
  CartItem,
  "id" | "name" | "imageUrl" | "price"
>;

export const cartItems = map<Record<string, CartItem>>({});

export function addCartItem({
  id,
  name,
  price,
  imageUrl,
}: CartItemDisplayInfo) {
  const existingEntry = cartItems.get()[id];
  if (existingEntry) {
    cartItems.setKey(id, {
      ...existingEntry,
      quantity: existingEntry.quantity + 1,
    });
  } else {
    cartItems.setKey(id, {
      id,
      name,
      price,
      imageUrl,
      quantity: 1,
    });
  }
}
