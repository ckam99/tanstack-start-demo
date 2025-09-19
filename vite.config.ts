// vite.config.ts
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr";
// import createSvgSpritePlugin from "vite-plugin-svg-sprite";

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    tsConfigPaths(),
    tanstackStart({
      customViteReactPlugin: true,
      tsr: {
        routesDirectory: "./src/app",
      },
    }),
    viteReact(),
    tailwindcss(),
    // createSvgSpritePlugin({
    //   symbolId: "[name]",
    //   exportType: "react", // or 'react' or 'vue'
    //   include: "./src/assets/icons/sprites.svg",
    // }),
     svgr(),
  ],
});
