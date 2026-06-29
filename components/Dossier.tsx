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
    <header className="mb-8 border-b border-gray-200 pb-6">
      <p className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">{label}</p>
      <h1 className="text-2xl md:text-3xl font-semibold text-neutral-900 leading-tight">{title}</h1>
      {subtitle && <p className="mt-2 text-neutral-600 leading-relaxed">{subtitle}</p>}
    </header>
  );
}

export function DataTable({ headers, rows }: ContentTable) {
  return (
    <div className="overflow-x-auto border border-gray-200 my-6">
      <table className="min-w-full text-sm">
        <thead className="bg-neutral-50 border-b border-gray-200">
          <tr>
            {headers.map((header, i) => (
              <th
                key={i}
                className="text-left px-4 py-2.5 font-medium text-neutral-900 whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-gray-100 last:border-0">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="px-4 py-2.5 text-neutral-700 align-top whitespace-normal"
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

function renderContent(items: string[]) {
  const elements: React.ReactNode[] = [];
  let currentList: string[] = [];

  const flushList = () => {
    if (currentList.length === 0) return;
    elements.push(
      <ul
        key={`list-${elements.length}`}
        className="list-disc pl-5 space-y-1 my-3 text-neutral-700"
      >
        {currentList.map((item, i) => (
          <li key={i}>{item.replace(/^[-*]\s+/, "")}</li>
        ))}
      </ul>
    );
    currentList = [];
  };

  items.forEach((item, i) => {
    if (/^[-*]\s+/.test(item)) {
      currentList.push(item);
    } else {
      flushList();
      elements.push(
        <p key={i} className="text-neutral-700 leading-relaxed my-3">
          {item}
        </p>
      );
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
    h2: "text-xl md:text-2xl font-semibold text-neutral-900 mt-10 mb-4",
    h3: "text-lg md:text-xl font-semibold text-neutral-900 mt-8 mb-3",
    h4: "text-base md:text-lg font-semibold text-neutral-900 mt-6 mb-2",
  };

  return (
    <section className="mb-6">
      {section.heading && (
        <HeadingTag className={headingClasses[HeadingTag]}>{section.heading}</HeadingTag>
      )}
      {section.subheading && (
        <p className="text-neutral-600 mb-4 leading-relaxed">{section.subheading}</p>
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
