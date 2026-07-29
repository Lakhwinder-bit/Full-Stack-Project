"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import SlideToCheckout from "./slideCheckouut";
interface CartFooterProps {
  subtotal: number;
}
// import { useRouter } from "next/navigation";

export default function CartFooter({ subtotal }: CartFooterProps) {
  const shipping = 0;
  const total = subtotal + shipping;
  // const router = useRouter();
    const handleCheckout = () => {
    // your checkout logic / navigation here
    
    setTimeout(()=>{

      window.location.href = "/check-out";
    },1000)
  };

  return (
    <div className="rounded-t-[40px] bg-white px-8 py-8 shadow-[0_-10px_30px_rgba(0,0,0,0.08)]">
      {/* Total */}
      <div className="flex items-center justify-between">
        <div className="text-start">
          <p className="text-sm text-gray-500">
            Taxes & Shipping
          </p>

          <p className="mt-1 text-sm font-medium text-green-600">
            Calculated at checkout
          </p>
        </div>
          <div>
          <p className="text-sm text-gray-500">Subtotal</p>
          <h2 className="mt-1 text-2xl font-bold text-gray-900">
            ₹{total}
          </h2>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-4 flex flex-col gap-4 sm:flex-row">
        {/* <Link
          href="/products"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-gray-300 py-4 text-base font-semibold transition-all hover:bg-gray-100"
        >
          <ArrowLeft size={18} />
          Shopping
        </Link> */}

      <div className="flex-1">
  
          <SlideToCheckout onCheckout={handleCheckout} />
</div>
      </div>

     
    </div>
  );
}