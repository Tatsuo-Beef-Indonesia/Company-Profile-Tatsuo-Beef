import Image from "next/image";
import Link from "next/link";
import { company, whatsapp } from "@/lib/company";

const productLinks = [
  ["Tenderloin Meltique", "/produk/tenderloin-meltique"],
  ["Shortplate Beef", "/produk/shortplate-beef"],
  ["Buntut Center Cut", "/produk/buntut-center-cut"],
  ["Boneless Dada Ayam", "/produk/boneless-dada-ayam"],
  ["Semua Produk", "/produk"],
] as const;

const companyLinks = [
  ["Beranda", "/"],
  ["Tentang Kami", "/tentang"],
  ["Distribusi", "/distribusi"],
  ["Kontak", "/kontak"],
] as const;

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function SiteFooter() {
  const primarySales = company.sales[0];
  const { solo, jakarta } = company.locations;

  return (
    <footer className="ember-footer">
      <div className="ember-footer-inner">
        <div className="ember-footer-top">
          <div className="ember-footer-brand">
            <Link
              className="ember-footer-logo"
              href="/"
              aria-label="Tatsuo Beef — Beranda"
            >
              <Image
                src="/images/logo-horizontal-transparent.svg"
                alt="Tatsuo Beef"
                width={1600}
                height={703}
                sizes="170px"
              />
            </Link>
            <p>
              Mitra pengadaan daging sapi, ayam, dan bahan pangan pilihan untuk
              restoran, hotel, dan katering di Indonesia.
            </p>
            <div className="ember-footer-social">
              <a
                href={company.social.instagram}
                {...external}
                aria-label="Instagram Tatsuo Beef"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.4"
                    cy="6.8"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>
              <a
                href={company.social.tiktok}
                {...external}
                aria-label="TikTok Tatsuo Beef"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M15.7 3h-3.2v12.2a2.7 2.7 0 1 1-2.3-2.7V9.3a5.9 5.9 0 1 0 5.5 5.9V9a8 8 0 0 0 4.8 1.6V7.4A4.9 4.9 0 0 1 15.7 3Z" />
                </svg>
              </a>
              <a
                href={whatsapp(company.inquiry, primarySales.number)}
                {...external}
                aria-label="WhatsApp Tatsuo Beef"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.3 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.2-.2-.5-.3Z" />
                </svg>
              </a>
            </div>
          </div>

          <nav className="ember-footer-columns" aria-label="Footer">
            <div>
              <h3>Produk</h3>
              {productLinks.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
            <div>
              <h3>Perusahaan</h3>
              {companyLinks.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
            <div className="ember-footer-locations">
              <h3>Lokasi</h3>
              {[solo, jakarta].map((location) => (
                <a
                  key={location.city}
                  href={location.maps}
                  {...external}
                  aria-label={`${location.city} — ${location.role}, buka di Google Maps`}
                >
                  <strong>
                    {location.city} · {location.label} ↗
                  </strong>
                  <span>{location.address}</span>
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="ember-footer-bottom">
          <span>Selected with care. Delivered with pride.</span>
          <span>{company.name} ©2026. All Rights Reserved</span>
        </div>
      </div>
      <div className="ember-footer-bg" aria-hidden="true">
        <Image
          src="/images/footer-meat-dome.webp"
          alt=""
          fill
          sizes="100vw"
          quality={90}
        />
      </div>
    </footer>
  );
}
