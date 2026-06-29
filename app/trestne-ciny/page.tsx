import { getSection } from "@/lib/content";
import { PageHeader, ContentSection } from "@/components/Dossier";

const paragraphDescriptions: Record<string, string> = {
  "§ 205": "Neoprávněný odběr elektřiny – užívání elektrické energie bez smluvního nebo jiného právního titulu.",
  "§ 206": "Zpronevěra – zcizení nebo zneužití svěřeného cizího majetku.",
  "§ 208": "Neoprávněný zásah do práva k nebytovému prostoru – neoprávněné obsazení nebo užívání prostoru.",
  "§ 209": "Podvod – uvedení jiného v omyl za účelem získání neoprávněného prospěchu.",
  "§ 228": "Poškozování cizí věci – zničení, poškození nebo učinění věci neupotřebitelnou.",
  "§ 329": "Zneužití pravomoci úřední osoby – jednání v rozporu se zákonem při výkonu pravomoci.",
  "§ 353": "Nebezpečné vyhrožování – vyhrožování ublížením na zdraví nebo jinou újmou.",
};

export default function TrestneCinyPage() {
  const trestneCiny = getSection("trestne-ciny");

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <PageHeader
        title="Trestné činy"
        subtitle="Přehled právní kvalifikace podle trestního zákoníku"
      />

      {trestneCiny && <ContentSection section={trestneCiny} />}

      <section className="mb-12">
        <h2 className="text-xl md:text-2xl font-semibold text-neutral-900 mt-10 mb-4">
          Popis relevantních ustanovení
        </h2>
        <div className="border border-gray-200 divide-y divide-gray-100">
          {Object.entries(paragraphDescriptions).map(([paragraph, description]) => (
            <div key={paragraph} className="p-4">
              <h3 className="font-mono font-medium text-neutral-900">{paragraph}</h3>
              <p className="text-sm text-neutral-600 mt-1 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
