"use client";

import { motion } from "framer-motion";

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

const testimonials = [
  {
    quote:
      "I have owned my Verdant linen shirt for two years. It softens with every wash and shows no sign of stopping. This is what clothing was always meant to be.",
    author: "Mara T.",
    location: "Amsterdam",
    duration: "2 years",
    offsetTop: 0,
  },
  {
    quote:
      "The quality is genuinely unlike anything I have worn from contemporary brands. I can feel the care in every seam. Worth every penny of the premium, and then some.",
    author: "James K.",
    location: "London",
    duration: "8 months",
    offsetTop: 40,
  },
  {
    quote:
      "I bought the coat on a cold November morning and have not once thought about buying another. Verdant changed the way I think about what I own.",
    author: "Sophie L.",
    location: "Paris",
    duration: "14 months",
    offsetTop: 16,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-verdant-cream py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-verdant-sage mb-3">
            Stories
          </p>
          <h2 className="font-serif text-5xl font-light text-verdant-charcoal">
            What they say
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.author}
              variants={itemVariants}
              className="bg-verdant-bg px-8 py-10"
              style={{ marginTop: t.offsetTop }}
            >
              <span
                className="font-serif text-[4rem] leading-none text-verdant-sage/25 block mb-5 select-none"
                aria-hidden
              >
                &ldquo;
              </span>
              <blockquote className="font-serif text-[1.1875rem] italic font-light text-verdant-charcoal leading-[1.65] mb-8">
                {t.quote}
              </blockquote>
              <figcaption className="border-t border-verdant-mist/35 pt-6">
                <div className="font-sans text-sm font-light text-verdant-charcoal">
                  {t.author}
                </div>
                <div className="font-sans text-xs tracking-wider text-verdant-charcoal/38 mt-1">
                  {t.location} &bull; Verdant owner for {t.duration}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
