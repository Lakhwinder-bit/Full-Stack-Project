"use client";

import Image from "next/image";
import { Tag, Truck } from "lucide-react";
import { useState } from "react";
import SuccessModal from "./SuccessModal";
import SlideToCheckout from "../cart/slideCheckouut";
import { useRouter } from "next/navigation";
const cartItems = [
  {
    id: 1,
    name: "Nike Air Max 270",
    color: "Black",
    size: "42",
    qty: 1,
    price: 2499,
    image: "/images/product-1.jpg",
  },
  {
    id: 2,
    name: "Oversized Hoodie",
    color: "White",
    size: "L",
    qty: 2,
    price: 1499,
    image: "/images/product-2.jpg",
  },
];

export default function OrderSummary() {
  const [showSuccess, setShowSuccess] = useState(false);
  const subtotal = 5497;
  const shipping = 0;
  const tax = 0;
  const total = subtotal + shipping + tax;
  const router = useRouter();
  const handleCheckout = () => {
   setShowSuccess(true);
      setTimeout(()=>{

     router.push("/product");
    },2000)
  }

  return (
    <aside className="sticky top-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
             Your Order Summary
          </h2>

          <p className="text-sm text-gray-500">
            {cartItems.length} Items
          </p>
        </div>
      </div>

      {/* Products */}
      <div className="space-y-5">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 rounded-2xl border border-gray-100 p-3"
          >
            <div className="relative h-24 w-24 overflow-hidden rounded-xl bg-gray-100">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col">
              <h3 className="font-semibold">
                {item.name}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {item.color} • Size {item.size}
              </p>

              <div className="mt-auto flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  Qty {item.qty}
                </span>

                <span className="font-semibold">
                  ₹{item.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Coupon */}
      <div className="mt-8">
        <label className="mb-3 flex items-center gap-2 font-semibold">
          <Tag size={18} />
          Promo Code
        </label>

        <div className="flex gap-3">
          <input
            placeholder="Enter coupon"
            className="h-12 flex-1 rounded-xl border border-gray-300 px-4 outline-none focus:border-black"
          />

          <button className="rounded-xl bg-black px-5 text-white transition hover:bg-gray-800">
            Apply
          </button>
        </div>
      </div>

      {/* Price */}
      <div className="mt-8 space-y-4 border-t pt-6">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>

          <span>₹{subtotal}</span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>

          <span className="text-green-600">
            FREE
          </span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Taxes</span>

          <span>₹0</span>
        </div>

        <div className="flex justify-between border-t pt-5 text-xl font-bold">
          <span>Total</span>

          <span>₹{total}</span>
        </div>
      </div>

      {/* Delivery */}
      <div className="mt-8 rounded-2xl bg-gray-50 p-4">
        <div className="flex gap-3">
          <Truck className="mt-1" size={20} />

          <div>
            <p className="font-semibold">
              Estimated Delivery
            </p>

            <p className="text-sm text-gray-500">
              Jul 31 - Aug 2
            </p>
          </div>
        </div>
      </div>

      {/* Slide Button */}
     <div className="mt-8">
  {/* <SlidePlaceOrder onComplete={() => setShowSuccess(true)} /> */}
   <SlideToCheckout onCheckout={handleCheckout} />
        
</div>

<SuccessModal 
open={showSuccess}
onClose={() => setShowSuccess(false)} />

      {/* Secure */}
      <p className="mt-5 text-center text-xs text-gray-500">
        🔒 Secure Checkout • 256-bit SSL Encryption
      </p>
    </aside>
  );
}