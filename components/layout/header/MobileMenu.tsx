"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { navLinks } from "../header/navLink";
import { MobileMenuProps } from "../header/type";

export default function MobileMenu({
  openMenu,
  setOpenMenu,
}: MobileMenuProps) {
  return (
    <div
      className={`fixed inset-0 z-50 transition ${
        openMenu ? "visible" : "invisible"
      }`}
    >
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/40 transition-opacity ${
          openMenu ? "opacity-100" : "opacity-0"
        }`}
        onClick={() => setOpenMenu(false)}
      />

      {/* Sidebar */}
      <div
        className={`absolute left-0 top-0 h-full w-[260px] bg-[#f4e5d3] p-6 shadow-lg transform transition-transform duration-300 ${
          openMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-lg font-bold">Menu</h2>

          <button
            type="button"
            onClick={() => setOpenMenu(false)}
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-6 text-md font-medium">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpenMenu(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}