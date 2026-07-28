"use client";

import { X } from "lucide-react";

interface CartHeaderProps {
  setOpenCart: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function CartHeader({
  setOpenCart,
}: CartHeaderProps) {
  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 px-8 py-6">
        <h2 className="text-2xl font-semibold tracking-wide">
          Your Cart
        </h2>

        <button
          onClick={() => setOpenCart(false)}
          className="rounded-full p-2 transition hover:bg-gray-100"
        >
          <X size={26} />
        </button>
      </div>

      {/* Clear Cart */}
      {/* <div className="flex justify-end px-8 py-4">
        <button className="rounded-lg border border-gray-300 bg-white px-5 py-2 text-sm font-medium transition hover:bg-black hover:text-white">
          Clear Cart
        </button>
      </div> */}
    </>
  );
}