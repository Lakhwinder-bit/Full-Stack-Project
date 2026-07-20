"use client";

import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-bold">
              Featured Products
            </h2>

            <p className="mt-2 text-gray-500">
              Discover our best selling products.
            </p>
          </div>

          <button className="rounded-full border px-5 py-2 transition hover:bg-black hover:text-white">
            View All
          </button>
        </div>

        {/* Products */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </div>
    </section>
  );
}