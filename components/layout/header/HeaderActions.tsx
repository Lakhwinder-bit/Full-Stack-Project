import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import CartDrawer from "@/components/cart/CartDrawer";

export default function HeaderActions() {
   const [openCart, setOpenCart] = useState(false);
  return (
    <div className="flex items-center gap-5">
      {/* Wishlist */}
      <Link
        href="/likepage"
        className="relative hover:text-gray-600 transition-colors text-black"
      >
        <Heart size={20} />

        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
          2
        </span>
      </Link>

      {/* Cart */}
      <button
        type="button"
        className="relative cursor-pointer hover:text-gray-600 transition-colors text-black"
        onClick={()=>{setOpenCart(true)}}
      >
        <ShoppingBag size={22} />

        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
          3
        </span>
      </button>
        <CartDrawer
         open={openCart}
        setOpenCart={setOpenCart}
      />
    </div>
  );
}