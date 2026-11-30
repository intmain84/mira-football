import { Inter } from "next/font/google";
import localFont from "next/font/local";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebasNeue = localFont({
  src: "../fonts/Bebas/BebasNeueCyrillic-Bold.ttf",
  variable: "--font-bebas-neue",
  weight: "700",
  style: "normal",
  display: "swap",
});

export const fontVariables = `${inter.variable} ${bebasNeue.variable}`;
