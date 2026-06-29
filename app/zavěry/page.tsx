import { getSection } from "@/lib/content";
import { PageHeader, ContentSection } from "@/components/Dossier";

export default function ZaveryPage() {
  const zavery = getSection("zavery");

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <PageHeader
        title="Závěry a požadavky"
        subtitle="Závěry spolu s požadavky adresovanými orgánům a subjektům"
      />

      {zavery && <ContentSection section={zavery} />}
    </div>
  );
}
