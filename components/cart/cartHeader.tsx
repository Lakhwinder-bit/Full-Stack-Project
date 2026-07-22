"use client";

import { X } from "lucide-react";

interface CartHeaderProps {
  setOpenCart: (value: boolean) => void;
}

export default function CartHeader({
  setOpenCart,
}: CartHeaderProps) {
  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="text-lg font-semibold">Your Cart</h2>

        <X
          className="cursor-pointer"
          onClick={() => setOpenCart(false)}
        />
      </div>

      {/* Clear Cart */}
      <div className="flex justify-end p-4">
        <button className="rounded-lg border-2 border-[#555554] bg-white px-4 py-2 text-sm transition hover:bg-[#555554] hover:text-white">
          Clear Cart
        </button>
      </div>
    </>
  );
}