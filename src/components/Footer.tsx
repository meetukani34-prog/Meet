"use client";

import { CONTACT } from "@/content";

export function Footer() {
  return (
    <footer className="bg-[#050505] py-4 sm:py-5">
      <div className="mx-auto flex max-w-[1400px] items-center justify-center px-5 sm:px-8 lg:px-10">
        <p className="text-center font-mono text-xs text-[#CFC0A6]">
          {CONTACT.footerLine}
        </p>
      </div>
    </footer>
  );
}
