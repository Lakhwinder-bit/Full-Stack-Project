"use client";

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import gsap from "gsap";
import { slides } from "./heroData";
import { HeroSliderProps } from "./type";
import { useRef } from "react";

export default function HeroSlider({
  swiperRef,
  setActive,
  setOpenIndex,
}: HeroSliderProps) {
    const imageRef = useRef<(HTMLDivElement | null)[]>([])
  return (
    <div className="relative z-10">
      <Swiper
        slidesPerView={1}
        loop
        centeredSlides
  watchSlidesProgress
        speed={1200}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActive(swiper.realIndex);
          setOpenIndex(swiper.realIndex);
        }}
      >
        {slides.map((slide ) => (
          <SwiperSlide key={slide.id}>
            <div 
            
            className=" flex justify-center items-center h-[420px] md:h-[650px]">
              <img
                src={slide.image}
                alt={slide.label}
                // priority={slide.id === 0}
                className="slide-image max-h-[450px]   md:max-h-[700px] object-cover" 
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}