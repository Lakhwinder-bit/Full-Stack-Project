"use client";

import { Tag } from "lucide-react";

export default function PromoCode() {
  return (
    <div className="mt-8">
      <div className="mb-3 flex items-center gap-2">
        <Tag size={18} />
        <h3 className="font-semibold">Promo Code</h3>
      </div>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter coupon"
          className="h-12 flex-1 rounded-xl border border-gray-300 px-4 outline-none transition focus:border-black"
        />

        <button className="rounded-xl bg-black px-6 text-white transition hover:bg-neutral-800">
          Apply
        </button>
      </div>
    </div>
  );
}