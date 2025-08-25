import type { ComponentChildren } from "preact";
import type { CartItemDisplayInfo } from "../stores/cartStore";
import { addCartItem } from "../stores/cartStore";

type Props = {
  item: CartItemDisplayInfo;
  children: ComponentChildren;
};

export default function AddToCartForm({ item, children }: Props) {
  function addToCart(e: SubmitEvent) {
    e.preventDefault();
    addCartItem(item);
  }

  return <form onSubmit={addToCart}>{children}</form>;
}
