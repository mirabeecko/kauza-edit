import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8 p-4 bg-slate-800 rounded-lg border border-slate-700">
          <p className="text-sm text-slate-300 leading-relaxed">
            ⚖️ <strong>Právní upozornění:</strong> Tento web prezentuje právní pozici spolku Tělovýchovná jednota Krupka z.s.
            Uvedené informace nejsou pravomocným soudním rozhodnutím. Všechny zúčastněné osoby mají právo
            na odlišný právní názor. Platí presumpce neviny.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4 text-blue-400">📁 Spis</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/dukazni-spis" className="text-slate-300 hover:text-blue-400 transition">
                  Důkazní spis
                </Link>
              </li>
              <li>
                <Link href="/aktéri" className="text-slate-300 hover:text-blue-400 transition">
                  Aktéři
                </Link>
              </li>
              <li>
                <Link href="/trestne-ciny" className="text-slate-300 hover:text-blue-400 transition">
                  Trestné činy
                </Link>
              </li>
              <li>
                <Link href="/dukazy" className="text-slate-300 hover:text-blue-400 transition">
                  Důkazy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-blue-400">📊 Analýza</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/zanalyza" className="text-slate-300 hover:text-blue-400 transition">
                  Právní a kontextová analýza
                </Link>
              </li>
              <li>
                <Link href="/zavěry" className="text-slate-300 hover:text-blue-400 transition">
                  Závěry a požadavky
                </Link>
              </li>
              <li>
                <Link href="/prilohy" className="text-slate-300 hover:text-blue-400 transition">
                  Přílohy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-blue-400">📋 Informace</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/historie-zmen" className="text-slate-300 hover:text-blue-400 transition">
                  Historie změn
                </Link>
              </li>
              <li>
                <Link href="/metodika" className="text-slate-300 hover:text-blue-400 transition">
                  Metodika
                </Link>
              </li>
              <li>
                <Link href="/pravni-ramec" className="text-slate-300 hover:text-blue-400 transition">
                  Právní rámec
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-blue-400">📇 Subjekt</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>Tělovýchovná jednota Krupka z.s.</li>
              <li>IČO: 46070516</li>
              <li>Husitská 191/8</li>
              <li>417 41 Krupka</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-6 text-sm text-slate-400 text-center md:text-left">
          <p>Veřejný důkazní spis · Informace zpracovány na základě dostupných dokumentů a právní pozice spolku.</p>
        </div>
      </div>
    </footer>
  );
}
