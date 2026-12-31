import { siteConfig } from "@discover/lib/site";
import { trips } from "@discover/lib/trips";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function renderUrlEntry(
  loc: string,
  lastmod: string,
  changefreq: string,
  priority: number,
  images: string[],
): string {
  const imageTags = images
    .map((src) => `    <image:image><image:loc>${escapeXml(src)}</image:loc></image:image>`)
    .join("\n");

  return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
${imageTags}
  </url>`;
}

export function GET() {
  const homeEntry = renderUrlEntry(
    siteConfig.url,
    "2026-12-24",
    "weekly",
    1,
    [
      `${siteConfig.url}/discover-assets/images/sections/hero.jpg`,
      `${siteConfig.url}/discover-assets/images/sections/banner.jpg`,
      `${siteConfig.url}/discover-assets/images/sections/cta.jpg`,
      `${siteConfig.url}/discover-assets/images/og-best-tours-red-sea.jpg`,
      ...trips.map((trip) => `${siteConfig.url}${trip.images[0]}`),
    ],
  );

  const tripEntries = trips.map((trip) =>
    renderUrlEntry(
      `${siteConfig.url}/trips/${trip.slug}`,
      "2026-12-24",
      "weekly",
      0.9,
      trip.images.map((img) => `${siteConfig.url}${img}`),
    ),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[homeEntry, ...tripEntries].join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
