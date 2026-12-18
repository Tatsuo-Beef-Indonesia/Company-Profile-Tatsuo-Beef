import { company } from "./company";

const siteUrl = "https://tatsuobeef.co.id";
const toE164 = (number: string) => `+${number}`;

/**
 * Schema.org description of the company for search engines (JSON-LD).
 * Built from `company` so contact details stay in one place.
 */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "Tatsuo Beef",
  legalName: company.name,
  url: siteUrl,
  logo: `${siteUrl}/images/logo-original.jpg`,
  image: `${siteUrl}/images/hero.webp`,
  description:
    "Mitra pengadaan daging sapi, ayam, dan bahan pangan pilihan untuk restoran, hotel, dan katering di Indonesia.",
  slogan: "Good Meat. Great Partnership.",
  foundingDate: "2023",
  email: company.email,
  areaServed: "ID",
  sameAs: [company.social.instagram, company.social.tiktok],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Jaya Wijaya No.100, Mojosongo, Jebres",
    addressLocality: "Surakarta",
    addressRegion: "Jawa Tengah",
    postalCode: company.locations.solo.postcode,
    addressCountry: "ID",
  },
  contactPoint: company.sales.map((sales) => ({
    "@type": "ContactPoint",
    contactType: "sales",
    name: sales.name,
    telephone: toE164(sales.number),
    email: company.email,
    areaServed: "ID",
    availableLanguage: ["id", "en"],
  })),
  department: [
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#solo`,
      name: "Tatsuo Beef Solo — Kantor Perwakilan",
      url: siteUrl,
      image: `${siteUrl}/images/hero.webp`,
      telephone: toE164(company.sales[0].number),
      email: company.email,
      hasMap: company.locations.solo.maps,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Toko Bos Daging Solo, Jl. Jaya Wijaya No.100, Mojosongo, Jebres",
        addressLocality: "Surakarta",
        addressRegion: "Jawa Tengah",
        postalCode: company.locations.solo.postcode,
        addressCountry: "ID",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#jakarta`,
      name: "Tatsuo Beef Jakarta — Gudang & Produksi",
      url: siteUrl,
      image: `${siteUrl}/images/hero.webp`,
      telephone: toE164(company.sales[0].number),
      email: company.email,
      hasMap: company.locations.jakarta.maps,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Jl. Nusa I No.33, RT.9/RW.4, Kramat Jati",
        addressLocality: "Jakarta Timur",
        addressRegion: "DKI Jakarta",
        postalCode: company.locations.jakarta.postcode,
        addressCountry: "ID",
      },
    },
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: "Tatsuo Beef",
  inLanguage: "id-ID",
  publisher: { "@id": `${siteUrl}/#organization` },
};

/** Serialise for a <script type="application/ld+json">, escaping `<`. */
export const toJsonLdScript = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

/**
 * schema.org BreadcrumbList for a page, starting from the homepage.
 * `trail` lists the crumbs after "Beranda" as [name, path] pairs.
 */
export const breadcrumbJsonLd = (trail: [name: string, path: string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Beranda", "/"] as const, ...trail].map(
    ([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${siteUrl}${path === "/" ? "" : path}`,
    }),
  ),
});
