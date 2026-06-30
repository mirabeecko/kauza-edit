import type { Metadata } from "next";
import AppShell from "@/components/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Důkazní spis – Tělovýchovná jednota Krupka z.s.",
  description: "Veřejný důkazní spis kauzy Tělovýchovná jednota Krupka z.s., IČO 46070516.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body className="antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
