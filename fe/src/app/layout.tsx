import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./pages.css";
import "./footer.css";
import "./mobile.css";
import SiteFrame from "@/components/site-frame";
import {
  organizationJsonLd,
  toJsonLdScript,
  websiteJsonLd,
} from "@/lib/structured-data";

const display = localFont({
  src: "./fonts/TrajanPro3-Regular.woff2",
  variable: "--font-display",
  display: "swap",
});
const editorial = localFont({
  src: "./fonts/Antwerp-Regular.woff2",
  variable: "--font-editorial",
  display: "swap",
});
const sans = localFont({
  src: "./fonts/SweetSansProRegular.woff",
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: "#191b17",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tatsuobeef.co.id"),
  title: "Tatsuo Beef — Good Meat. Great Partnership.",
  icons: {
    icon: {
      url: "/images/logo-navbar.svg",
      type: "image/svg+xml",
      sizes: "any",
    },
    shortcut: "/favicon.ico",
    apple: {
      url: "/images/apple-touch-icon.png",
      sizes: "180x180",
      type: "image/png",
    },
  },
  description:
    "Mitra pengadaan daging sapi dan ayam untuk bisnis kuliner Anda. Tatsuo Beef hadir dengan kantor perwakilan di Solo serta gudang dan produksi di Jakarta.",
  openGraph: {
    title: "Tatsuo Beef — Good Meat. Great Partnership.",
    description: "Pilihan daging yang baik. Awal kemitraan yang lebih baik.",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/hero.webp",
        width: 1920,
        height: 1080,
        alt: "Daging sapi pilihan Tatsuo Beef",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${editorial.variable} ${sans.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: toJsonLdScript([organizationJsonLd, websiteJsonLd]),
          }}
        />
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
