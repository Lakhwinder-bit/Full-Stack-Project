"use client";

import Image from "next/image";
import { MoveRight } from "lucide-react";
import CategoryCard from "./categoryCard";

export default function Categories() {
  return (
    <section className="mt-12 py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Heading */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              Shop by Category
            </h2>

            <p className="mt-2 text-gray-500">
              Discover our premium collections.
            </p>
          </div>

          <button className="hidden items-center gap-2 rounded-full border px-5 py-2 transition hover:bg-black hover:text-white md:flex">
            View All
            <MoveRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          <CategoryCard
            image="/images/hero.webp"
            categoryName="Men"
            count={120}
          />

          <CategoryCard
            image="/images/hero.webp"
            categoryName="Women"
            count={95}
          />

          <CategoryCard
            image="/images/hero.webp"
            categoryName="Shoes"
            count={80}
          />

          <CategoryCard
            image="/images/hero.webp"
            categoryName="Accessories"
            count={60}
          />
        </div>
      </div>
    </section>
  );
}