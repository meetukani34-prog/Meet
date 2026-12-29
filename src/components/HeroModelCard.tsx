"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE_CONFIG } from "@/content";

interface HeroModelCardProps {
  onResumeClick: () => void;
}

export function HeroModelCard({ onResumeClick }: HeroModelCardProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  // Subtle desktop-only parallax on the portrait
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#050505]"
    >
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] flex-col justify-between px-5 pt-4 pb-20 sm:px-8 md:pt-6 md:pb-0 lg:min-h-[min(calc(100svh-6.75rem),630px)] lg:flex-row lg:items-end lg:px-12">
        {/* LEFT: Editorial condensed typography & CTAs */}
        <div className="relative z-20 flex flex-col justify-end lg:w-[54%] lg:pb-10 lg:pt-6">
          <h1
            aria-label="Meet Ukani"
            className="font-condensed uppercase text-[#F5EAD6] select-none"
            style={{
              fontSize: "clamp(4.4rem, min(19vw, 20vh), 12.2rem)",
              lineHeight: 0.87,
              letterSpacing: "-0.02em",
            }}
          >
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.72,
                  delay: 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                Meet
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.76,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                Ukani
              </motion.span>
            </span>
          </h1>

          {/* Mobile portrait placed cleanly below the name so text never covers the face */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto -mt-12 w-full max-w-[270px] lg:hidden"
          >
            {imgFailed ? (
              <div
                role="img"
                aria-label="Meet Ukani"
                className="flex aspect-square w-full items-center justify-center rounded-2xl bg-[#111111] font-condensed text-7xl text-[#F5EAD6]"
              >
                MU
              </div>
            ) : (
              <div className="relative aspect-[1/0.88] w-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/meet-cutout.webp"
                  alt="Meet Ukani"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-contain object-bottom"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
                />
              </div>
            )}
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-xl text-lg font-medium leading-snug text-[#F5EAD6] sm:text-xl lg:mt-8 lg:text-2xl"
          >
            I build AI products that actually ship.
          </motion.p>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 font-mono text-xs tracking-wide text-[#B8A98F] sm:text-sm"
          >
            Data Science • AI Builder, Bengaluru, India
          </motion.p>

          {/* Two pill buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-3 lg:mt-9"
          >
            <a
              href="#work"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#F97316] px-8 py-3 text-sm font-bold text-[#050505] transition hover:bg-[#fb923c] sm:w-auto"
            >
              View work
            </a>

            {SITE_CONFIG.resumePath ? (
              <a
                href={SITE_CONFIG.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#F5EAD6]/70 bg-transparent px-8 py-3 text-sm font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316] sm:w-auto"
              >
                Resume
              </a>
            ) : (
              <button
                type="button"
                onClick={onResumeClick}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#F5EAD6]/70 bg-transparent px-8 py-3 text-sm font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316] sm:w-auto"
              >
                Resume
              </button>
            )}
          </motion.div>
        </div>

        {/* RIGHT: Desktop cutout portrait with soft fades & subtle parallax */}
        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.965 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none relative z-10 hidden lg:flex lg:w-[56%] lg:-ml-[10%] lg:items-end lg:justify-end"
        >
          {imgFailed ? (
            <div
              role="img"
              aria-label="Meet Ukani"
              className="flex h-[560px] w-full max-w-[560px] items-center justify-center rounded-2xl bg-[#111111] font-condensed text-9xl text-[#F5EAD6]"
            >
              MU
            </div>
          ) : (
            <div className="relative h-[min(580px,74svh)] w-full max-w-[650px] xl:h-[min(620px,76svh)] xl:max-w-[700px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/meet-cutout.webp"
                alt="Meet Ukani"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-contain object-bottom"
              />
              {/* Soft seamless dissolve into pure #050505 at bottom and edges */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050505] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#050505] to-transparent"
              />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
