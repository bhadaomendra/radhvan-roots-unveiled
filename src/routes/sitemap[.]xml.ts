import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { getPosts, postPath } from "@/lib/blog";

const BASE_URL = "https://radhvanorigins.com";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/why-radhvan", changefreq: "monthly", priority: "0.8" },
          { path: "/cordyceps-study", changefreq: "monthly", priority: "0.9" },
          { path: "/cultivation-training", changefreq: "monthly", priority: "0.9" },
          { path: "/research-knowledge", changefreq: "monthly", priority: "0.9" },
          { path: "/contact", changefreq: "monthly", priority: "0.7" },
          { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
          { path: "/cordyceps-vs-sinensis", changefreq: "monthly", priority: "0.9" },
          { path: "/cordycepin", changefreq: "monthly", priority: "0.9" },
          { path: "/cordyceps-health-benefits", changefreq: "monthly", priority: "0.9" },
          { path: "/cordyceps-cultivation", changefreq: "monthly", priority: "0.9" },
          { path: "/cordyceps-faq", changefreq: "monthly", priority: "0.8" },
          { path: "/blog", changefreq: "weekly", priority: "0.8" },
          ...getPosts()
            .filter((p) => !p.noindex)
            .map((p) => ({
              path: postPath(p),
              lastmod: (p.updated ?? p.date).slice(0, 10),
              changefreq: "monthly" as const,
              priority: "0.7",
            })),
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
