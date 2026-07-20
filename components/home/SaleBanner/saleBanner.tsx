"use client";

import Image from "next/image";
import { MoveRight } from "lucide-react";

export default function SaleBanner() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl">
          {/* Background Image */}
          <Image
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop&q=80"
            alt="Sale Banner"
            width={1400}
            height={700}
            className="h-[500px] w-full object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/45" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-xl px-8 md:px-16 text-white">
              <span className="rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs uppercase tracking-[3px] backdrop-blur">
                Limited Time Offer
              </span>

              <h2 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
                Summer Sale
              </h2>

              <h3 className="mt-2 text-3xl font-semibold text-orange-400 md:text-5xl">
                Up To 50% OFF
              </h3>

              <p className="mt-5 text-base text-gray-200 md:text-lg">
                Refresh your wardrobe with premium fashion. Grab your favorite
                styles before the offer ends.
              </p>

              <button className="mt-8 flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:bg-orange-500 hover:text-white">
                Shop Now
                <MoveRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}