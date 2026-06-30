import type { ContentSection, ContentTable } from "@/lib/content";

export function PageHeader({
  title,
  subtitle,
  label = "Důkazní spis",
}: {
  title: string;
  subtitle?: string;
  label?: string;
}) {
  return (
    <header className="mb-8 border-b-4 border-blue-200 pb-6">
      <p className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-2">{label}</p>
      <h1 className="text-2xl md:text-4xl font-black text-slate-900 leading-tight">{title}</h1>
      {subtitle && <p className="mt-3 text-slate-600 leading-relaxed max-w-3xl font-medium">{subtitle}</p>}
    </header>
  );
}

export function DataTable({ headers, rows }: ContentTable) {
  return (
    <div className="overflow-x-auto border-2 border-blue-200 my-6 shadow-lg rounded-xl">
      <table className="min-w-full text-sm">
        <thead className="bg-blue-600 text-white">
          <tr>
            {headers.map((header, i) => (
              <th
                key={i}
                className="text-left px-4 py-3 font-bold whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white">
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-blue-50">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="px-4 py-3 text-slate-700 align-top whitespace-normal"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AmountBadge({ text }: { text: string }) {
  const match = text.match(/(\d[\d\s,]*\s*Kč)/);
  if (!match) return <>{text}</>;
  const parts = text.split(match[0]);
  return (
    <>
      {parts[0]}
      <span className="inline-block bg-amber-100 text-amber-800 border-2 border-amber-300 px-2 py-0.5 rounded-lg font-bold text-sm">
        {match[0]}
      </span>
      {parts[1]}
    </>
  );
}

function ParagraphBadge({ text }: { text: string }) {
  const matches = text.match(/(§\s*\d+(?:\s*odst\.\s*\d+)?(?:\s*TZ)?)/g) || [];
  if (matches.length === 0) return <>{text}</>;
  let result: React.ReactNode[] = [text];
  matches.forEach((match) => {
    const newResult: React.ReactNode[] = [];
    result.forEach((node) => {
      if (typeof node === "string") {
        const parts = node.split(match);
        parts.forEach((part, idx) => {
          newResult.push(part);
          if (idx < parts.length - 1) {
            newResult.push(
              <span
                key={`${match}-${idx}`}
                className="inline-block bg-blue-100 text-blue-800 border border-blue-300 px-1.5 py-0.5 rounded font-bold text-sm"
              >
                {match}
              </span>
            );
          }
        });
      } else {
        newResult.push(node);
      }
    });
    result = newResult;
  });
  return <>{result}</>;
}

function EvidenceHeading({ text }: { text: string }) {
  const match = text.match(/^(Důkaz č\.\s*\d+[^–]*)(?:\s*–\s*(.*))?$/);
  if (!match) return <>{text}</>;
  return (
    <span className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center px-3 py-1 rounded-lg bg-blue-600 text-white font-bold text-sm shadow">
        🔍 {match[1].trim()}
      </span>
      {match[2] && <span className="text-slate-900 font-bold text-lg">{match[2].trim()}</span>}
    </span>
  );
}

function KeyPoint({ text }: { text: string }) {
  return (
    <div className="my-4 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg shadow-sm">
      <p className="text-slate-800 font-bold leading-relaxed">
        <span className="text-green-600 mr-2 text-lg">✓</span>
        <AmountBadge text={text} />
      </p>
    </div>
  );
}

function DocumentReference({ text }: { text: string }) {
  return (
    <div className="my-4 p-4 bg-blue-50 border-2 border-blue-200 rounded-lg flex items-start gap-3 shadow-sm">
      <span className="font-bold text-xs text-blue-700 mt-1">📄 DOK</span>
      <p className="text-slate-700 leading-relaxed text-sm font-medium">
        <ParagraphBadge text={text} />
      </p>
    </div>
  );
}

function renderParagraph(item: string, i: number) {
  if (/^Důkaz č\.\s*\d+/.test(item)) {
    return (
      <p key={i} className="text-lg font-bold text-slate-900 my-5">
        <EvidenceHeading text={item} />
      </p>
    );
  }

  if (/^(Screenshot|PDF|Otevřít|Dopis|Zápis|Usnesení|E-mail|Volební program|Dohoda)/i.test(item)) {
    return <DocumentReference key={i} text={item} />;
  }

  if (
    item.length < 120 &&
    !item.endsWith(".") &&
    !item.endsWith("?") &&
    !item.endsWith(")") &&
    (item.includes("prokázán") || item.includes("prokazuje") || item.includes("přímý důkaz") || item.includes("klíčový") || item.includes("závěr") || item.includes("souhrn") || item.includes("CELKEM") || item.includes("SKUTEČNOST"))
  ) {
    return <KeyPoint key={i} text={item} />;
  }

  return (
    <p key={i} className="text-slate-700 leading-relaxed my-3">
      <ParagraphBadge text={item} />
    </p>
  );
}

function renderContent(items: string[]) {
  const elements: React.ReactNode[] = [];
  let currentList: string[] = [];

  const flushList = () => {
    if (currentList.length === 0) return;
    elements.push(
      <ul
        key={`list-${elements.length}`}
        className="list-disc pl-5 space-y-2 my-4 text-slate-700 bg-white border-2 border-slate-200 rounded-xl p-4 shadow-sm"
      >
        {currentList.map((item, i) => (
          <li key={i} className="font-medium">
            <ParagraphBadge text={item.replace(/^[-*•]\s+/, "")} />
          </li>
        ))}
      </ul>
    );
    currentList = [];
  };

  items.forEach((item, i) => {
    if (/^[-*•]\s+/.test(item)) {
      currentList.push(item);
    } else {
      flushList();
      elements.push(renderParagraph(item, i));
    }
  });
  flushList();

  return elements;
}

export function ContentSection({
  section,
  level = 2,
}: {
  section: ContentSection;
  level?: 2 | 3 | 4;
}) {
  const HeadingTag = `h${level}` as "h2" | "h3" | "h4";
  const nextLevel = level < 4 ? ((level + 1) as 2 | 3 | 4) : 4;

  const headingClasses = {
    h2: "text-xl md:text-2xl font-black text-blue-900 mt-12 mb-4 pb-2 border-b-2 border-blue-200",
    h3: "text-lg md:text-xl font-bold text-slate-900 mt-8 mb-3 flex items-center gap-2",
    h4: "text-base md:text-lg font-bold text-slate-800 mt-6 mb-2",
  };

  return (
    <section className="mb-8">
      {section.heading && (
        <HeadingTag className={headingClasses[HeadingTag]}>
          {section.heading}
        </HeadingTag>
      )}
      {section.subheading && (
        <p className="text-slate-600 mb-4 leading-relaxed italic font-medium">{section.subheading}</p>
      )}
      {section.content && renderContent(section.content)}
      {section.table && <DataTable {...section.table} />}
      {section.subsections &&
        section.subsections.map((subsection) => (
          <ContentSection key={subsection.id} section={subsection} level={nextLevel} />
        ))}
    </section>
  );
}
