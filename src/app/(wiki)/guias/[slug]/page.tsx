import { notFound } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { PageHeader } from "@/components/layout/page-header";
import { Toc } from "@/components/layout/toc";
import { pageMetadata } from "@/lib/metadata";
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
  const [guide, Body, toc] = await Promise.all([getGuideBySlug(slug), getGuideBody(slug), getGuideToc(slug)]);
  if (!guide || !Body) notFound();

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
        </article>
        <Toc entries={toc} />
      </div>
    </>
  );
}
