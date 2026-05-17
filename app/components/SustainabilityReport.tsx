"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const SPRING = { type: "spring", stiffness: 300, damping: 20 } as const;

export default function SustainabilityReport() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden min-h-[68vh] flex items-center"
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 scale-110"
        style={{ y: bgY }}
        aria-hidden
      >
        <Image
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=1800&q=85"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-verdant-charcoal/68" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 w-full">
        <motion.p
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={SPRING}
          className="font-sans text-xs tracking-[0.35em] uppercase text-verdant-sage mb-8"
        >
          2024 Impact Report
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ ...SPRING, delay: 0.08 }}
          className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-light text-white leading-[1.15] max-w-4xl"
        >
          In 2024 we planted 84,000 trees, used zero synthetic dyes, and paid
          every worker 3x the local living wage.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ ...SPRING, delay: 0.16 }}
          className="mt-14"
        >
          <a
            href="#"
            className="font-sans text-sm tracking-wider text-white border border-white/40 px-8 py-3.5 min-h-[44px] inline-flex items-center hover:bg-white hover:text-verdant-charcoal transition-colors duration-300"
          >
            Read the full report
          </a>
        </motion.div>
      </div>
    </section>
  );
}
