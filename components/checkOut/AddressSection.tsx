"use client";

import { MapPin } from "lucide-react";

export default function AddressSection() {
  return (
    <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100">
          <MapPin size={22} className="text-gray-700" />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            Shipping Address
          </h2>

          <p className="text-sm text-gray-500">
            Where should we deliver your order?
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Street */}
        <div className="relative md:col-span-2">
          <input
            type="text"
            placeholder=" "
            className="peer h-14 w-full rounded-2xl border border-gray-300 px-4 outline-none transition focus:border-black"
          />

          <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-black">
            Street Address
          </label>
        </div>

        {/* Apartment */}
        <div className="relative md:col-span-2">
          <input
            type="text"
            placeholder=" "
            className="peer h-14 w-full rounded-2xl border border-gray-300 px-4 outline-none transition focus:border-black"
          />

          <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-black">
            Apartment, Suite (Optional)
          </label>
        </div>

        {/* City */}
        <div className="relative">
          <input
            type="text"
            placeholder=" "
            className="peer h-14 w-full rounded-2xl border border-gray-300 px-4 outline-none transition focus:border-black"
          />

          <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-black">
            City
          </label>
        </div>

        {/* State */}
        <div className="relative">
          <input
            type="text"
            placeholder=" "
            className="peer h-14 w-full rounded-2xl border border-gray-300 px-4 outline-none transition focus:border-black"
          />

          <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-black">
            State
          </label>
        </div>

        {/* Country */}
        <div>
          <select className="h-14 w-full rounded-2xl border border-gray-300 px-4 outline-none focus:border-black">
            <option>India</option>
            <option>United States</option>
            <option>Canada</option>
            <option>Australia</option>
          </select>
        </div>

        {/* Postal Code */}
        <div className="relative">
          <input
            type="text"
            placeholder=" "
            className="peer h-14 w-full rounded-2xl border border-gray-300 px-4 outline-none transition focus:border-black"
          />

          <label className="absolute left-4 top-4 bg-white px-1 text-gray-500 transition-all
          peer-placeholder-shown:top-4
          peer-placeholder-shown:text-base
          peer-focus:-top-2
          peer-focus:text-xs
          peer-focus:text-black">
            Postal Code
          </label>
        </div>
      </div>

      {/* Save Address */}
      <label className="mt-8 flex items-center gap-3">
        <input
          type="checkbox"
          className="h-5 w-5 rounded accent-black"
        />

        <span className="text-sm text-gray-600">
          Save this address for future purchases.
        </span>
      </label>
    </section>
  );
}