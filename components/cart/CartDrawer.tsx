"use client";

import CartHeader from "../cart/cartHeader";
import CartItem from "../cart/cartItem";
import CartFooter from "../cart/cartFooter";
import cartItems from "./cartData";

interface CartDrawerProps {
  open: boolean;
  setOpenCart: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function CartDrawer({
  open,
  setOpenCart,
}: CartDrawerProps) {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setOpenCart(false)}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-all duration-300 ${
          open
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-screen flex-col bg-[#FFF7ED] shadow-2xl transition-transform duration-500 w-full md:w-[70%] lg:w-[60%] xl:w-1/2 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <CartHeader setOpenCart={setOpenCart} />

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 pb-6">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))
          ) : (
            <div className="flex h-full items-center justify-center">
              <h3 className="text-lg font-medium text-gray-500">
                Your cart is empty pls add the new cart
              </h3>
            </div>
          )}
        </div>

        {/* Footer */}
        <CartFooter subtotal={subtotal} />
      </aside>
    </>
  );
}
