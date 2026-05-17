"use client";

import { motion } from "framer-motion";

const SPRING = { type: "spring", stiffness: 300, damping: 20 } as const;

export default function CTA() {
  return (
    <section className="bg-verdant-bg py-36 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={SPRING}
          className="font-sans text-xs tracking-[0.35em] uppercase text-verdant-sage mb-8"
        >
          Join Verdant
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ ...SPRING, delay: 0.08 }}
          className="font-serif text-[3.5rem] sm:text-6xl lg:text-7xl font-light text-verdant-charcoal leading-[1.04] mb-10"
        >
          Wear less.
          <br />
          <em className="not-italic italic">Wear better.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ ...SPRING, delay: 0.16 }}
          className="font-sans text-[0.9375rem] font-light text-verdant-charcoal/52 leading-[1.75] max-w-md mx-auto mb-12"
        >
          A curated collection of timeless pieces, made to last. Free shipping on
          your first order.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ ...SPRING, delay: 0.24 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#collection"
            className="font-sans text-sm tracking-wider bg-verdant-sage text-white px-10 py-3.5 min-h-[44px] min-w-[200px] flex items-center justify-center hover:bg-verdant-sage-dark transition-colors duration-300"
          >
            Shop the Collection
          </a>
          <a
            href="#philosophy"
            className="font-sans text-sm tracking-wider border border-verdant-charcoal/28 text-verdant-charcoal px-10 py-3.5 min-h-[44px] min-w-[200px] flex items-center justify-center hover:bg-verdant-charcoal hover:text-verdant-bg transition-colors duration-300"
          >
            Learn Our Story
          </a>
        </motion.div>
      </div>
    </section>
  );
}
