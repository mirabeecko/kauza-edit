import Link from "next/link";
import { manusContent } from "@/lib/content";

interface SectionCardProps {
  href: string;
  label: string;
  desc: string;
  count: string;
  color: "blue" | "red" | "green" | "amber" | "purple" | "slate" | "cyan" | "orange";
  icon: string;
}

function SectionCard({ href, label, desc, count, color, icon }: SectionCardProps) {
  const colors = {
    blue: "from-blue-500 to-blue-600 border-blue-300",
    red: "from-red-500 to-red-600 border-red-300",
    green: "from-green-500 to-green-600 border-green-300",
    amber: "from-amber-500 to-amber-600 border-amber-300",
    purple: "from-purple-500 to-purple-600 border-purple-300",
    slate: "from-slate-500 to-slate-600 border-slate-300",
    cyan: "from-cyan-500 to-cyan-600 border-cyan-300",
    orange: "from-orange-500 to-orange-600 border-orange-300",
  };

  return (
    <Link href={href}>
      <div className={`bg-gradient-to-br ${colors[color]} rounded-2xl p-5 md:p-6 text-white shadow-lg hover:shadow-xl hover:scale-105 transition h-full border-2`}>
        <div className="flex items-start justify-between mb-3">
          <span className="text-3xl md:text-4xl">{icon}</span>
          <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-bold">{count}</span>
        </div>
        <h3 className="text-xl md:text-2xl font-black mb-2">{label}</h3>
        <p className="text-sm md:text-base text-white/90">{desc}</p>
      </div>
    </Link>
  );
}

export default function Home() {
  const { header } = manusContent;

  const sections: SectionCardProps[] = [
    { href: "/dukazni-spis", label: "Důkazní spis", desc: "Přehled kauzy a identifikace poškozeného subjektu", count: "10+", color: "blue", icon: "📁" },
    { href: "/aktéri", label: "Aktéři", desc: "Osoby a subjekty zapojené do kauzy", count: "12", color: "purple", icon: "👥" },
    { href: "/trestne-ciny", label: "Trestné činy", desc: "Právní kvalifikace podle trestního zákoníku", count: "7", color: "red", icon: "⚖️" },
    { href: "/dukazy", label: "Důkazy", desc: "Přehled důkazních materiálů", count: "10", color: "green", icon: "🔍" },
    { href: "/zanalyza", label: "Analýza", desc: "Právní a kontextová analýza", count: "6", color: "cyan", icon: "📊" },
    { href: "/zavěry", label: "Závěry", desc: "Závěry a požadavky", count: "2", color: "amber", icon: "✅" },
    { href: "/prilohy", label: "Přílohy", desc: "Dokumenty a přílohy", count: "20+", color: "slate", icon: "📎" },
    { href: "/historie-zmen", label: "Historie změn", desc: "Historie verzí tohoto spisu", count: "3", color: "orange", icon: "📋" },
  ];

  return (
    <div className="overflow-y-auto">
      {/* Hero sekce */}
      <div className="min-h-[60vh] flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-12 md:py-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzFmMjkzNyIgc3Ryb2tlLW9wYWNpdHk9Ii4xIi8+PC9nPjwvc3ZnPg==')] opacity-10"></div>
        <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-block px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-full mb-6">
            🚨 AKTIVNÍ KAUZA
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
            Kauza <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">{header.case_title.replace("Kauza ", "")}</span>
          </h1>
          <p className="text-lg md:text-2xl text-blue-200 mb-8">
            2 045 635 Kč prokázané škody<br className="md:hidden" />
            <span className="hidden md:inline"> • </span>3+ roky trvání<br className="md:hidden" />
            <span className="hidden md:inline"> • </span>Veřejný důkazní spis
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/dukazni-spis" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold text-lg transition transform hover:scale-105 shadow-2xl">
              ⚡ Začít zde
            </Link>
            <Link href="/dukazy" className="px-8 py-4 bg-white/10 hover:bg-white/20 rounded-xl font-bold text-lg transition backdrop-blur">
              🔍 Důkazy
            </Link>
          </div>
        </div>
      </div>

      {/* Prostá fakta */}
      <div className="py-12 md:py-16 bg-gradient-to-br from-slate-100 to-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-black text-center mb-10 text-slate-900">
            📋 Základní informace
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-green-300">
              <h3 className="text-xl md:text-2xl font-black mb-4 text-green-700 flex items-center gap-2">
                <span>✅</span>
                <span>Poškozený subjekt</span>
              </h3>
              <ul className="space-y-3 text-slate-700 font-medium">
                <li className="flex items-start gap-2"><span className="text-green-600">✓</span> Tělovýchovná jednota Krupka z.s.</li>
                <li className="flex items-start gap-2"><span className="text-green-600">✓</span> IČO: 46070516</li>
                <li className="flex items-start gap-2"><span className="text-green-600">✓</span> Husitská 191/8, 417 41 Krupka</li>
                <li className="flex items-start gap-2"><span className="text-green-600">✓</span> Areál: SKI areál Komáří vížka</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-red-300">
              <h3 className="text-xl md:text-2xl font-black mb-4 text-red-700 flex items-center gap-2">
                <span>⚠️</span>
                <span>Klíčová čísla</span>
              </h3>
              <ul className="space-y-3 text-slate-700 font-medium">
                <li className="flex items-start gap-2"><span className="text-red-600">✗</span> Prokázaná škoda: <strong className="text-red-700">2 045 635 Kč</strong></li>
                <li className="flex items-start gap-2"><span className="text-red-600">✗</span> Trvání kauzy: <strong>3+ roky</strong></li>
                <li className="flex items-start gap-2"><span className="text-red-600">✗</span> Počet aktérů: <strong>12</strong></li>
                <li className="flex items-start gap-2"><span className="text-red-600">✗</span> Trestně stíhaní: <strong>0</strong></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Obsah spisu */}
      <div className="py-12 md:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-black text-center mb-10 text-slate-900">
            📁 Obsah spisu
          </h2>
          <nav className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {sections.map((s) => (
              <SectionCard key={s.href} {...s} />
            ))}
          </nav>
        </div>
      </div>

      {/* Právní upozornění */}
      <div className="py-12 md:py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-6 md:p-8 shadow-lg">
            <h2 className="text-xl md:text-2xl font-black text-red-800 mb-4 flex items-center gap-2">
              <span>⚖️</span>
              <span>Právní upozornění</span>
            </h2>
            <p className="text-slate-700 leading-relaxed font-medium">
              Tento web prezentuje právní pozici spolku Tělovýchovná jednota Krupka z.s.
              Uvedené informace nejsou pravomocným soudním rozhodnutím. Všechny zúčastněné osoby mají právo
              na odlišný právní názor. Platí presumpce neviny.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
