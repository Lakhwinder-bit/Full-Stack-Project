"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItemType } from "./cartData";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  return (
    <div className="mb-6 rounded-3xl bg-white px-2 py-3 mt-3 shadow-md transition-all duration-300 hover:shadow-xl cursor-pointer">
      <div className="flex gap-4">
        {/* Product Image */}
        <div className="relative h-auto w-1/6 overflow-hidden rounded-2xl bg-gray-100">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-1  justify-between items-start">
          <div className="flex flex-col items-start gap-3">
            <h3 className="text-sm font-semibold text-gray-900">
              {item.title}
            </h3>
            <div className="flex items-center gap-3">
            <p className="text-xs text-gray-900 bg-gray-300 px-3 rounded-2xl py-1">
              Size: {item.selectedSize}
            </p>

            <p className="text-xs text-gray-900 bg-gray-300 px-2 rounded-2xl py-1">
              Color: {item.selectedColor}
            </p>

           
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">
             ₹{item.price * item.quantity}
            </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">

            {/* Quantity */}
            <div className="flex items-center gap-3">
              <button className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border transition hover:bg-gray-100">
                <Minus size={12} />
              </button>

              <span className="w-6 text-center font-semibold">
                {item.quantity}
              </span>

              <button className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#555554] text-white transition hover:scale-105">
                <Plus size={12} />
              </button>
            </div>
          </div>

          {/* Bottom Row
          <div className="mt-5 flex items-center justify-between border-t pt-4">
            <button className="flex items-center gap-2 text-red-500 transition hover:text-red-600">
              <Trash2 size={18} />
              <span className="text-sm font-medium">Remove</span>
            </button>

            <p className="text-lg font-semibold">
              Total: ₹{item.price * item.quantity}
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
}