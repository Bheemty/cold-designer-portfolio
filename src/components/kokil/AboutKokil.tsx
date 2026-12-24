"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const ABOUT_TEXT =
  "Product Designer specializing in intuitive web and mobile products across healthcare, fintech, SaaS, social networking, and marketplace industries. Leads end-to-end product design from discovery and user research through high-fidelity interfaces, scalable design systems, and developer handoff.";

const SKILLS = [
  "Product Design",
  "UX Research",
  "Interaction Design",
  "Information Architecture",
  "User Journey Mapping",
  "Design Systems",
  "Accessibility (WCAG)",
  "Responsive Design",
  "Wireframing & Prototyping",
  "Usability Testing",
  "Product Strategy",
  "Cross-functional Collaboration",
];

export default function AboutKokil() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const textEl = textRef.current;
    if (!textEl) return;

    const words = Array.from(textEl.querySelectorAll<HTMLSpanElement>(".word"));
    if (words.length === 0) return;

    // Accessibility check: instantly reveal all words if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      words.forEach((w) => w.classList.add("revealed"));
      return;
    }

    let lastRevealCount = -1;
    let ticking = false;

    // Kokil Tamta exact scroll reveal formula:
    // When the top of the text enters from the bottom of viewport (start = vh * 0.9),
    // words progressively unblur and illuminate as scroll continues towards upper-center (end = vh * 0.35).
    // Scrolling upwards naturally reverses the unblur wave back into blurred state.
    const update = () => {
      ticking = false;
      if (!textEl) return;

      // Clean 0-reset guarantee whenever at the top of Hero
      if (window.scrollY < 30) {
        if (lastRevealCount !== 0) {
          lastRevealCount = 0;
          words.forEach((w) => w.classList.remove("revealed"));
        }
        return;
      }

      const rect = textEl.getBoundingClientRect();
      // Fast path: if element is scrolled completely above viewport and fully revealed, skip computation
      if (lastRevealCount === words.length && rect.bottom < 0) {
        return;
      }
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = vh * 0.35;
      let progress = (start - rect.top) / (start - end);
      progress = Math.min(1, Math.max(0, progress));
      const revealCount = Math.round(progress * words.length);

      if (revealCount !== lastRevealCount) {
        lastRevealCount = revealCount;
        for (let i = 0; i < words.length; i++) {
          if (i < revealCount) {
            words[i].classList.add("revealed");
          } else {
            words[i].classList.remove("revealed");
          }
        }
      }
    };

    let isNearViewport = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isNearViewport = entries[0]?.isIntersecting ?? false;
        if (isNearViewport) {
          update();
        }
      },
      { rootMargin: "300px 0px 300px 0px" }
    );
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    const onScroll = () => {
      if (!isNearViewport) return;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    // Run initial update on mount (handles page refresh when already scrolled down)
    update();

    window.addEventListener("resize", update, { passive: true });

    // Synchronize with Lenis smooth scrolling or native window scroll
    // Eliminates duplicate dual-scroll callbacks that caused double layout reflows per frame
    const lenis = (window as unknown as {
      __lenis?: {
        on: (event: string, cb: () => void) => void;
        off: (event: string, cb: () => void) => void;
      };
    }).__lenis;

    if (lenis?.on) {
      lenis.on("scroll", onScroll);
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      if (lenis?.off) {
        lenis.off("scroll", onScroll);
      }
    };
  }, []);

  const tokens = ABOUT_TEXT.split(/(\s+)/);

  return (
    <section ref={containerRef} id="intro">
      <p className="intro-label">(01) &mdash; About</p>
      <p ref={textRef} className="intro-text">
        {tokens.map((token, idx) => {
          if (/^\s+$/.test(token)) {
            return token;
          }
          const isEmphasis =
            token.toLowerCase().includes("clarity") ||
            token.toLowerCase().includes("understand");
          return (
            <span
              key={idx}
              className={`word ${isEmphasis ? "emphasis" : ""}`}
            >
              {token}
            </span>
          );
        })}
      </p>

      <div className="intro-footer">
        <ul className="intro-skills">
          {SKILLS.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <Link href="/about" className="intro-more">
          <span>Read Design Monograph</span>
          <svg
            viewBox="0 0 24 24"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
