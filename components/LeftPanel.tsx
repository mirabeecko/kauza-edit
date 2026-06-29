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
    { id: "dukazni-spis", label: "Důkazní spis", href: "/dukazni-spis" },
    { id: "aktéri", label: "Aktéři", href: "/aktéri" },
    { id: "trestne-ciny", label: "Trestné činy", href: "/trestne-ciny" },
    { id: "dukazy", label: "Důkazy", href: "/dukazy" },
    { id: "zanalyza", label: "Analýza", href: "/zanalyza" },
    { id: "zavěry", label: "Závěry", href: "/zavěry" },
    { id: "prilohy", label: "Přílohy", href: "/prilohy" },
    { id: "historie-zmen", label: "Historie změn", href: "/historie-zmen" },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-neutral-50 border-r border-gray-200 h-full overflow-y-auto
          transform transition-transform duration-200 ease-in-out
          lg:transform-none
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="p-4">
          <div className="lg:hidden flex justify-between items-center mb-4">
            <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              Navigace
            </h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 transition"
              aria-label="Zavřít menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <h3 className="hidden lg:block text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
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
                    block px-3 py-2 text-sm transition border-l-2
                    ${active
                      ? "border-accent-blue bg-white text-neutral-900 font-medium"
                      : "border-transparent text-neutral-600 hover:text-neutral-900 hover:bg-gray-100"
                    }
                  `}
                >
                  {section.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
