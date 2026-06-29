# Historie změn webu – Důkazní spis TJ Krupka

Tento soubor eviduje vývoj webu `kauzatjkrupka.cz` a podrobně popisuje jednotlivé verze, jejich cíl, design a obsah.

---

## Verze 0.1.0 – Počáteční interní spis

- **Období:** 2021–2024
- **Stav:** Interní dokumentace
- **Popis:**
  První zpracování materiálů ke kauze Tělovýchovná jednota Krupka z.s. Sloužilo primárně pro interní potřeby spolku: členská shromáždění, výzvy k nápravě, předžalobní komunikace a shromažďování podkladů pro právní kroky.
- **Obsah:**
  - Zápisy ze shromáždění a dohody.
  - Evidence členských příspěvků a nákladů oddílů.
  - Výzvy k předání seznamů členů a účetnictví.
  - Předžalobní výzvy a právní dopisy.
- **Forma:** Nepublicované dokumenty, tabulky a e-mailová komunikace.

---

## Verze 2024 – Marketingový prezentační web

- **Období:** 2024
- **Stav:** Nasazeno, později kritizováno za přílišný propagandistický tón
- **Popis:**
  Web byl přepracován do vizuálně výrazného marketingového stylu. Cílem bylo rychle upoutat pozornost veřejnosti a médií. Design používal barevné karty, gradienty, animace, emodži a výrazné statistiky.
- **Design:**
  - Barevné gradienty (modrá, červená, zelená, fialová, oranžová).
  - Emodži v nadpisech a navigaci.
  - Animované prvky (pulzující tlačítka, přechody).
  - Velké statistikové karty s částkami a CTA prvky.
  - Třísložkový layout: header, levý panel, hlavní obsah.
- **Struktura:**
  - Úvodní stránka s dramatickým hero blokem.
  - Sekce: Rychlý přehled, Témata, Události, Aktéři, Otázky, Pointy, Čísla, Detailní analýza, Souvislosti, Právní rámec, Metodika, ČAST, Mýty a dezinformace.
- **Problémy:**
  - Přílišný důraz na emoce a senzace místo na fakta.
  - Web působil jako propaganda či manipulace, nikoli jako objektivní zdroj.
  - Pastelové a výrazné barvy snižovaly důvěryhodnost.

---

## Verze 2026-06-29 – Dokumentární důkazní spis

- **Datum vydání:** 2026-06-29
- **Stav:** Aktuální hlavní verze
- **Cíl:**
  Přepracovat web na strohý, důvěryhodný a přehledný dokumentární web – veřejný důkazní archiv. Web má působit jako důkazní databáze, nikoli jako manipulace nebo propaganda.
- **Zdroj obsahu:**
  - `https://tjkrupka-g4sbuq89.manus.space` – aktuální verze dokumentu „Strategie zveřejnění kauzy TJ Krupka“.
  - Minifikovaný bundle: `/assets/index-CZIaikDQ.js`.
  - Obsah byl extrahován, strukturován a převeden do formátu JSON (`manus-content/content.json`).
- **Designové změny:**
  - Odstraněny všechny pastelové barvy, gradienty, emodži a animované prvky.
  - Zavedena téměř monochromatická paleta: bílá, světle šedá, středně šedá, tmavě šedá, černá.
  - Akcenty použity jen pro přehlednost: tmavě modrá (`#1e40af`) pro odkazy, tmavě červená (`#991b1b`) pro právní upozornění, tmavě zelená (`#065f46`) pouze pro ověřená fakta.
  - Použita písma Inter (text) a JetBrains Mono (metadata, kódy, citace, právní odkazy).
  - Layout zjednodušen: header, postranní navigace, čistý hlavní obsah.
  - Vizuální hierarchie pomocí ohraničení, mezer a typografie místo barevných karet.
- **Nová struktura webu:**
  1. **Důkazní spis** (`/dukazni-spis`) – přehled kauzy, účel dokumentu, identifikace poškozeného subjektu, subjekty podílející se na koordinovaném postupu, klíčová zjištění.
  2. **Aktéři a vazby** (`/aktéri`) – osoby a subjekty zapojené do kauzy, jejich role a finanční/mocenský prospěch.
  3. **Trestné činy** (`/trestne-ciny`) – přehled právní kvalifikace podle trestního zákoníku (§ 205, § 206, § 208, § 209, § 228, § 329, § 353).
  4. **Důkazy** (`/dukazy`) – 10 důkazních bloků (volební program ODS Krupka, pokus o převod majetku, podvodné shromáždění, upozornění advokáta Kučery, pinčesárna, tajná jednání s Lesy ČR, nesplněné pověření UR-899, e-mail Tučkové, T-Mobile, incident 9. 6. 2026).
  5. **Analýza** (`/zanalyza`) – chronologie, koordinační vzorec, pomluva, selektivní financování, trestní oznámení, účetnictví, právní kvalifikace, finanční přehled škod, proč o koordinaci nemůže být pochyb.
  6. **Závěry** (`/zavěry`) – požadavky spolku adresované orgánům a subjektům.
  7. **Přílohy** (`/prilohy`) – dokumenty a důkazní materiály.
  8. **Historie změn** (`/historie-zmen`) – tento přehled veřejně dostupný na webu.
- **Zachované údaje:**
  - IČO 46070516
  - Sídlo: Husitská 191/8, 417 41 Krupka
  - Areál: SKI areál Komáří vížka, Horní Krupka
  - Předseda: Miroslav Brožek
  - Prokázaná škoda: 2 045 635 Kč (bez T-Mobile)
  - Všechna jména, data, částky, paragrafy a odkazy na dokumenty.
- **Technické změny:**
  - Framework: Next.js 15 s App Router.
  - Styling: Tailwind CSS.
  - Písma: načítána přes `next/font/google`.
  - Komponenty: `AppShell`, `Header`, `LeftPanel`, `Footer`, `Dossier`.
  - Obsah: uložen v `manus-content/content.json`, generován z Manus.space zdroje.
- **Jazyk:**
  - Neutrální, nikoli senzacechtivý tón.
  - Tvrzení jsou prezentována jako právní pozice spolku s odkazem na zdroje.
  - Zdůrazněno oddělení faktů, tvrzení a právní kvalifikace.

---

## Budoucí plánované změny

- Průběžná aktualizace obsahu podle vývoje kauzy a nových dokumentů.
- Zpřístupnění příloh v plném rozlišení po ověření shody s originály.
- Možné doplnění časové osy (timeline) a vztahového grafu v dokumentárním stylu.
- Přidání vyhledávání v obsahu spisu.

---

## Poznámka k právnímu statusu

Tento web prezentuje právní pozici spolku Tělovýchovná jednota Krupka z.s. Uvedené informace nejsou pravomocným soudním rozhodnutím. Všechny zúčastněné osoby mají právo na odlišný právní názor. Platí presumpce neviny.
