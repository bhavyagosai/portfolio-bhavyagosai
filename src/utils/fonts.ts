import localFont from "next/font/local";

// Only the faces the site renders. Above-the-fold faces are preloaded;
// the rest load on first use.

export const migra = localFont({
  src: [
    { path: "../fonts/Migra-Extrabold.woff2", weight: "800", style: "normal" },
    {
      path: "../fonts/MigraItalic-ExtraboldItalic.woff2",
      weight: "800",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-migra",
  preload: true,
});

export const pp_fragment_sans = localFont({
  src: [
    {
      path: "../fonts/PPFragment-SansExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-ppfragment-sans",
  preload: true,
});

export const pp_neuecorp = localFont({
  src: [
    {
      path: "../fonts/PPNeueCorp-NormalUltrabold.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-ppneuecorp",
  preload: false,
});

export const pp_right_grotesk = localFont({
  src: [
    {
      path: "../fonts/PPRightGrotesk-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-pprightgrotesk",
  preload: false,
});

export const pp_right_grotesk_wide = localFont({
  src: [
    {
      path: "../fonts/PPRightGrotesk-WideBlack.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "../fonts/PPRightGrotesk-WideMedium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-pprightgrotesk-wide",
  preload: true,
});
