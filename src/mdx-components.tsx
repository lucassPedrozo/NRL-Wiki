import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Figure } from "@/components/wiki/figure";
import { Pending } from "@/components/wiki/pending";
import { Progression } from "@/components/wiki/progression";
import { slugify } from "@/lib/slugify";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  return "";
}

/** Títulos recebem âncoras com o mesmo algoritmo usado pelo sumário (getGuideToc). */
function heading(Tag: "h2" | "h3") {
  return function Heading({ children }: { children?: ReactNode }) {
    return <Tag id={slugify(textOf(children))}>{children}</Tag>;
  };
}

function Anchor({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a href={href} rel="noopener noreferrer" {...props} />;
}

/** Tabelas de MDX rolam na horizontal sem estourar o layout no mobile. */
function Table(props: ComponentProps<"table">) {
  return (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  );
}

const components: MDXComponents = {
  h2: heading("h2"),
  h3: heading("h3"),
  a: Anchor,
  table: Table,
  Pending,
  Figure,
  Progression,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
