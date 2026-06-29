import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-neutral-50 border-t border-gray-200 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4">
        <div className="border border-gray-200 p-4 mb-6 bg-white">
          <p className="text-sm text-neutral-600 leading-relaxed">
            <strong>Právní upozornění:</strong> Tento web prezentuje právní pozici spolku Tělovýchovná jednota Krupka z.s.
            Uvedené informace nejsou pravomocným soudním rozhodnutím. Všechny zúčastněné osoby mají právo na odlišný právní názor. Platí presumpce neviny.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-sm text-neutral-500">
          <div>
            <p>Tělovýchovná jednota Krupka z.s. · IČO 46070516</p>
            <p className="mt-1 font-mono text-xs">Husitská 191/8, 417 41 Krupka</p>
          </div>
          <div className="flex gap-4">
            <Link href="/metodika" className="hover:text-accent-blue transition">
              Metodika
            </Link>
            <Link href="/pravni-ramec" className="hover:text-accent-blue transition">
              Právní rámec
            </Link>
            <Link href="/historie-zmen" className="hover:text-accent-blue transition">
              Historie změn
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
