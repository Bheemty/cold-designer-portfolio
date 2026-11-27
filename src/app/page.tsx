import dynamic from "next/dynamic";
import CursorGrid from "@/components/kokil/CursorGrid";
import HeroKokil from "@/components/kokil/HeroKokil";
import AboutKokil from "@/components/kokil/AboutKokil";
import WorkAccordion from "@/components/kokil/WorkAccordion";
import EndorsementsKokil from "@/components/kokil/EndorsementsKokil";

// Lazy-load heavy below-the-fold 3D physical notebook and idle preloader to keep initial hydration ultralight
const NotebookKokil = dynamic(() => import("@/components/kokil/NotebookKokil"));
const AssetPreloader = dynamic(() => import("@/components/kokil/AssetPreloader"));

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] overflow-x-clip">
      {/* Background Interactive Cursor Grid */}
      <CursorGrid
        cellSize={64}
        color="#a9ddf0"
        radius={180}
        falloff="smooth"
        holdTime={320}
        fadeDuration={750}
        lineWidth={1.2}
        maxOpacity={0.45}
        fillOpacity={0.04}
      />

      {/* Signature Rub-to-Reveal Hero with Interactive Googly Eyes */}
      <HeroKokil />

      {/* Scroll-Reveal About Section with Word Unblur Token Engine */}
      <AboutKokil />

      {/* Signature 5-Panel Horizontal Accordion Gallery */}
      <WorkAccordion />

      {/* Physical 3D Spiral Flippable Notebook */}
      <NotebookKokil />

      {/* (03) Endorsements Pull-Quote Section */}
      <EndorsementsKokil />

      {/* Background idle image pre-decoder for smooth scroll transitions */}
      <AssetPreloader />
    </main>
  );
}
