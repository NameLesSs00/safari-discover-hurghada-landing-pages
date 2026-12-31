import type { Metadata, Viewport } from "next";
import { Montez, Roboto } from "next/font/google";
import Script from "next/script";
import { Toaster } from "sonner";
import { MotionShell } from "@safari/components/ui/MotionShell";
import { siteConfig } from "@safari/lib/site";
import "./safari.css";

const SAFARI_GTM_ID = "GTM-K35ZNZ2W";
const SAFARI_GA4_ID = "G-34C70MH9CG";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const montez = Montez({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-montez",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F36F21",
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
    canonical: siteConfig.url,
    languages: {
      en: siteConfig.url,
      "x-default": siteConfig.url,
    },
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/safari-assets/brand/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/safari-assets/brand/apple-icon.png", sizes: "180x180", type: "image/png" }],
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
        url: "/safari-assets/images/sections/hero.webp",
        width: 1200,
        height: 800,
        type: "image/webp",
        alt: "Safari Hurghada — Desert Safaris & Red Sea Excursions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/safari-assets/images/sections/hero.webp",
        alt: "Safari Hurghada — Desert Safaris & Red Sea Excursions",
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${montez.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-surface-50 text-ink-900">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${SAFARI_GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script id="safari-gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${SAFARI_GTM_ID}');`}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${SAFARI_GA4_ID}`}
          strategy="afterInteractive"
        />
        <Script id="safari-ga4" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${SAFARI_GA4_ID}');`}
        </Script>
        <MotionShell>{children}</MotionShell>
        <Toaster position="bottom-right" richColors closeButton />
      </body>
    </html>
  );
}
