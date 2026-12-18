import type { Metadata } from "next";
import JournalPreview from "@/components/journal-preview";
import JsonLd from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Artikel & Inspirasi — Jurnal Tatsuo",
  description:
    "Catatan dari dapur Tatsuo Beef: mengenal bahan, menjaga mutu dan kehalalan, inspirasi menu, serta tips mengelola kebutuhan daging untuk usaha kuliner.",
  alternates: { canonical: "/artikel" },
  openGraph: {
    title: "Artikel & Inspirasi — Jurnal Tatsuo",
    description:
      "Catatan dari dapur Tatsuo Beef untuk restoran, hotel, dan katering.",
    type: "website",
  },
};

export default function ArticlesPage() {
  return (
    <main id="main">
      <JsonLd data={breadcrumbJsonLd([["Artikel", "/artikel"]])} />
      <JournalPreview variant="index" />
    </main>
  );
}
