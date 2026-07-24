"use client";

import cartItems from "./cartData";
import CartItem from "../cart/cartItem";
import EmptyCart from "./EmptyCart";

export default function CartList() {
  if (cartItems.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="h-[60%] overflow-y-auto p-4">
      <div className="space-y-4">
        {cartItems.map((item) => (
          <CartItem
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </div>
  );
}