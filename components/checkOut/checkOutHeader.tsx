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
            href="/cart"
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

        {/* Right */}
        <div className="flex items-center gap-3 rounded-2xl bg-gray-50 px-5 py-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-black text-white">
            <ShoppingBag size={20} />
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Secure Checkout
            </p>

            <p className="text-sm font-semibold text-gray-900">
              SSL Protected
            </p>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-8">
        <div className="flex items-center justify-between text-sm font-medium">
          <span className="text-black">
            Information
          </span>

          <span className="text-gray-400">
            Shipping
          </span>

          <span className="text-gray-400">
            Payment
          </span>
        </div>

        <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
          <div className="h-full w-1/3 rounded-full bg-black"></div>
        </div>
      </div>
    </header>
  );
}