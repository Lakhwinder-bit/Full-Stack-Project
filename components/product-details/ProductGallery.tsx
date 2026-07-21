"use client";

import Image from "next/image";
import { useState } from "react";

interface Variant {
  color: string;
  image: string[];
}

interface Product {
  variants: Variant[];
}

interface ProductGalleryProps {
  product: Product;
}

export default function ProductGallery({
  product,
}: ProductGalleryProps) {
  const { variants } = product;

  const [selectedVariant, setSelectedVariant] = useState(variants[0]);
  const [selectedImage, setSelectedImage] = useState(
    variants[0]?.image[0]
  );
  const [isFading, setIsFading] = useState(false);

  const handleImageChange = (img: string) => {
    if (img === selectedImage) return;

    setIsFading(true);

    setTimeout(() => {
      setSelectedImage(img);
      setIsFading(false);
    }, 150);
  };

  const handleColorChange = (variant: Variant) => {
    setSelectedVariant(variant);
    setSelectedImage(variant.image[0]);
  };

  return (
    <div>
      {/* Main Image */}

      <div className="mb-4 overflow-hidden rounded-2xl bg-white">
        <div className="relative h-[480px] w-full">
          <Image
            src={selectedImage}
            alt="Product"
            fill
            className={`object-contain transition-all duration-500 ${
              isFading
                ? "scale-[0.98] opacity-0"
                : "scale-100 opacity-100"
            }`}
          />
        </div>
      </div>

      {/* Thumbnails */}

      <div className="mb-6 flex gap-3">
        {selectedVariant.image.map((img, index) => (
          <button
            key={index}
            onClick={() => handleImageChange(img)}
            className={`relative h-20 w-20 overflow-hidden rounded-xl border ${
              selectedImage === img
                ? "border-black"
                : "border-gray-200"
            }`}
          >
            <Image
              src={img}
              alt="Thumbnail"
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Color Selection */}

      <div>
        <p className="mb-3 text-sm font-medium">
          Color
        </p>

        <div className="flex gap-3">
          {variants.map((variant) => (
            <button
              key={variant.color}
              onClick={() => handleColorChange(variant)}
              className={`h-8 w-8 rounded-full border-2 transition ${
                selectedVariant.color === variant.color
                  ? "border-black"
                  : "border-gray-300"
              }`}
              style={{
                backgroundColor: variant.color,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}