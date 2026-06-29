import { getSubsection } from "@/lib/content";
import { PageHeader, ContentSection } from "@/components/Dossier";

export default function PrilohyPage() {
  const prilohy = getSubsection("zavery", "prilohy-a-dokumenty");

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <PageHeader
        title="Přílohy"
        subtitle="Dokumenty a důkazní materiály"
      />

      {prilohy && <ContentSection section={prilohy} />}

      <section className="border border-gray-200 p-6 bg-neutral-50 mt-8">
        <h2 className="text-lg font-semibold text-neutral-900 mb-2">Upozornění</h2>
        <p className="text-sm text-neutral-600 leading-relaxed">
          Přílohy jsou v současné době doplňovány. Kompletní dokumentace bude zpřístupněna v plném rozlišení
          po ověření shody s originálními důkazními materiály.
        </p>
      </section>
    </div>
  );
}
