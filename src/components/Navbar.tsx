"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { portfolio } from "@/data/portfolio";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#090b10]/80 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="#home"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 font-semibold tracking-tight text-white"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-violet-500/15 text-sm font-bold text-violet-300 ring-1 ring-violet-400/20">
            KS
          </span>
          <span>{portfolio.name}</span>
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <Link
              key={href}
              className="text-sm text-slate-400 transition hover:text-white"
              href={href}
            >
              {label}
            </Link>
          ))}
        </div>
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="grid size-10 place-items-center rounded-lg border border-white/10 text-slate-200 md:hidden"
          onClick={() => setOpen(!open)}
          type="button"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-white/[0.07] bg-[#090b10]/95 px-5 py-3 md:hidden"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              className="block rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
              href={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
