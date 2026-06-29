'use client';

import { useState } from "react";
import Header from "@/components/Header";
import LeftPanel from "@/components/LeftPanel";
import Footer from "@/components/Footer";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [leftPanelOpen, setLeftPanelOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header onMenuToggle={() => setLeftPanelOpen((open) => !open)} />
      <div className="flex flex-1 overflow-hidden relative">
        <LeftPanel isOpen={leftPanelOpen} onClose={() => setLeftPanelOpen(false)} />
        <main className="flex-1 overflow-y-auto bg-white">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
