"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Lock scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  return (
    <header className="relative z-50 w-full">
      
      {/* TOP BAR */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 py-6 flex items-center justify-between">
        
        {/* HAMBURGER (mobile + tablet) */}
        <button
          onClick={() => setOpen(true)}
          className="lg:hidden flex flex-col gap-2"
          aria-label="Open menu"
        >
          <span className="w-8 h-[1.5px] bg-[var(--color-primary)]"></span>
          <span className="w-8 h-[1.5px] bg-[var(--color-primary)]"></span>
        </button>

        {/* LOGO - Personalized for Dr. Reynolds */}
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--color-primary)] leading-none">
            DR. MAYA REYNOLDS
          </h1>
          <span className="text-[10px] tracking-[0.2em] uppercase opacity-70 mt-1">
            Clinical Psychologist
          </span>
        </div>

        {/* DESKTOP NAV - Strategic menu items */}
        <nav className="hidden lg:flex gap-10 text-xs uppercase tracking-[0.2em] font-medium">
          <a href="#about" className="hover:opacity-60 transition-opacity">
            About
          </a>
          <a href="#services" className="hover:opacity-60 transition-opacity">
            Services
          </a>
          <a href="#contact" className="hover:opacity-60 transition-opacity">
            Contact
          </a>
        </nav>
      </div>

      {/* MOBILE / TABLET OVERLAY */}
      <div
        className={`
          fixed inset-0 bg-[var(--color-secondary)]
          flex flex-col items-center justify-center
          transition-all duration-[700ms]
          ease-[cubic-bezier(0.85,0,0.15,1)]
          ${
            open
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-full pointer-events-none"
          }
        `}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-8 right-8 w-10 h-10"
          aria-label="Close menu"
        >
          <span className="absolute w-10 h-[1.5px] bg-[var(--color-primary)] rotate-45"></span>
          <span className="absolute w-10 h-[1.5px] bg-[var(--color-primary)] -rotate-45"></span>
        </button>

        {/* MENU LINKS - Updated for high-end conversion */}
        <nav className="flex flex-col items-center gap-10">
          {[
            { name: "Home", link: "#" },
            { name: "About", link: "#about" },
            { name: "Services", link: "#services" },
            { name: "Contact", link: "#contact" }
          ].map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => setOpen(false)}
              className="
                text-[36px]
                sm:text-[48px]
                font-light
                tracking-tight
                text-[var(--color-primary)]
                transition-opacity
                hover:opacity-60
              "
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* FOOTER TEXT - Localized to Santa Monica */}
        <div className="absolute bottom-10 text-center">
          <p className="text-[10px] tracking-[0.3em] uppercase opacity-40">
            Santa Monica, CA • Licensed Clinical Psychologist
          </p>
          <p className="text-[9px] tracking-[0.2em] uppercase opacity-30 mt-2">
            © 2026 Maya Reynolds PsyD
          </p>
        </div>
      </div>
    </header>
  );
}