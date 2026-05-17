"use client";

import Link from "next/link";

const footerColumns = [
  {
    title: "Shop",
    links: ["New Arrivals", "Shirts", "Knitwear", "Coats", "Trousers", "Accessories"],
  },
  {
    title: "Company",
    links: ["Philosophy", "Process", "Impact", "Journal", "Stockists"],
  },
  {
    title: "Support",
    links: ["Sizing Guide", "Care Instructions", "Repairs", "Returns", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-verdant-cream border-t border-verdant-mist/30 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="font-serif text-2xl font-light tracking-[0.25em] text-verdant-charcoal uppercase mb-5">
              Verdant
            </div>
            <p className="font-sans text-xs font-light text-verdant-charcoal/48 leading-[1.8] max-w-[15rem]">
              Premium sustainable fashion. Built from natural materials, ethically
              made, designed to last a lifetime.
            </p>
            <div className="flex gap-4 mt-8">
              {["IG", "TT", "PI"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="font-sans text-[0.625rem] tracking-[0.2em] text-verdant-charcoal/35 hover:text-verdant-charcoal transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center border border-verdant-mist/40 hover:border-verdant-charcoal/30"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <div className="font-sans text-[0.625rem] tracking-[0.25em] uppercase text-verdant-charcoal/38 mb-6">
                {col.title}
              </div>
              <ul className="space-y-3.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="font-sans text-sm font-light text-verdant-charcoal/55 hover:text-verdant-charcoal transition-colors duration-200"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-verdant-mist/30 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-verdant-charcoal/28">
            &copy; 2025 Verdant. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="font-sans text-xs text-verdant-charcoal/28">
              B Corp Certified
            </span>
            <span className="w-px h-3 bg-verdant-mist/50" />
            <span className="font-sans text-xs text-verdant-charcoal/28">
              Climate Neutral
            </span>
            <span className="w-px h-3 bg-verdant-mist/50" />
            <Link
              href="#"
              className="font-sans text-xs text-verdant-charcoal/28 hover:text-verdant-charcoal transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
