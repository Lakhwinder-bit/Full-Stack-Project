"use client";

import { MoveLeft, MoveRight } from "lucide-react";
import type { HeroArrowsProps } from "./type";

export default function HeroArrows({
  swiperRef,
}: HeroArrowsProps) {
  return (
    <div className="absolute left-1/2 bottom-5 z-40 flex w-full -translate-x-1/2 justify-between px-5 md:hidden">
      <button
        onClick={() => swiperRef.current?.slidePrev()}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-black/20 backdrop-blur"
      >
        <MoveLeft className="text-black" size={20} />
      </button>

      <button
        onClick={() => swiperRef.current?.slideNext()}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-black/20 backdrop-blur"
      >
        <MoveRight className="text-black" size={20} />
      </button>
    </div>
  );
}