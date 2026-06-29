import { manusContent, getSection } from "@/lib/content";
import { PageHeader, ContentSection } from "@/components/Dossier";

export default function DukazniSpisPage() {
  const prehled = getSection("prehled");

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <PageHeader
        title="Důkazní spis"
        subtitle="Přehled kauzy, účel dokumentu a identifikace poškozeného subjektu"
      />

      {prehled && <ContentSection section={prehled} />}

      <section className="border-t border-gray-200 pt-8 mt-12">
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">Zdroj obsahu</h2>
        <p className="text-sm text-neutral-600 leading-relaxed">
          Obsah tohoto spisu vychází z dokumentu „{manusContent.metadata.title}“
          ({manusContent.metadata.url}), zpracovaného dne {manusContent.header.processed_date}.
        </p>
      </section>
    </div>
  );
}
