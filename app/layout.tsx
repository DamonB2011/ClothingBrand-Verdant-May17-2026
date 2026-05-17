import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Verdant | Sustainable Luxury Fashion",
  description:
    "Premium sustainable clothing made from natural materials, ethically sourced, built to last a lifetime. The opposite of fast fashion.",
  openGraph: {
    title: "Verdant | Sustainable Luxury Fashion",
    description: "Clothing that outlasts trends. Materials that outlast generations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-verdant-bg text-verdant-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
