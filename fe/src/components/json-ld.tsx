import { toJsonLdScript } from "@/lib/structured-data";

/** Renders schema.org data for search engines; invisible to visitors. */
export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: toJsonLdScript(data) }}
    />
  );
}
