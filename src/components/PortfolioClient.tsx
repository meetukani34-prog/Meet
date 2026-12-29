"use client";

import { useState } from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { ScrollEpochBar } from "./ScrollEpochBar";
import { BuilderProvider } from "./BuilderContext";
import { Nav } from "./Nav";
import { HeroBuildSection } from "./HeroBuildSection";
import { ProjectGrid } from "./ProjectGrid";
import { NexusSpotlight } from "./NexusSpotlight";
import { Playground } from "./Playground";
import { Leadership } from "./Leadership";
import { Achievements } from "./Achievements";
import { Certifications } from "./Certifications";
import { Toolbox } from "./Toolbox";
import { About } from "./About";
import { Education } from "./Education";
import { Contact } from "./Contact";
import { EpochStatusBar } from "./EpochStatusBar";
import { Footer } from "./Footer";

export function PortfolioClient() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [toast, setToast] = useState<{ title: string; message: string } | null>(null);

  const handleEasterEgg = () => {
    setToast({
      title: "Achievement Unlocked",
      message: "You found the secret run.",
    });
    window.setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  return (
    <MotionConfig reducedMotion="user">
      <BuilderProvider>
        <ScrollEpochBar />

        <div className="relative flex min-h-screen flex-col bg-[#050505] pb-16 md:pb-12">
          <Nav onLogoEasterEgg={handleEasterEgg} />

          <main id="main-content" className="flex-1">
            <HeroBuildSection />
            <ProjectGrid
              selectedSkill={selectedSkill}
              onClearSkill={() => setSelectedSkill(null)}
            />
            <NexusSpotlight />
            <Playground />
            <Leadership />
            <Achievements />
            <Certifications />
            <Toolbox
              selectedSkill={selectedSkill}
              onSelectSkill={(name) =>
                setSelectedSkill((prev) => (prev === name ? null : name))
              }
            />
            <About />
            <Education />
            <Contact />
          </main>

          <Footer />
          <EpochStatusBar />
        </div>

        {/* Achievement toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-20 right-4 left-4 z-[70] mx-auto flex max-w-sm items-start gap-3 rounded-2xl border border-[#F97316]/55 bg-[#111111] p-4 shadow-2xl sm:left-auto sm:bottom-14 sm:right-6"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/45 bg-[#F97316]/15 text-[#F97316]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs font-bold text-[#F97316]">
                  {toast.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#F5EAD6]">
                  {toast.message}
                </p>
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setToast(null)}
                className="rounded-lg p-1 text-[#C8B99E] hover:bg-[#1a1814] hover:text-[#F5EAD6]"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </BuilderProvider>
    </MotionConfig>
  );
}
