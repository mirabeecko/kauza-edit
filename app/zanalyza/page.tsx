import { getSection } from "@/lib/content";
import { PageHeader, ContentSection } from "@/components/Dossier";

export default function AnalyzaPage() {
  const analyza = getSection("zanalyza");

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <PageHeader
        title="Analýza"
        subtitle="Právní a kontextová analýza kauzy"
      />

      {analyza && <ContentSection section={analyza} />}
    </div>
  );
}
