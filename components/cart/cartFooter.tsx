"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface CartFooterProps {
  subtotal: number;
}

export default function CartFooter({ subtotal }: CartFooterProps) {
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="rounded-t-[40px] bg-white px-8 py-8 shadow-[0_-10px_30px_rgba(0,0,0,0.08)]">
      {/* Total */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Subtotal</p>
          <h2 className="mt-1 text-3xl font-bold text-gray-900">
            ₹{total}
          </h2>
        </div>

        <div className="text-right">
          <p className="text-sm text-gray-500">
            Taxes & Shipping
          </p>

          <p className="mt-1 text-sm font-medium text-green-600">
            Calculated at checkout
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/products"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-gray-300 py-4 text-base font-semibold transition-all hover:bg-gray-100"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>

        <button className="flex-1 rounded-full bg-[#4B4B4B] py-4 text-base font-semibold text-white transition-all hover:bg-black">
          Checkout
        </button>
      </div>

      {/* Secure Checkout */}
      <div className="mt-6 text-center">
        <p className="text-xs text-gray-500">
          🔒 Secure Checkout • 100% Safe Payment
        </p>
      </div>
    </div>
  );
}