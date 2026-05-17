"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const SPRING = { type: "spring", stiffness: 300, damping: 20 } as const;

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, -90]);
  const imageScale = useTransform(scrollY, [0, 700], [1, 1.04]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-verdant-bg"
    >
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center pt-24 pb-20 lg:pt-32 lg:pb-24">
        {/* Copy */}
        <div className="relative z-10 order-2 lg:order-1">
          <motion.p
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ ...SPRING, delay: 0.1 }}
            className="font-sans text-xs tracking-[0.35em] uppercase text-verdant-sage mb-8 font-light"
          >
            Est. 2019 &bull; Sustainable Luxury
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ ...SPRING, delay: 0.18 }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-light leading-[1.04] text-verdant-charcoal mb-10"
          >
            Clothing that
            <br />
            <em className="not-italic italic">outlasts</em> trends.
            <br />
            Materials that
            <br />
            outlast generations.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ ...SPRING, delay: 0.26 }}
            className="font-sans text-[0.9375rem] font-light text-verdant-charcoal/55 max-w-[22rem] leading-[1.75] mb-12"
          >
            Each piece is woven from certified natural fibres, produced in small
            batches by artisans who earn a living wage. Fashion has never felt this
            quiet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ ...SPRING, delay: 0.34 }}
            className="flex flex-wrap items-center gap-5"
          >
            <a
              href="#collection"
              className="font-sans text-sm tracking-wider bg-verdant-sage text-white px-8 py-3.5 min-h-[44px] flex items-center hover:bg-verdant-sage-dark transition-colors duration-300"
            >
              Explore the Collection
            </a>
            <a
              href="#philosophy"
              className="font-sans text-sm tracking-wider text-verdant-charcoal/65 border-b border-verdant-charcoal/25 pb-px min-h-[44px] flex items-center hover:text-verdant-charcoal hover:border-verdant-charcoal/60 transition-colors duration-200"
            >
              Our Philosophy
            </a>
          </motion.div>
        </div>

        {/* Image */}
        <motion.div
          className="relative h-[58vw] max-h-[640px] min-h-[300px] lg:h-[88vh] lg:max-h-none overflow-hidden order-1 lg:order-2"
          initial={{ opacity: 0, scale: 0.97, filter: "blur(4px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ ...SPRING, delay: 0.12 }}
        >
          <motion.div
            className="absolute inset-[-8%]"
            style={{ y: imageY, scale: imageScale }}
          >
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1000&q=85"
              alt="Natural linen fabric, close up"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-verdant-bg/15 via-transparent to-transparent pointer-events-none" />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 select-none"
      >
        <span className="font-sans text-[0.625rem] tracking-[0.3em] uppercase text-verdant-charcoal/25">
          Scroll
        </span>
        <motion.span
          animate={{ scaleY: [1, 1.6, 1], opacity: [0.25, 0.5, 0.25] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="block w-px h-8 bg-verdant-charcoal origin-top"
        />
      </motion.div>
    </section>
  );
}
