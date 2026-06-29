'use client';

import Link from "next/link";

interface HeaderProps {
  onMenuToggle?: () => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header className="bg-white text-neutral-900 border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={onMenuToggle}
              className="lg:hidden p-2 hover:bg-gray-100 transition"
              aria-label="Otevřít menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <Link href="/" className="text-lg md:text-xl font-semibold hover:text-accent-blue transition">
              Důkazní spis TJ Krupka
            </Link>
          </div>

          <nav className="hidden md:flex space-x-6 text-sm">
            <Link href="/dukazni-spis" className="text-neutral-700 hover:text-accent-blue transition">
              Spis
            </Link>
            <Link href="/aktéri" className="text-neutral-700 hover:text-accent-blue transition">
              Aktéři
            </Link>
            <Link href="/trestne-ciny" className="text-neutral-700 hover:text-accent-blue transition">
              Trestné činy
            </Link>
            <Link href="/dukazy" className="text-neutral-700 hover:text-accent-blue transition">
              Důkazy
            </Link>
            <Link href="/zanalyza" className="text-neutral-700 hover:text-accent-blue transition">
              Analýza
            </Link>
            <Link href="/zavěry" className="text-neutral-700 hover:text-accent-blue transition">
              Závěry
            </Link>
            <Link href="/historie-zmen" className="text-neutral-700 hover:text-accent-blue transition">
              Historie
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
