import { Swiper as SwiperType } from "swiper/types";

export interface Slide {
  id: number;
  label: string;
  image: string;
  bg: string;
}

export interface Feature {
  title: string;
  slide: number;
  subHeading: string;
}

export interface HeroSliderProps {
  active: number;
  setActive: React.Dispatch<React.SetStateAction<number>>;
  setOpenIndex: React.Dispatch<React.SetStateAction<number>>;
  swiperRef: React.MutableRefObject<SwiperType | null>;
}

export interface HeroFeaturesProps {
  openIndex: number;
  setOpenIndex: React.Dispatch<React.SetStateAction<number>>;
  setActive: React.Dispatch<React.SetStateAction<number>>;
  swiperRef: React.MutableRefObject<SwiperType | null>;
  buttonsRef: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  isMobile: boolean;
}

export interface HeroArrowsProps {
  swiperRef: React.MutableRefObject<SwiperType | null>;
}