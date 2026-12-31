import { siteConfig } from "@safari/lib/site";
import { getTrips } from "@safari/lib/trips";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const trips = await getTrips();

  const images = [
    `${siteConfig.url}/safari-assets/images/sections/hero.webp`,
    `${siteConfig.url}/safari-assets/images/sections/banner.webp`,
    `${siteConfig.url}/safari-assets/images/sections/cta.webp`,
    ...trips
      .map((trip) => trip.images[0])
      .filter((src) => /^https?:\/\//i.test(src)),
  ];

  const imageTags = images
    .map((src) => `    <image:image><image:loc>${escapeXml(src)}</image:loc></image:image>`)
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXml(siteConfig.url)}</loc>
    <lastmod>2026-12-21</lastmod>
    <changefreq>daily</changefreq>
    <priority>1</priority>
${imageTags}
  </url>
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
