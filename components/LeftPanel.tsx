'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

interface LeftPanelProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function LeftPanel({ isOpen = false, onClose }: LeftPanelProps) {
  const pathname = usePathname();

  const sections = [
    { id: "dukazni-spis", label: "Důkazní spis", icon: "📁", href: "/dukazni-spis" },
    { id: "aktéri", label: "Aktéři", icon: "👥", href: "/aktéri" },
    { id: "trestne-ciny", label: "Trestné činy", icon: "⚖️", href: "/trestne-ciny" },
    { id: "dukazy", label: "Důkazy", icon: "🔍", href: "/dukazy" },
    { id: "zanalyza", label: "Analýza", icon: "📊", href: "/zanalyza" },
    { id: "zavěry", label: "Závěry", icon: "✅", href: "/zavěry" },
    { id: "prilohy", label: "Přílohy", icon: "📎", href: "/prilohy" },
    { id: "historie-zmen", label: "Historie změn", icon: "📋", href: "/historie-zmen" },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-slate-50 border-r border-slate-200 h-full overflow-y-auto
          transform transition-transform duration-300 ease-in-out
          lg:transform-none
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="p-4">
          <div className="lg:hidden flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-slate-600 uppercase">
              Navigace
            </h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-200 rounded transition"
              aria-label="Zavřít menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <h3 className="hidden lg:block text-sm font-semibold text-slate-600 uppercase mb-4">
            Sekce spisu
          </h3>

          <nav className="space-y-1">
            {sections.map((section) => {
              const active =
                pathname === section.href || pathname.startsWith(`${section.href}/`);
              return (
                <Link
                  key={section.id}
                  href={section.href}
                  onClick={onClose}
                  className={`
                    flex items-center space-x-3 px-3 py-2 rounded-lg transition
                    ${active
                      ? "bg-blue-100 text-blue-900 font-bold"
                      : "text-slate-700 hover:bg-slate-100 hover:text-blue-700"
                    }
                  `}
                >
                  <span className="text-lg">{section.icon}</span>
                  <span>{section.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-slate-600 uppercase mb-4">
              Rychlý přístup
            </h3>
            <div className="space-y-2 text-sm">
              <Link
                href="/dukazni-spis"
                className="block text-slate-600 hover:text-blue-600"
                onClick={onClose}
              >
                → Přehled kauzy (5 min)
              </Link>
              <Link
                href="/zanalyza"
                className="block text-slate-600 hover:text-blue-600"
                onClick={onClose}
              >
                → Právní analýza
              </Link>
              <Link
                href="/zavěry"
                className="block text-slate-600 hover:text-blue-600"
                onClick={onClose}
              >
                → Závěry a požadavky
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
