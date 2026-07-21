"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FilterBar() {
  const [openFilter, setOpenFilter] = useState<string | null>(null);

  const toggleFilter = (filter: string) => {
    setOpenFilter((prev) => (prev === filter ? null : filter));
  };

  return (
    <div className="flex items-center justify-between mb-8">
      {/* LEFT FILTERS */}
      <div className="flex gap-5">
        {/* PRICE FILTER */}
        <div className="relative">
          <button
            onClick={() => toggleFilter("price")}
            className="px-2 flex items-center gap-2 cursor-pointer"
          >
            Price
            <ChevronDown
              className={`w-5 h-5 transition-transform duration-300 ${
                openFilter === "price"
                  ? "rotate-180 stroke-black"
                  : "stroke-gray-500"
              }`}
            />
          </button>

          <div
            className={`absolute top-8 left-0 w-80 bg-white border rounded-2xl shadow-lg overflow-hidden transition-all duration-300 z-30 ${
              openFilter === "price"
                ? "max-h-80 opacity-100 p-5"
                : "max-h-0 opacity-0 p-0"
            }`}
          >
            <div className="flex flex-col">
              <label className="text-xs pb-2">Under The Price</label>

              <div className="flex items-center border rounded-lg px-3 py-2">
                <span className="mr-2 text-gray-500">₹</span>

                <input
                  type="number"
                  placeholder="0"
                  className="w-full outline-none text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SIZE FILTER */}
        <div className="relative">
          <button
            onClick={() => toggleFilter("size")}
            className="px-2 flex items-center gap-2 cursor-pointer"
          >
            Size
            <ChevronDown
              className={`w-5 h-5 transition-transform duration-300 ${
                openFilter === "size"
                  ? "rotate-180 stroke-black"
                  : "stroke-gray-500"
              }`}
            />
          </button>

          <div
            className={`absolute top-10 left-0 w-[220px] md:w-[340px] bg-white border rounded-2xl shadow-lg overflow-hidden transition-all duration-300 z-30 ${
              openFilter === "size"
                ? "max-h-80 opacity-100 p-5"
                : "max-h-0 opacity-0 p-0"
            }`}
          >
            <div className="flex flex-wrap gap-3">
              {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
                <button
                  key={size}
                  className="h-8 w-8 md:h-12 md:w-12 rounded-full border text-sm hover:bg-gray-100 transition"
                >
                  {size}
                </button>
              ))}
            </div>

            <div className="flex justify-end mt-5">
              <button className="bg-black text-white px-4 py-2 rounded-lg text-sm">
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div>
        <p className="text-sm md:text-base font-semibold">
          24 <span className="text-gray-500">Products</span>
        </p>
      </div>
    </div>
  );
}