"use client";

import { FileText, Download, ExternalLink } from "lucide-react";
import { useLocale } from "@/providers/locale-provider";

interface PdfResource {
  title: string;
  url: string;
  description?: string;
}

interface PdfResourceSectionProps {
  pdfs: PdfResource[];
  titleEn?: string;
  titleNe?: string;
}

export function PdfResourceSection({ pdfs, titleEn, titleNe }: PdfResourceSectionProps) {
  const { locale } = useLocale();

  if (!pdfs || pdfs.length === 0) return null;

  const title = locale === "ne" ? titleNe || "पीडीएफ स्रोतहरू" : titleEn || "PDF Resources";

  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <FileText className="h-5 w-5 text-blue-500" />
        {title}
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {pdfs.map((pdf, i) => (
          <a
            key={i}
            href={pdf.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 p-4 rounded-xl border bg-card hover:shadow-md hover:border-blue-200 dark:hover:border-blue-900 transition-all group"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/30 group-hover:bg-blue-100 dark:group-hover:bg-blue-950/50 transition-colors">
              <Download className="h-5 w-5 text-blue-600" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-medium group-hover:text-blue-600 transition-colors line-clamp-2">
                {pdf.title}
              </h3>
              {pdf.description && (
                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{pdf.description}</p>
              )}
              <div className="mt-2 flex items-center gap-1 text-[10px] text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <ExternalLink className="h-3 w-3" />
                <span>{locale === "ne" ? "डाउनलोड गर्नुहोस्" : "Download"}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
