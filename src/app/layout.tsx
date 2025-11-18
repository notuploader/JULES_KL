import type { Metadata } from "next";
import { Lato, Playfair_Display } from "next/font/google";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-playfair-display",
});

export const metadata: Metadata = {
  title: "About KL Herbal - Pioneering Pure Herbal Innovation",
  description: "Blending ancient herbal wisdom with modern science for our B2B partners in the hotel and wellness industry.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${lato.variable} ${playfairDisplay.variable} font-display`}>
        {children}
      </body>
    </html>
  );
}
