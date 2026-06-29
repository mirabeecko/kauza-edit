import Link from "next/link";
import { manusContent } from "@/lib/content";
import { PageHeader } from "@/components/Dossier";

export default function Home() {
  const { header } = manusContent;

  const sections = [
    { href: "/dukazni-spis", label: "Důkazní spis", desc: "Přehled kauzy a identifikace poškozeného subjektu" },
    { href: "/aktéri", label: "Aktéři", desc: "Osoby a subjekty zapojené do kauzy" },
    { href: "/trestne-ciny", label: "Trestné činy", desc: "Právní kvalifikace podle trestního zákoníku" },
    { href: "/dukazy", label: "Důkazy", desc: "Přehled důkazních materiálů" },
    { href: "/zanalyza", label: "Analýza", desc: "Právní a kontextová analýza" },
    { href: "/zavěry", label: "Závěry", desc: "Závěry a požadavky" },
    { href: "/prilohy", label: "Přílohy", desc: "Dokumenty a přílohy" },
    { href: "/historie-zmen", label: "Historie změn", desc: "Historie verzí tohoto spisu" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <PageHeader
        title={header.case_title}
        label="Veřejný důkazní spis"
      />

      <div className="font-mono text-sm text-neutral-600 space-y-1 mb-10">
        <p>{header.ico}</p>
        <p>{header.address}</p>
        <p>{header.processed_date}</p>
        <p>{header.author}</p>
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
              className="block p-4 border border-gray-200 bg-white hover:border-accent-blue transition group"
            >
              <h3 className="font-medium text-neutral-900 group-hover:text-accent-blue">{s.label}</h3>
              <p className="text-sm text-neutral-500 mt-1">{s.desc}</p>
            </Link>
          ))}
        </nav>
      </section>

      <section className="border-t border-gray-200 pt-8">
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">Klíčová metadata</h2>
        <dl className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="border border-gray-200 p-3">
            <dt className="font-mono text-neutral-500 text-xs uppercase">Poškozený subjekt</dt>
            <dd className="mt-1 text-neutral-900">Tělovýchovná jednota Krupka z.s.</dd>
          </div>
          <div className="border border-gray-200 p-3">
            <dt className="font-mono text-neutral-500 text-xs uppercase">IČO</dt>
            <dd className="mt-1 font-mono text-neutral-900">46070516</dd>
          </div>
          <div className="border border-gray-200 p-3">
            <dt className="font-mono text-neutral-500 text-xs uppercase">Sídlo</dt>
            <dd className="mt-1 text-neutral-900">Husitská 191/8, 417 41 Krupka</dd>
          </div>
          <div className="border border-gray-200 p-3">
            <dt className="font-mono text-neutral-500 text-xs uppercase">Areál</dt>
            <dd className="mt-1 text-neutral-900">SKI areál Komáří vížka, Horní Krupka</dd>
          </div>
          <div className="border border-gray-200 p-3">
            <dt className="font-mono text-neutral-500 text-xs uppercase">Předseda</dt>
            <dd className="mt-1 text-neutral-900">Miroslav Brožek</dd>
          </div>
          <div className="border border-gray-200 p-3">
            <dt className="font-mono text-neutral-500 text-xs uppercase">Prokázaná škoda (bez T-Mobile)</dt>
            <dd className="mt-1 font-mono text-neutral-900">2 045 635 Kč</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
