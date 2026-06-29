import content from "@/manus-content/content.json";

export interface ContentTable {
  headers: string[];
  rows: string[][];
}

export interface ContentSection {
  id: string;
  heading?: string;
  subheading?: string;
  content?: string[];
  table?: ContentTable;
  subsections?: ContentSection[];
}

export interface ManusContent {
  metadata: {
    title: string;
    url: string;
    source_bundle: string;
    source_texts: string;
    extracted_at: string;
    total_strings: number;
    language: string;
  };
  header: {
    site_title: string;
    badge: string;
    subtitle: string;
    case_title: string;
    ico: string;
    processed_date: string;
    address: string;
    author: string;
  };
  sections: ContentSection[];
}

export const manusContent: ManusContent = content as unknown as ManusContent;

export function getSection(id: string): ContentSection | undefined {
  return manusContent.sections.find((section) => section.id === id);
}

export function getSubsection(parentId: string, subsectionId: string): ContentSection | undefined {
  const parent = getSection(parentId);
  if (!parent?.subsections) return undefined;
  return parent.subsections.find((section) => section.id === subsectionId);
}

export const sectionIds = {
  prehled: "prehled",
  aktéria: "akteria",
  trestneCiny: "trestne-ciny",
  dukazy: "dukazy",
  analyza: "zanalyza",
  zavery: "zavery",
} as const;
