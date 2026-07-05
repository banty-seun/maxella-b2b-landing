"use client";

import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[78px] backdrop-blur-[14px] bg-white/60 border-b border-white/10 shadow-nav">
      <div className="mx-auto h-full max-w-[1216px] px-6 lg:px-0 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 shrink-0" aria-label="Maxella">
          <span className="font-[var(--font-poppins)] font-bold text-[20px] tracking-[-0.4px] text-[#0d1b2a]">
            Maxella
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-4 font-[var(--font-dm-sans)] font-medium text-[14px] text-[#181c1e]">
          <li>
            <a className="px-3 py-2 hover:text-[#6b21d4] transition" href="#products">
              Products
            </a>
          </li>
          <li>
            <a className="px-3 py-2 hover:text-[#6b21d4] transition" href="#who">
              Who Maxella Is For
            </a>
          </li>
          <li>
            <a className="px-3 py-2 hover:text-[#6b21d4] transition" href="#why">
              Why Maxella
            </a>
          </li>
        </ul>

        <div className="hidden lg:flex items-center">
          <a
            href="/contact-sales"
            className="inline-flex items-center justify-center h-[48px] px-[40px] rounded-[6px] bg-[#6d28d9] hover:bg-[#5b21b6] transition text-white font-[var(--font-poppins)] font-semibold text-[16px] leading-none"
          >
            Contact Sales
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md text-[#0d1b2a]"
        >
          <span className="sr-only">Menu</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path
                d="M6 6l12 12M6 18L18 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="lg:hidden absolute top-[78px] left-0 right-0 bg-white border-b border-black/5 shadow-nav">
          <ul className="px-6 py-4 space-y-1 font-[var(--font-dm-sans)] font-medium text-[15px] text-[#181c1e]">
            <li>
              <a onClick={() => setOpen(false)} className="block py-3" href="#products">
                Products
              </a>
            </li>
            <li>
              <a onClick={() => setOpen(false)} className="block py-3" href="#who">
                Who Maxella Is For
              </a>
            </li>
            <li>
              <a onClick={() => setOpen(false)} className="block py-3" href="#why">
                Why Maxella
              </a>
            </li>
            <li>
              <a
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center w-full h-[48px] px-[40px] rounded-[6px] bg-[#6d28d9] text-white font-[var(--font-poppins)] font-semibold text-[16px]"
                href="/contact-sales"
              >
                Contact Sales
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
