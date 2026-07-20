"use client";

import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";

export default function ProductCard() {
  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-[350px] overflow-hidden">
        <Image
          src="/images/gym.png"
          alt="Product"
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Wishlist */}
        <button className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md">
          <Heart size={18} />
        </button>

        {/* Add to Cart */}
        <button className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black px-5 py-3 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
          <ShoppingBag size={18} />
          Add to Cart
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-sm text-gray-500">Men Collection</p>

        <h3 className="mt-2 text-lg font-semibold">
          Premium Cotton T-Shirt
        </h3>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-bold">$59</span>

          <div className="text-yellow-500">★★★★★</div>
        </div>
      </div>
    </div>
  );
}