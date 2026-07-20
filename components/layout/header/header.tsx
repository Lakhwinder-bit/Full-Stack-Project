"use client";

import { useEffect, useState } from "react";

import Logo from "./logo";
import Navigation from "./navigation";
import HeaderAction from "./HeaderActions";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    if (openMenu) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [openMenu]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-[#fef2e4]">
        <div className="mx-auto flex h-16 items-center justify-between px-5 md:px-8">
          <Logo />

          <Navigation />

          <HeaderAction />
        </div>
      </header>

      <MobileMenu
        openMenu={openMenu}
        setOpenMenu={setOpenMenu}
      />
    </>
  );
}