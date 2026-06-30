'use client';

import Link from "next/link";
import { useState } from "react";

interface HeaderProps {
  onMenuToggle?: () => void;
}

export default function Header({ onMenuToggle }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/dukazni-spis", label: "Spis" },
    { href: "/aktéri", label: "Aktéři" },
    { href: "/trestne-ciny", label: "Trestné činy" },
    { href: "/dukazy", label: "Důkazy" },
    { href: "/zanalyza", label: "Analýza" },
    { href: "/zavěry", label: "Závěry" },
  ];

  return (
    <header className="bg-slate-900 text-white border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={onMenuToggle}
              className="lg:hidden p-2 hover:bg-slate-800 rounded transition"
              aria-label="Otevřít menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <Link href="/" className="text-lg md:text-xl font-bold hover:text-blue-400 transition">
              🚨 Kauza Tělovýchovná jednota Krupka z.s.
            </Link>

            <span className="hidden sm:inline-flex items-center px-2 py-1 rounded text-xs font-semibold bg-red-700 text-red-100">
              AKTIVNÍ
            </span>
          </div>

          <nav className="hidden md:flex space-x-6 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-blue-400 transition font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-2">
            <Link
              href="/historie-zmen"
              className="hidden sm:inline-block px-3 py-1.5 text-xs bg-blue-600 hover:bg-blue-700 rounded transition font-semibold"
            >
              📋 Historie
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-slate-800 rounded transition"
              aria-label="Mobilní menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-slate-700 pt-4">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 hover:bg-slate-800 rounded transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/historie-zmen"
                className="px-3 py-2 hover:bg-slate-800 rounded transition text-slate-300"
                onClick={() => setMobileMenuOpen(false)}
              >
                📋 Historie změn
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
