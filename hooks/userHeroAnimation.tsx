"use client";

import { useEffect } from "react";
import gsap from "gsap";

interface UseHeroAnimationProps {
  active: number;
  openIndex: number;
  isMobile: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
  buttonsRef: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  backgroundColor: string;
}

export default function useHeroAnimation({
  active,
  openIndex,
  isMobile,
  containerRef,
  buttonsRef,
  backgroundColor,
}: UseHeroAnimationProps) {
  // Background Animation
  useEffect(() => {
    if (!containerRef.current) return;

    gsap.to(containerRef.current, {
      backgroundColor,
      duration: 1,
      ease: "power2.inOut",
    });
  }, [active, backgroundColor]);

  // Feature Buttons Animation
  useEffect(() => {
    buttonsRef.current.forEach((button, index) => {
      if (!button) return;

      // Stop previous animations
      gsap.killTweensOf(button);

      const content = button.querySelector(
        ".expand-content"
      ) as HTMLDivElement | null;

      if (content) {
        gsap.killTweensOf(content);
      }

      if (openIndex === index) {
        gsap.to(button, {
          width: isMobile ? 280 : 350,
          paddingTop: 24,
          paddingBottom: 10,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
        });

        if (content) {
          gsap.to(content, {
            height: content.scrollHeight,
            opacity: 1,
            marginTop: 12,
            duration: 0.4,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      } else {
        gsap.to(button, {
          width: isMobile ? 120 : 170,
          paddingTop: 16,
          paddingBottom: 16,
          duration: 0.5,
          ease: "power2.out",
          overwrite: "auto",
        });

        if (content) {
          gsap.to(content, {
            height: 0,
            opacity: 0,
            marginTop: 0,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      }
    });

    return () => {
      buttonsRef.current.forEach((button) => {
        if (!button) return;

        gsap.killTweensOf(button);

        const content = button.querySelector(
          ".expand-content"
        ) as HTMLDivElement | null;

        if (content) {
          gsap.killTweensOf(content);
        }
      });
    };
  }, [openIndex, isMobile]);
}