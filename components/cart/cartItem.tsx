"use client";

import Image from "next/image";

interface CartItemProps {
  item: {
    id: number;
    title: string;
    image: string;
    price: number;
    quantity: number;
    selectedSize: string;
    selectedColor: string;
  };
}

export default function CartItem({ item }: CartItemProps) {
  return (
    <div className="flex gap-4 rounded-xl bg-white p-3 shadow-md hover:shadow-lg transition">
      {/* Product Image */}
      <Image
        src={item.image}
        alt={item.title}
        width={100}
        height={100}
        className="h-24 w-24 rounded-lg object-cover object-top"
      />

      {/* Product Details */}
      <div className="flex w-full justify-between">
        <div>
          <h2 className="text-base font-medium">{item.title}</h2>

          <p className="mt-1 text-sm text-gray-500">
            Size: {item.selectedSize}
          </p>

          <p className="text-sm text-gray-500">
            Color: {item.selectedColor}
          </p>

          <h3 className="mt-3 text-lg font-semibold">
            ₹{item.price}
          </h3>
        </div>

        {/* Quantity */}
        <div className="flex flex-col items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#555554] text-white">
              -
            </button>

            <span className="font-medium">
              {item.quantity}
            </span>

            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#555554] text-white">
              +
            </button>
          </div>

          <h3 className="font-semibold">
            ₹{item.price * item.quantity}
          </h3>
        </div>
      </div>
    </div>
  );
}