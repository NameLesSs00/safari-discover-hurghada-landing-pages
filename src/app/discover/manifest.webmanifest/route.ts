import { siteConfig } from "@discover/lib/site";

export function GET() {
  const manifest = {
    name: `${siteConfig.name} — Hurghada Trips & Excursions`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFBF4",
    theme_color: "#239CA7",
    icons: [
      {
        src: "/discover-assets/brand/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/discover-assets/brand/icon-270.png",
        sizes: "270x270",
        type: "image/png",
      },
    ],
  };

  return new Response(JSON.stringify(manifest), {
    headers: {
      "Content-Type": "application/manifest+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
