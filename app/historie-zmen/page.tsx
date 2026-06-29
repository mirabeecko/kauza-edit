import { manusContent } from "@/lib/content";
import { PageHeader } from "@/components/Dossier";

interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  description: string;
  changes: string[];
}

const changelog: ChangelogEntry[] = [
  {
    version: "0.1.0",
    date: "2021–2024",
    title: "Počáteční verze spisu",
    description:
      "První interní zpracování dokumentace kauzy Tělovýchovná jednota Krupka z.s. Zaměřeno na shromažďování podkladů pro členská shromáždění, výzvy k nápravě a předžalobní komunikaci.",
    changes: [
      "Shromáždění základních dokumentů (zápisy, výzvy, dohody).",
      "Evidence členských příspěvků a nákladů oddílů.",
      "Příprava podkladů pro právní kroky.",
    ],
  },
  {
    version: "2024",
    date: "2024",
    title: "Marketingová redesign",
    description:
      "Přechod na vizuálně výrazný marketingový styl: barevné karty, gradienty, emodži, animované prvky a statistiky. Cílem bylo rychlé upoutání pozornosti veřejnosti a medií. Tato verze byla kritizována za příliš propagandistický tón.",
    changes: [
      "Přidány barevné sekce, gradienty a animace.",
      "Použití emodži a výrazných barevných odstínů.",
      "Důraz na vizuální dominance čísel a CTA prvků.",
      "Vícestránková struktura s interaktivními přehledy.",
    ],
  },
  {
    version: "2026.06.29",
    date: "2026-06-29",
    title: "Dokumentární redesign",
    description:
      "Kompletní přepracování webu do strohého, dokumentárního stylu odpovídajícího veřejnému důkaznímu archivu. Cílem je důvěryhodnost, transparentnost a neutrální prezentace faktů.",
    changes: [
      "Odstraněny pastelové barvy, gradienty, emodži a animované prvky.",
      "Zavedena téměř monochromatická paleta s kontrastními akcenty pro odkazy a právní upozornění.",
      "Použita písma Inter a JetBrains Mono z Google Fonts.",
      "Struktura přepracována na důkazní spis s oddíly: Důkazní spis, Aktéři, Trestné činy, Důkazy, Analýza, Závěry, Přílohy a Historie změn.",
      "Nové stránky vycházejí ze strukturovaného obsahu získaného z Manus.space: https://tjkrupka-g4sbuq89.manus.space.",
      "Zachovány všechny faktické údaje: jména, data, částky, paragrafy, IČO, adresy a odkazy na dokumenty.",
      "Jazyk zpřesněn na neutrální, nikoli senzacechtivý tón.",
    ],
  },
];

export default function HistorieZmenPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <PageHeader
        title="Historie změn"
        subtitle="Přehled verzí a vývoje tohoto důkazního spisu"
      />

      <div className="space-y-8">
        {changelog.map((entry) => (
          <article key={entry.version} className="border border-gray-200">
            <div className="bg-neutral-50 border-b border-gray-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="text-lg font-semibold text-neutral-900">{entry.title}</h2>
                <p className="text-xs text-neutral-500 font-mono mt-0.5">verze {entry.version}</p>
              </div>
              <time className="font-mono text-sm text-neutral-600" dateTime={entry.date}>
                {entry.date}
              </time>
            </div>
            <div className="p-4">
              <p className="text-neutral-700 leading-relaxed mb-4">{entry.description}</p>
              <h3 className="text-sm font-medium text-neutral-900 mb-2">Změny</h3>
              <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-600">
                {entry.changes.map((change, i) => (
                  <li key={i}>{change}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <section className="border-t border-gray-200 pt-8 mt-12">
        <h2 className="text-lg font-semibold text-neutral-900 mb-2">Zdroj aktuálního obsahu</h2>
        <p className="text-sm text-neutral-600 leading-relaxed">
          Aktuální dokumentární verze využívá strukturovaný obsah extrahovaný z webu{" "}
          <a
            href={manusContent.metadata.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-blue hover:underline"
          >
            {manusContent.metadata.url}
          </a>{" "}
          dne {manusContent.metadata.extracted_at.slice(0, 10)}.
        </p>
      </section>
    </div>
  );
}
