"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function EmptyCart() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-12 text-center">
      {/* Icon */}
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
        <ShoppingCart
          size={42}
          className="text-gray-500"
        />
      </div>

      {/* Heading */}
      <h2 className="text-2xl font-semibold text-gray-800">
        Your Cart is Empty
      </h2>

      {/* Description */}
      <p className="mt-3 max-w-sm text-gray-500">
        Looks like you haven't added any products yet.
      </p>

      {/* Button */}
      <Link
        href="/products"
        className="mt-8 rounded-lg bg-[#555554] px-6 py-3 text-white transition hover:bg-black"
      >
        Continue Shopping
      </Link>
    </div>
  );
}