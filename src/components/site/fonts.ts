import localFont from "next/font/local";

// The site's fonts, loaded once here and shared by every page.
// The files are part of the project, so a build never has to download them from Google.
// They hold Latin characters only: a translation into another script needs more files.
// `variable` lets Tailwind's `font-montserrat` class use the same font (see tailwind.config.ts).
export const display = localFont({
  src: "../../assets/fonts/montserrat.woff2",
  weight: "100 900",
  variable: "--font-montserrat",
  display: "swap",
});
export const body = localFont({ src: "../../assets/fonts/inter.woff2", weight: "400 600", display: "swap" });
