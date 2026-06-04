"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

const NAV = [
  { label: "Trang Chủ", href: "#" },
  { label: "Về Chúng Tôi", href: "#why" },
  { label: "Dịch Vụ", href: "#services", caret: true },
  { label: "Khách Hàng", href: "#testimonials", caret: true },
  { label: "Liên Hệ", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-soft" : "bg-white/95"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-4">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="flex items-center gap-1 text-[15px] font-medium text-ink transition-colors hover:text-brand"
            >
              {n.label}
              {n.caret && (
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                  <path d="M3 4.5 6 7.5 9 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </a>
          ))}
        </nav>

        {/* Contact pill + CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M6.5 3h3l1.5 4-2 1.2a12 12 0 0 0 5.3 5.3l1.2-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.2 2 2 0 0 1 6.5 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="leading-tight">
              <div className="text-xs text-muted">Hotline tư vấn</div>
              <div className="text-sm font-semibold text-ink">0901 234 567</div>
            </div>
          </div>
          <a href="#contact" className="btn-primary">
            Tư Vấn Ngay
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-lg text-ink lg:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d={open ? "M6 6l12 12M6 18 18 6" : "M4 7h16M4 12h16M4 17h16"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-surface-line bg-white lg:hidden">
          <nav className="container-x flex flex-col py-3">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[15px] font-medium text-ink hover:text-brand"
              >
                {n.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-2 w-fit">
              Tư Vấn Ngay
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
