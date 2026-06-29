import { getSection } from "@/lib/content";
import { PageHeader, ContentSection } from "@/components/Dossier";

export default function DukazyPage() {
  const dukazy = getSection("dukazy");

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <PageHeader
        title="Důkazy"
        subtitle="Přehled shromážděných důkazních materiálů"
      />

      {dukazy && <ContentSection section={dukazy} />}
    </div>
  );
}
