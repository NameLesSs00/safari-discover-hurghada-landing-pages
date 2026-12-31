import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import Script from "next/script";
import { Toaster } from "sonner";
import { MotionShell } from "@discover/components/ui/MotionShell";
import { WhatsAppIcon } from "@discover/components/ui/Icons";
import { siteConfig } from "@discover/lib/site";
import { generalWhatsappUrl } from "@discover/lib/whatsapp";
import "./discover.css";

const DISCOVER_GTM_ID = "GTM-5VVB68WB";
const DISCOVER_GA4_ID = "G-979GX3Q2NG";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#239CA7",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: siteConfig.mainSite }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "travel",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/discover-assets/brand/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/discover-assets/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/discover-assets/brand/icon-270.png", sizes: "270x270", type: "image/png" },
    ],
    apple: [{ url: "/discover-assets/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/discover-assets/images/og-best-tours-red-sea.jpg",
        width: 1024,
        height: 1024,
        type: "image/jpeg",
        alt: "Discover Hurghada — Best Tours & Red Sea Adventures",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/discover-assets/images/og-best-tours-red-sea.jpg",
        alt: "Discover Hurghada — Best Tours & Red Sea Adventures",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function DiscoverRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-sand-50 text-ink-900">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${DISCOVER_GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="discover-gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${DISCOVER_GTM_ID}');`}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${DISCOVER_GA4_ID}`}
          strategy="afterInteractive"
        />
        <Script id="discover-ga4" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${DISCOVER_GA4_ID}');`}
        </Script>
        <MotionShell>{children}</MotionShell>
        <a
          href={generalWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Discover Hurghada on WhatsApp"
          className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition hover:bg-whatsapp-hover hover:scale-105 active:scale-95 sm:right-6 sm:bottom-6"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
        <Toaster position="bottom-right" richColors closeButton />
      </body>
    </html>
  );
}
