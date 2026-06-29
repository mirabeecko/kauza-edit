import Link from "next/link";
import { manusContent } from "@/lib/content";
import { PageHeader } from "@/components/Dossier";

export default function Home() {
  const { header } = manusContent;

  const sections = [
    { href: "/dukazni-spis", label: "Důkazní spis", desc: "Přehled kauzy a identifikace poškozeného subjektu", count: "10+" },
    { href: "/aktéri", label: "Aktéři", desc: "Osoby a subjekty zapojené do kauzy", count: "12" },
    { href: "/trestne-ciny", label: "Trestné činy", desc: "Právní kvalifikace podle trestního zákoníku", count: "7" },
    { href: "/dukazy", label: "Důkazy", desc: "Přehled důkazních materiálů", count: "10" },
    { href: "/zanalyza", label: "Analýza", desc: "Právní a kontextová analýza", count: "6" },
    { href: "/zavěry", label: "Závěry", desc: "Závěry a požadavky", count: "2" },
    { href: "/prilohy", label: "Přílohy", desc: "Dokumenty a přílohy", count: "20+" },
    { href: "/historie-zmen", label: "Historie změn", desc: "Historie verzí tohoto spisu", count: "3" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <PageHeader
        title={header.case_title}
        label="Veřejný důkazní spis"
      />

      <div className="bg-accent-slate-bg border border-gray-200 rounded p-4 md:p-6 mb-10">
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-mono text-muted-foreground text-xs uppercase">Poškozený subjekt</p>
            <p className="font-medium text-neutral-900">Tělovýchovná jednota Krupka z.s.</p>
          </div>
          <div>
            <p className="font-mono text-muted-foreground text-xs uppercase">IČO</p>
            <p className="font-mono text-neutral-900">46070516</p>
          </div>
          <div>
            <p className="font-mono text-muted-foreground text-xs uppercase">Sídlo</p>
            <p className="text-neutral-900">Husitská 191/8, 417 41 Krupka</p>
          </div>
          <div>
            <p className="font-mono text-muted-foreground text-xs uppercase">Areál</p>
            <p className="text-neutral-900">SKI areál Komáří vížka, Horní Krupka</p>
          </div>
          <div>
            <p className="font-mono text-muted-foreground text-xs uppercase">Předseda</p>
            <p className="text-neutral-900">Miroslav Brožek</p>
          </div>
          <div>
            <p className="font-mono text-muted-foreground text-xs uppercase">Prokázaná škoda (bez T-Mobile)</p>
            <p className="font-mono font-semibold text-accent-amber">2 045 635 Kč</p>
          </div>
        </div>
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">Neutrální shrnutí</h2>
        <div className="text-neutral-700 leading-relaxed space-y-4">
          <p>
            Tento spis dokumentuje právní a faktický stav kauzy týkající se Tělovýchovné jednoty Krupka z.s.
            Obsahem jsou shromážděné informace o jednání jednotlivých osob a subjektů, finančních dopadech,
            právní kvalifikaci a požadavcích spolku směřujících k nápravě. Tvrzení uvedená v tomto spisu
            vycházejí z dostupných dokumentů a jsou prezentována jako právní pozice spolku.
          </p>
          <p>
            Spis byl zpracován pro potřeby stížnosti Krajskému úřadu Ústeckého kraje, whistleblowingu na
            Ministerstvo vnitra a Ministerstvo financí, podkladů pro trestní oznámení a pro informování veřejnosti.
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">Obsah spisu</h2>
        <nav className="grid md:grid-cols-2 gap-4">
          {sections.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="flex items-start gap-4 p-4 border border-gray-200 bg-white hover:border-accent-blue hover:shadow-sm transition group"
            >
              <span className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-accent-blue-bg text-accent-blue font-mono font-semibold rounded">
                {s.count}
              </span>
              <div>
                <h3 className="font-medium text-neutral-900 group-hover:text-accent-blue">{s.label}</h3>
                <p className="text-sm text-neutral-500 mt-1">{s.desc}</p>
              </div>
            </Link>
          ))}
        </nav>
      </section>

      <section className="border-t-2 border-neutral-200 pt-8">
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">Právní upozornění</h2>
        <div className="bg-accent-red-bg border-l-4 border-accent-red p-4 rounded-r">
          <p className="text-sm text-neutral-700 leading-relaxed">
            Tento web prezentuje právní pozici spolku Tělovýchovná jednota Krupka z.s.
            Uvedené informace nejsou pravomocným soudním rozhodnutím. Všechny zúčastněné osoby mají právo
            na odlišný právní názor. Platí presumpce neviny.
          </p>
        </div>
      </section>
    </div>
  );
}
