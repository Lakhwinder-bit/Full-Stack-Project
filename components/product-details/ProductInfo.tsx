"use client";

import { Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";

interface Size {
  name: string;
  available: boolean;
}

interface Product {
  title: string;
  price: number;
  oldPrice: number;
  discountPrice: number;
  size: Size[];
}

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const { title, price, oldPrice, discountPrice, size } = product;

  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  return (
    <div>
      {/* Category */}
      <p className="mb-2 text-xs uppercase tracking-wider text-gray-500">
        Men / T-Shirt
      </p>

      {/* Title */}
      <h1 className="mb-4 text-3xl font-semibold">
        {title}
      </h1>

      {/* Price */}
      <div className="mb-8 flex items-center gap-3">
        <span className="text-3xl font-bold">
          ₹{price}
        </span>

        <span className="text-lg text-gray-400 line-through">
          ₹{oldPrice}
        </span>

        <span className="rounded-full bg-black px-3 py-1 text-xs text-white">
          {discountPrice}% OFF
        </span>
      </div>

      {/* Size */}
      <div className="mb-8">
        <p className="mb-3 font-medium">
          Select Size
        </p>

        <div className="flex flex-wrap gap-3">
          {size.map((item) => (
            <button
              key={item.name}
              disabled={!item.available}
              onClick={() => setSelectedSize(item.name)}
              className={`flex h-11 w-11 items-center justify-center rounded-lg border transition ${
                !item.available
                  ? "cursor-not-allowed bg-gray-100 text-gray-400 line-through"
                  : selectedSize === item.name
                  ? "border-black bg-black text-white"
                  : "hover:border-black"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="mb-5 flex gap-4">
        <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#555554] py-3 text-white transition hover:bg-black">
          <ShoppingBag size={18} />
          Add to Bag
        </button>

        <button className="flex h-12 w-12 items-center justify-center rounded-xl border">
          <Heart size={20} />
        </button>
      </div>

      {/* Shipping */}
      <div className="rounded-xl border bg-white p-4">
        <h3 className="mb-2 font-semibold">
          Free Shipping
        </h3>

        <p className="text-sm text-gray-500">
          Free shipping on all orders over ₹1500.
          Delivery in 3–5 business days.
        </p>
      </div>

      {/* Description */}
      <div className="mt-8">
        <h3 className="mb-3 text-lg font-semibold">
          Product Description
        </h3>

        <p className="leading-7 text-gray-600">
          Premium quality fabric designed for everyday comfort and style.
          This product is lightweight, breathable, and made for long-lasting
          wear. Perfect for casual outings and everyday use.
        </p>
      </div>
    </div>
  );
}