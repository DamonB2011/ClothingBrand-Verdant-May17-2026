"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 300, damping: 20 },
  },
};

const steps = [
  {
    number: "01",
    label: "Linen",
    body: "Sourced from certified European flax fields. The same variety grown and harvested for four centuries.",
    photo: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
    alt: "Close-up of natural linen fabric",
  },
  {
    number: "02",
    label: "Design",
    body: "Each silhouette is drawn by hand, refined over months. No seasonal rush. No trends chased. Just proportion.",
    photo: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=500&q=80",
    alt: "Flat lay design workspace",
  },
  {
    number: "03",
    label: "Craft",
    body: "Small ateliers in Portugal and Japan. Artisans who have worked their craft for decades. Slow on purpose.",
    photo: "https://images.unsplash.com/photo-1513135467880-6c41603f0bd3?w=500&q=80",
    alt: "Artisan crafting fabric",
  },
  {
    number: "04",
    label: "Yours",
    body: "Packaged in seed paper, shipped carbon-neutral. A garment ready to last your lifetime, and perhaps beyond.",
    photo: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500&q=80",
    alt: "Finished garment, folded",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-verdant-bg py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-verdant-sage mb-3">
            Craftsmanship
          </p>
          <h2 className="font-serif text-5xl font-light text-verdant-charcoal">
            How we make it
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8"
        >
          {steps.map((step) => (
            <motion.div key={step.number} variants={itemVariants} className="flex flex-col">
              <div
                className="relative overflow-hidden mb-7"
                style={{ aspectRatio: "3/4" }}
              >
                <Image
                  src={step.photo}
                  alt={step.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="font-serif text-[3rem] leading-none font-light text-verdant-mist mb-4 select-none">
                {step.number}
              </div>
              <h3 className="font-serif text-xl font-light text-verdant-charcoal mb-3">
                {step.label}
              </h3>
              <p className="font-sans text-sm font-light text-verdant-charcoal/52 leading-[1.8]">
                {step.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
