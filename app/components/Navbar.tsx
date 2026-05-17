"use client";

import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

const SPRING = { type: "spring", stiffness: 300, damping: 20 } as const;

const NAV_LINKS = ["Collection", "Philosophy", "Process", "Journal"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      animate={{
        backgroundColor: scrolled ? "rgba(250,249,247,0.88)" : "rgba(250,249,247,0)",
        backdropFilter: scrolled ? "blur(18px)" : "blur(0px)",
        borderBottomColor: scrolled ? "rgba(200,192,180,0.25)" : "rgba(200,192,180,0)",
        borderBottomWidth: "1px",
        borderBottomStyle: "solid",
      }}
      transition={SPRING}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-2xl font-light tracking-[0.25em] text-verdant-charcoal uppercase select-none"
        >
          Verdant
        </Link>

        <nav className="hidden md:flex items-center gap-10" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-sans text-sm font-light tracking-wider text-verdant-charcoal/60 hover:text-verdant-charcoal transition-colors duration-200"
            >
              {item}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Link
            href="#collection"
            className="font-sans text-sm font-light tracking-wider border border-verdant-charcoal/30 text-verdant-charcoal px-6 py-2.5 min-h-[44px] flex items-center hover:bg-verdant-charcoal hover:text-verdant-bg transition-colors duration-300"
          >
            Shop Now
          </Link>
        </div>

        <button
          className="md:hidden p-3 -mr-3 min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-1.5"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          <motion.span
            className="block w-6 h-px bg-verdant-charcoal origin-center"
            animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 4 : 0 }}
            transition={SPRING}
          />
          <motion.span
            className="block w-4 h-px bg-verdant-charcoal self-end"
            animate={{ opacity: mobileOpen ? 0 : 1, x: mobileOpen ? 8 : 0 }}
            transition={SPRING}
          />
          <motion.span
            className="block w-6 h-px bg-verdant-charcoal origin-center"
            animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -4 : 0 }}
            transition={SPRING}
          />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={SPRING}
            className="md:hidden overflow-hidden border-t border-verdant-mist/30 bg-verdant-bg/95 backdrop-blur-lg"
          >
            <nav className="px-6 py-8 flex flex-col gap-6">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  className="font-sans text-base font-light tracking-wider text-verdant-charcoal/70 hover:text-verdant-charcoal transition-colors min-h-[44px] flex items-center"
                >
                  {item}
                </Link>
              ))}
              <Link
                href="#collection"
                onClick={() => setMobileOpen(false)}
                className="font-sans text-sm tracking-wider border border-verdant-charcoal/30 text-verdant-charcoal px-6 py-3 text-center hover:bg-verdant-charcoal hover:text-verdant-bg transition-colors min-h-[44px] flex items-center justify-center"
              >
                Shop Now
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
