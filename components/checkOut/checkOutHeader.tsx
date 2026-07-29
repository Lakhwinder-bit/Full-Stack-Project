"use client";

import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";

export default function CheckoutHeader() {
  return (
    <header className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}
        <div className="flex items-center gap-4">
          <Link
            href="/product"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 transition hover:bg-gray-100"
          >
            <ArrowLeft size={20} />
          </Link>

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Checkout
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Complete your order securely
            </p>
          </div>
        </div>

   
      </div>

    
    </header>
  );
}