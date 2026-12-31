import { siteConfig } from "@discover/lib/site";

export function GET() {
  const body = [
    "User-Agent: *",
    "Allow: /",
    "",
    `Host: ${siteConfig.url}`,
    `Sitemap: ${siteConfig.url}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
