"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const SPRING = { type: "spring", stiffness: 300, damping: 20 } as const;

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

const products = [
  {
    id: 1,
    name: "Atelier Linen Shirt",
    material: "100% European Linen",
    price: "185",
    currency: "GBP",
    front: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900&q=85",
    back: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=85",
    large: true,
  },
  {
    id: 2,
    name: "Cloud Knit Pullover",
    material: "Organic Merino Wool",
    price: "240",
    currency: "GBP",
    front: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=85",
    back: "https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=800&q=85",
    large: false,
  },
  {
    id: 3,
    name: "Wabi Trousers",
    material: "Undyed Organic Cotton",
    price: "195",
    currency: "GBP",
    front: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=85",
    back: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=85",
    large: false,
  },
  {
    id: 4,
    name: "Nomad Coat",
    material: "Recycled Cashmere Blend",
    price: "420",
    currency: "GBP",
    front: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=900&q=85",
    back: "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=900&q=85",
    large: false,
  },
];

type Product = (typeof products)[0];

function ProductCard({ product, className }: { product: Product; className?: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      variants={itemVariants}
      className={`flex flex-col h-full ${className ?? ""}`}
      whileHover={{ y: -6 }}
      transition={SPRING}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden flex-1 min-h-64 cursor-pointer">
        <Image
          src={product.front}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={SPRING}
            >
              <Image
                src={product.back}
                alt={`${product.name}, alternate view`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add to bag overlay */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 p-4"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={SPRING}
            >
              <button className="w-full font-sans text-xs tracking-[0.2em] uppercase bg-verdant-bg/90 backdrop-blur-sm text-verdant-charcoal py-3.5 min-h-[44px] hover:bg-verdant-bg transition-colors">
                Add to Bag
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pt-5 pb-1 flex-shrink-0">
        <div className="flex items-baseline justify-between gap-3">
          <div>
            <h3 className="font-serif text-[1.1875rem] font-light text-verdant-charcoal leading-snug">
              {product.name}
            </h3>
            <p className="font-sans text-[0.6875rem] tracking-[0.18em] uppercase text-verdant-charcoal/38 mt-1.5 font-light">
              {product.material}
            </p>
          </div>
          <span className="font-sans text-sm font-light text-verdant-charcoal/65 whitespace-nowrap flex-shrink-0">
            &pound;{product.price}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedCollection() {
  return (
    <section id="collection" className="bg-verdant-bg py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <p className="font-sans text-xs tracking-[0.35em] uppercase text-verdant-sage mb-3">
              Spring 2025
            </p>
            <h2 className="font-serif text-5xl font-light text-verdant-charcoal">
              The Collection
            </h2>
          </motion.div>
          <motion.a
            href="#"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.12 }}
            className="hidden md:inline font-sans text-sm font-light tracking-wider text-verdant-charcoal/45 border-b border-verdant-charcoal/18 pb-px hover:text-verdant-charcoal hover:border-verdant-charcoal/50 transition-colors duration-200 whitespace-nowrap"
          >
            View all pieces
          </motion.a>
        </div>

        {/* Asymmetric grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:grid-rows-[420px_340px]"
        >
          {/* Large card: col 1, spans 2 rows */}
          <ProductCard
            product={products[0]}
            className="md:col-span-1 lg:col-start-1 lg:row-start-1 lg:row-span-2"
          />
          {/* Small card: col 2, row 1 */}
          <ProductCard
            product={products[1]}
            className="lg:col-start-2 lg:row-start-1"
          />
          {/* Small card: col 3, row 1 */}
          <ProductCard
            product={products[2]}
            className="lg:col-start-3 lg:row-start-1"
          />
          {/* Wide card: cols 2-3, row 2 */}
          <ProductCard
            product={products[3]}
            className="md:col-span-2 lg:col-start-2 lg:col-end-4 lg:row-start-2"
          />
        </motion.div>
      </div>
    </section>
  );
}
