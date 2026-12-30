"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";
import { SITE_CONFIG } from "@/content";
import { useBuilder } from "./BuilderContext";

interface NavProps {
  onLogoEasterEgg: () => void;
}

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#lab", label: "Lab" },
  { href: "#achievements", label: "Achievements" },
  { href: "#about", label: "About" },
];

export function Nav({ onLogoEasterEgg }: NavProps) {
  const { animationsDisabled, toggleSkipAnimations } = useBuilder();
  const [active, setActive] = useState("#work");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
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
    window.scrollTo({ top: 0, behavior: "smooth" });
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
    <header className="pointer-events-none sticky top-0 z-50 w-full px-3 pt-2.5 sm:px-5 lg:px-8">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 rounded-full border px-5 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "border-[#F5EAD6]/22 bg-[#0b0a08]/72 shadow-[0_12px_36px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(245,234,214,0.16)]"
            : "border-[#F5EAD6]/14 bg-[#0b0a08]/50 shadow-[0_8px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(245,234,214,0.12)]"
        }`}
      >
        {/* Left: small cream text "Meet Ukani" — scrolls back to top */}
        <button
          type="button"
          onClick={handleLogoClick}
          className="cursor-pointer whitespace-nowrap text-sm font-medium tracking-wide text-[#F5EAD6] transition hover:text-[#F97316]"
        >
          {SITE_CONFIG.name}
        </button>

        {/* Center: Work, Lab, Achievements, About in muted cream */}
        <ul className="hidden items-center gap-4 md:flex lg:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-sm transition ${
                    isActive
                      ? "text-[#F5EAD6]"
                      : "text-[#C8B99E] hover:text-[#F5EAD6]"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Open to internships + Read it as a page + orange Contact link */}
        <div className="flex items-center gap-3 lg:gap-5">
          <span className="hidden items-center gap-2 text-xs text-[#C8B99E] lg:inline-flex">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F97316] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F97316]" />
            </span>
            {SITE_CONFIG.statusText}
          </span>

          <button
            type="button"
            onClick={toggleSkipAnimations}
            className="hidden h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#2a251e] bg-[#111111] px-3 font-mono text-[11px] text-[#CFC0A6] transition hover:border-[#F97316] hover:text-[#F5EAD6] md:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
            <span>{animationsDisabled ? "Play animations" : "Skip animations"}</span>
          </button>

          <a
            href="/read"
            className="hidden whitespace-nowrap text-xs font-medium text-[#F5EAD6] underline decoration-[#C8B99E]/70 underline-offset-4 transition hover:text-[#F97316] hover:decoration-[#F97316] lg:inline-flex"
          >
            Read it as a page
          </a>

          <a
            href="#contact"
            className="hidden text-sm font-semibold text-[#F97316] transition hover:text-[#F5EAD6] md:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2a251f] bg-[#111111] text-[#F5EAD6] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile glass menu drawer */}
      {menuOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-[1400px] rounded-2xl border border-[#F5EAD6]/16 bg-[#0b0a08]/88 px-5 py-4 shadow-[0_16px_40px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(245,234,214,0.12)] backdrop-blur-xl backdrop-saturate-150 md:hidden">
          <div className="mb-3 flex items-center gap-2 rounded-full border border-[#2a251f] bg-[#111111] px-3.5 py-2 text-xs text-[#C8B99E]">
            <span className="h-2 w-2 rounded-full bg-[#F97316]" aria-hidden="true" />
            {SITE_CONFIG.statusText}
          </div>
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-2 text-base font-medium text-[#C8B99E] transition hover:bg-[#111111] hover:text-[#F5EAD6]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/read"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-2 text-base font-medium text-[#F5EAD6] underline decoration-[#C8B99E]/70 underline-offset-4 transition hover:bg-[#111111] hover:text-[#F97316]"
              >
                Read it as a page
              </a>
            </li>
            <li className="pt-1">
              <button
                type="button"
                onClick={() => {
                  toggleSkipAnimations();
                  setMenuOpen(false);
                }}
                className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#2a251e] bg-[#111111] px-4 font-mono text-xs text-[#CFC0A6] transition hover:border-[#F97316] hover:text-[#F5EAD6]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                <span>{animationsDisabled ? "Play animations" : "Skip animations"}</span>
              </button>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-2 text-base font-semibold text-[#F97316] transition hover:bg-[#111111]"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
