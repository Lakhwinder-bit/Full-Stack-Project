"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper as SwiperType } from "swiper/types";

import HeroSlider from "./heroSlider";
import HeroFeatures from "./heroFeature";
import HeroArrows from "./heroArror";


import { slides } from "./heroData";
import useHeroAnimation from "@/hooks/userHeroAnimation";

export default function Hero() {
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useHeroAnimation({
    active,
    openIndex,
    isMobile,
    containerRef,
    buttonsRef,
    backgroundColor: slides[active].bg,
  });

  return (
    <section className="w-full ">
      <div className="mx-auto px-4 md:px-5 py-10 md:py-5">
        <div
          ref={containerRef}
          className="relative rounded-3xl md:overflow-hidden min-h-[520px] md:min-h-[640px]"
        >
          <HeroSlider
            active={active}
            setActive={setActive}
            setOpenIndex={setOpenIndex}
            swiperRef={swiperRef}
          />

          <HeroFeatures
            openIndex={openIndex}
            setOpenIndex={setOpenIndex}
            setActive={setActive}
            swiperRef={swiperRef}
            buttonsRef={buttonsRef}
            isMobile={isMobile}
          />

          <HeroArrows swiperRef={swiperRef} />
        </div>
      </div>
    </section>
  );
}