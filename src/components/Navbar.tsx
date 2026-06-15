"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0">
      {/* Three-circle mark */}
      <div className="relative w-[52px] h-[52px]">
        {/* top-left purple */}
        <span className="absolute top-0 left-0 w-[26px] h-[26px] rounded-full bg-[#9967CC]" />
        {/* top-right teal */}
        <span className="absolute top-0 right-0 w-[22px] h-[22px] rounded-full bg-[#006D5B]" />
        {/* bottom-left purple */}
        <span className="absolute bottom-0 left-0 w-[22px] h-[22px] rounded-full bg-[#9967CC]" />
      </div>
      {/* Wordmark */}
      <span className="text-xl font-extrabold leading-tight tracking-tight text-gray-900">
        Solu<br />Tech
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-[#F5F4F0] border-b border-gray-200">
      <nav className="max-w-6xl mx-auto px-6 h-[72px] flex items-center justify-between">
        <Logo />

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-base font-medium transition-colors ${
                    active
                      ? "text-[#9967CC]"
                      : "text-gray-800 hover:text-[#9967CC]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-200 ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-gray-800 transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-gray-800 transition-transform duration-200 ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#F5F4F0] border-t border-gray-200 px-6 pb-4">
          <ul className="flex flex-col gap-4 pt-4">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block text-base font-medium transition-colors ${
                      active
                        ? "text-[#9967CC]"
                        : "text-gray-800 hover:text-[#9967CC]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
