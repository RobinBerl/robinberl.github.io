// @ts-check
import { defineConfig } from "astro/config";
import icon from "astro-icon";

// https://astro.build
export default defineConfig({
  site: "https://robinberl.github.io",
//  base: "/robinberl.github.io", // Omit this line ONLY if your repo is named <your-github-username>.github.io
  integrations: [icon()],
  prefetch: true,
});
