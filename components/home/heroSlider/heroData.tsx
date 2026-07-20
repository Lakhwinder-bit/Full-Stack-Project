import type { Slide, Feature } from "./type";

export const slides: Slide[] = [
  {
    id: 0,
    label: "Women",
    image: "/images/girl.webp",
    bg: "#fff7ef",
  },
  {
    id: 1,
    label: "Men",
    image: "/images/hero.webp",
    bg: "#fff7ef",
  },
  {
    id: 2,
    label: "Kids",
    image: "/images/kid-bg.webp",
    bg: "#fff7ef",
  },
  {
    id: 3,
    label: "Gym",
    image: "/images/gym.webp",
    bg: "#fff7ef",
  },
];

export const features: Feature[] = [
  {
    title: "Women",
    slide: 0,
    subHeading:
      "Discover Your Perfect Look Crafted for Comfort and Confidence",
  },
  {
    title: "Men",
    slide: 1,
    subHeading:
      "Modern Fits. Timeless Appeal Upgrade Your Daily Style",
  },
  {
    title: "Kids",
    slide: 2,
    subHeading:
      "Bright Looks for Happy Kids Gentle Fabric, Big Smiles",
  },
  {
    title: "Gym Boys",
    slide: 3,
    subHeading:
      "Built for Sweat and Strength Move Freely, Perform Better",
  },
];