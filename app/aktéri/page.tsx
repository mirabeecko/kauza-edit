import { getSection } from "@/lib/content";
import { PageHeader, ContentSection } from "@/components/Dossier";

export default function AkteriPage() {
  const aktéria = getSection("akteria");

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <PageHeader
        title="Aktéři a vazby"
        subtitle="Přehled osob a subjektů zapojených do kauzy s uvedením rolí a finančního prospěchu"
      />

      {aktéria && <ContentSection section={aktéria} />}
    </div>
  );
}
