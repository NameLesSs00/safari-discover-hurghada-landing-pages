import { siteConfig } from "@safari/lib/site";

export function GET() {
  const manifest = {
    name: `${siteConfig.name} — Excursions & Desert Tours`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#F36F21",
    icons: [
      {
        src: "/safari-assets/brand/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/safari-assets/brand/apple-icon.png",
        sizes: "180x180",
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
