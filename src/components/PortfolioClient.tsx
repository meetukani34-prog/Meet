"use client";

import { useState } from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { Sparkles, FileText, X } from "lucide-react";
import { ScrollEpochBar } from "./ScrollEpochBar";
import { Nav } from "./Nav";
import { HeroModelCard } from "./HeroModelCard";
import { ProofStrip } from "./ProofStrip";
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
  const [toast, setToast] = useState<{ title: string; message: string; icon: "spark" | "file" } | null>(null);

  const showToast = (title: string, message: string, icon: "spark" | "file") => {
    setToast({ title, message, icon });
    window.setTimeout(() => {
      setToast((prev) => (prev?.title === title ? null : prev));
    }, 4500);
  };

  const handleEasterEgg = () => {
    showToast("Achievement Unlocked", "You found the secret run.", "spark");
  };

  const handleResumePlaceholder = () => {
    showToast(
      "Resume Slot Ready",
      "Drop your PDF into public/resume/ and set resumePath in src/content.ts.",
      "file"
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <ScrollEpochBar />

      <div className="relative flex min-h-screen flex-col bg-[#050505] pb-14 md:pb-11">
        <Nav
          onLogoEasterEgg={handleEasterEgg}
          onResumeClick={handleResumePlaceholder}
        />

        <main id="main-content" className="flex-1">
          <HeroModelCard onResumeClick={handleResumePlaceholder} />
          <ProofStrip />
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
          <Contact onResumeClick={handleResumePlaceholder} />
        </main>

        <Footer />
        <EpochStatusBar onResumeClick={handleResumePlaceholder} />
      </div>

      {/* Achievement / status toast */}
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
              {toast.icon === "spark" ? (
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              ) : (
                <FileText className="h-4 w-4" aria-hidden="true" />
              )}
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
              className="rounded-lg p-1 text-[#B8A98F] hover:bg-[#1a1814] hover:text-[#F5EAD6]"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
