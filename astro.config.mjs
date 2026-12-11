// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  site: "https://jamesblair.nz",
  output: "static",
  fonts: [
    {
      // Astro reads Allo's metrics at build time and emits an "Allo fallback"
      // @font-face (local Arial with size-adjust and ascent/descent overrides),
      // so text doesn't shift when the web font swaps in.
      provider: fontProviders.local(),
      name: "Allo",
      cssVariable: "--font-allo",
      fallbacks: ["sans-serif"],
      variationSettings: '"ROND" 100',
      options: {
        variants: [
          {
            src: ["./src/assets/allo/AlloVariable.woff2"],
            weight: "100 900",
            style: "normal",
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
