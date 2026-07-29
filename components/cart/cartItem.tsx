"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItemType } from "./cartData";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  return (
    <div className="mb-6 rounded-3xl bg-white px-2 py-2 mt-3 shadow-md transition-all duration-300 hover:shadow-xl cursor-pointer">
      <div className="flex gap-4">
        {/* Product Image */}
        <div className="relative h-25 w-1/6 overflow-hidden rounded-2xl bg-gray-100">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-1  justify-between items-start">
          <div className="flex flex-col items-start gap-2">
            <h3 className="text-sm font-semibold text-gray-900">
              {item.title}
            </h3>
            <div className="flex items-center gap-3">
            <p className="text-xs text-gray-900 font-bold">
              <span className="text-gray-500">Size: </span>{item.selectedSize}
            </p>

            <p className="text-xs text-gray-900 font-bold">
             <span className="text-gray-500">Color: </span>{item.selectedColor}
            </p>

           
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">
             ₹{item.price}
            </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">

            {/* Quantity */}
            <div className="flex flex-col items-center gap-3 pr-4">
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
              <div className="flex items-center justify-between ">

            <p className="text-md font-bold  text-gray-900">
              <span className="text-gray-600">Total:</span> ₹{item.price * item.quantity}
            </p>
          </div> 
          </div>
          </div>

          
        
        </div>
      </div>
    </div>
  );
}