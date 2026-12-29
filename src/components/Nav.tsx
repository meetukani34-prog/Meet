"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/content";

interface NavProps {
  onLogoEasterEgg: () => void;
  onResumeClick: () => void;
}

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#lab", label: "Lab" },
  { href: "#achievements", label: "Achievements" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav({ onLogoEasterEgg, onResumeClick }: NavProps) {
  const [active, setActive] = useState("#work");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const scrollPos = window.scrollY + 140;
      for (const link of [...NAV_LINKS].reverse()) {
        const el = document.querySelector(link.href);
        if (el instanceof HTMLElement && el.offsetTop <= scrollPos) {
          setActive(link.href);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogoClick = () => {
    clickCountRef.current += 1;
    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    if (clickCountRef.current >= 5) {
      clickCountRef.current = 0;
      onLogoEasterEgg();
    } else {
      clickTimerRef.current = setTimeout(() => {
        clickCountRef.current = 0;
      }, 2200);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? "border-slate-800/90 bg-[#080c12]/92 backdrop-blur-xl"
          : "border-slate-800/60 bg-[#080c12]/80 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Bold MODEL LAB mark */}
        <button
          type="button"
          onClick={handleLogoClick}
          title="Meet Ukani — MODEL LAB"
          className="font-display text-sm font-black tracking-[0.06em] text-white transition hover:text-cyan-300 sm:text-[15px]"
        >
          MODEL <span className="text-white">LAB</span>
        </button>

        {/* Center: Clean editorial links */}
        <ul className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-sm font-medium transition ${
                    isActive
                      ? "text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Status dot + escape hatch + sharp white Résumé button */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden items-center gap-2 text-xs font-medium text-slate-200 transition hover:text-white lg:inline-flex"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400" />
            </span>
            {SITE_CONFIG.statusText}
          </a>

          <a
            href="/read"
            className="hidden text-xs font-medium text-slate-200 underline decoration-slate-500 underline-offset-4 transition hover:text-cyan-300 hover:decoration-cyan-400 xl:inline-flex"
          >
            Read it as a page
          </a>

          {SITE_CONFIG.resumePath ? (
            <a
              href={SITE_CONFIG.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center bg-white px-5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Résumé
            </a>
          ) : (
            <button
              type="button"
              onClick={onResumeClick}
              className="inline-flex h-10 items-center justify-center bg-white px-5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Résumé
            </button>
          )}

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-slate-700 bg-slate-900/70 text-slate-100 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="border-t border-slate-800/90 bg-[#080c12]/98 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="mb-3 flex items-center gap-2 border border-lime-400/25 bg-lime-400/10 px-3 py-2 font-mono text-xs text-lime-300">
            <span className="h-2 w-2 rounded-full bg-lime-400" />
            {SITE_CONFIG.statusText}
          </div>
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center px-3 text-sm font-medium text-slate-200 transition hover:bg-slate-900 hover:text-cyan-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
