"use client";

import { Plus } from "lucide-react";
import { features } from "./heroData";
import type { HeroFeaturesProps } from "./type";

export default function HeroFeatures({
  openIndex,
  setOpenIndex,
  setActive,
  swiperRef,
  buttonsRef,
  isMobile,
}: HeroFeaturesProps) {
  return (
    <div className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 md:left-8 md:top-1/2 md:-translate-x-0 md:-translate-y-1/2 space-y-3">
      {features.map((item, index) => {
        const isOpen = openIndex === index;

        // Mobile → Only active button
        if (isMobile && !isOpen) return null;

        return (
          <button
            key={item.slide}
            ref={(el) => {
              buttonsRef.current[index] = el;
            }}
            onClick={() => {
              setOpenIndex(index);
              setActive(index);
              swiperRef.current?.slideToLoop(index);
            }}
            className="flex flex-col items-start justify-center
              bg-black/20 backdrop-blur-xl hover:bg-black/30
              text-black rounded-3xl overflow-hidden
              w-[170px] md:w-[170px] px-6 py-4 transition-colors"
          >
            <div className="flex w-full items-center justify-between">
              <span className="font-bold text-lg">
                {item.title}
              </span>

              <Plus
                size={18}
                className={`transition-transform duration-300 ${
                  isOpen ? "rotate-45 opacity-0" : ""
                }`}
              />
            </div>

            {/* GSAP Animate karega */}
            <div className="expand-content h-0 overflow-hidden opacity-0">
              <p className="mt-3 text-sm">
                {item.subHeading}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}