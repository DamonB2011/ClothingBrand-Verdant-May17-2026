"use client";

import { motion } from "framer-motion";

const SPRING = { type: "spring", stiffness: 300, damping: 20 } as const;

const stats = [
  { figure: "84k", label: "Trees planted in 2024" },
  { figure: "0%", label: "Synthetic dyes used, ever" },
];

export default function ImpactNumbers() {
  return (
    <section className="bg-verdant-sand py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24 items-center">

          {/* Pull quote */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={SPRING}
          >
            <span className="font-sans text-xs tracking-[0.35em] uppercase text-verdant-sage mb-8 block">
              Impact
            </span>
            <blockquote className="font-serif text-4xl lg:text-5xl xl:text-[3.5rem] font-light text-verdant-charcoal leading-[1.1]">
              Every purchase plants 3 trees.
            </blockquote>
            <p className="font-sans text-sm font-light text-verdant-charcoal/50 mt-7 leading-[1.8] max-w-[22rem]">
              Through our partnership with One Tree Planted, each order directly
              funds reforestation across three continents. No offsets. Real trees.
            </p>
          </motion.div>

          {/* Supporting stats */}
          <div className="lg:col-span-2 flex flex-col gap-10">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ ...SPRING, delay: i * 0.08 }}
              >
                <div className="font-serif text-[3.75rem] leading-none font-light text-verdant-sage">
                  {stat.figure}
                </div>
                <div className="font-sans text-xs tracking-[0.22em] uppercase text-verdant-charcoal/48 mt-3">
                  {stat.label}
                </div>
                <div className="w-10 h-px bg-verdant-sage/35 mt-5" />
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
