import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { generateBlogEntries } from "./scripts/blog-entries.mjs";

// A static-only build used by GitHub Pages / cPanel FTP. The main Vite config
// remains unchanged for Lovable's TanStack Start runtime.
export default defineConfig({
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  build: {
    rollupOptions: {
      input: {
        main: "index.html",
        "why-radhvan": "why-radhvan.html",
        "cordyceps-study": "cordyceps-study.html",
        "cultivation-training": "cultivation-training.html",
        "research-knowledge": "research-knowledge.html",
        contact: "contact.html",
        "privacy-policy": "privacy-policy.html",
        "cordyceps-vs-sinensis": "cordyceps-vs-sinensis.html",
        cordycepin: "cordycepin.html",
        "cordyceps-health-benefits": "cordyceps-health-benefits.html",
        "cordyceps-cultivation": "cordyceps-cultivation.html",
        "cordyceps-faq": "cordyceps-faq.html",
        // blog.html + blog/<slug>.html, generated from content/blog/*.md
        ...generateBlogEntries(),
      },
    },
  },
});
