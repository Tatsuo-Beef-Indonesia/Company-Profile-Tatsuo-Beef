import type { Metadata } from "next";
import AboutExperience from "@/components/about-experience";
import JsonLd from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import "./about.css";
import "./about-chapters.css";

export const metadata: Metadata = {
  title: "Tentang Kami — Tatsuo Beef",
  description:
    "Kenali PT. Tatsuo Beef Indonesia, mitra pengadaan bahan pangan sejak 2020. Cerita kami, visi, misi, nilai, dan informasi sertifikasi halal.",
  alternates: { canonical: "/tentang" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([["Tentang Kami", "/tentang"]])} />
      <AboutExperience />
    </>
  );
}
