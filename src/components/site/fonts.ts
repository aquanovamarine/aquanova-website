import { Inter, Montserrat } from "next/font/google";

// The site's fonts, loaded once here and shared by every page.
// `variable` lets Tailwind's `font-montserrat` class use the same font (see tailwind.config.ts).
export const display = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
export const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
