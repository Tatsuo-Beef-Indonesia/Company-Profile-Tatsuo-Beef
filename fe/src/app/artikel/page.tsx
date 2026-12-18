import type { Metadata } from "next";
import JournalPreview from "@/components/journal-preview";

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
      <JournalPreview variant="index" />
    </main>
  );
}
