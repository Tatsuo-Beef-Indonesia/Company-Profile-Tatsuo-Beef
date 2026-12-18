import type { Metadata } from "next";
import ContactExperience from "@/components/contact-experience";
import JsonLd from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import "./contact.css";

export const metadata: Metadata = {
  title: "Hubungi Kami — Tatsuo Beef",
  description:
    "Hubungi Tatsuo Beef untuk kebutuhan daging dan bahan pangan usaha Anda. Temukan kantor perwakilan kami di Solo serta gudang dan produksi di Jakarta.",
  alternates: { canonical: "/kontak" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([["Kontak", "/kontak"]])} />
      <ContactExperience />
    </>
  );
}
