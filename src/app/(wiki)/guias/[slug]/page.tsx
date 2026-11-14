import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { Toc } from "@/components/layout/toc";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { getGuideBySlug, getGuides } from "@/lib/repository";
import { getGuideBody, getGuideToc } from "@/lib/repository/guide-content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const guides = await getGuides();
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props) {
  const guide = await getGuideBySlug((await params).slug);
  if (!guide) return {};
  return pageMetadata({ title: guide.title, description: guide.summary, path: `/guias/${guide.slug}/` });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const [guide, Body, toc, guides] = await Promise.all([
    getGuideBySlug(slug),
    getGuideBody(slug),
    getGuideToc(slug),
    getGuides(),
  ]);
  if (!guide || !Body) notFound();
  const index = guides.findIndex((item) => item.slug === slug);
  const neighbors = [
    { label: "Guia anterior", guide: guides[index - 1], align: "start" },
    { label: "Próximo guia", guide: guides[index + 1], align: "end" },
  ] as const;

  return (
    <>
      <Topbar items={[{ title: "Guias", href: "/guias/" }, { title: guide.title }]} />
      <div className="flex gap-10">
        <article className="min-w-0 flex-1">
          <PageHeader
            title={guide.title}
            kind="Guia"
            icon={guide.slug}
            lede={guide.summary}
            updatedAt={guide.updatedAt}
          />
          <div className="prose-wiki">
            <Body />
          </div>
          <nav aria-label="Outros guias" className="mt-16 grid max-w-[72ch] gap-3 sm:grid-cols-2">
            {neighbors.map(({ label, guide: other, align }) =>
              other ? (
                <Link
                  key={label}
                  href={`/guias/${other.slug}/`}
                  className={cn(
                    "lift group flex flex-col gap-1 rounded-xl border border-border bg-card p-4",
                    align === "end" && "sm:col-start-2 sm:items-end sm:text-right",
                  )}
                >
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    {align === "start" && <ArrowLeft className="size-3" aria-hidden />}
                    {label}
                    {align === "end" && <ArrowRight className="size-3" aria-hidden />}
                  </span>
                  <span className="font-semibold transition-colors group-hover:text-primary">
                    {other.title}
                  </span>
                </Link>
              ) : null,
            )}
          </nav>
        </article>
        <Toc entries={toc} />
      </div>
    </>
  );
}
