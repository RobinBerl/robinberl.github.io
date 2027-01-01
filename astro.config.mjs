// @ts-check
import { defineConfig } from "astro/config";
import icon from "astro-icon";

// https://astro.build
export default defineConfig({
  site: "https://robinberl.github.io",
  integrations: [icon()],
  prefetch: true,
});
