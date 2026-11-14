import Link from "next/link";
import { Fragment } from "react";
import { SearchDialog } from "@/components/search/search-dialog";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "./theme-toggle";

export interface Crumb {
  title: string;
  href?: string;
}

/**
 * Barra superior de cada página: abre/fecha a barra lateral, mostra a trilha de navegação
 * e reúne busca e tema. Fica fixa no topo e ocupa toda a largura da área de conteúdo.
 */
export function Topbar({ items }: { items: Crumb[] }) {
  const trail: Crumb[] = [{ title: "Início", href: "/" }, ...items];
  return (
    <header
      data-topbar
      className="sticky top-0 z-20 -mx-4 mb-8 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/80 px-4 backdrop-blur-md backdrop-saturate-150 sm:-mx-6 sm:px-6 md:rounded-t-xl lg:-mx-8 lg:px-8"
    >
      <SidebarTrigger className="-ml-1" aria-label="Abrir ou fechar a barra lateral" />
      <Separator orientation="vertical" className="mr-1 data-[orientation=vertical]:h-4" />
      <Breadcrumb aria-label="Trilha de navegação" className="min-w-0 flex-1">
        <BreadcrumbList className="flex-nowrap">
          {trail.map((crumb, index) => {
            const last = index === trail.length - 1;
            // No mobile, só a página atual e a anterior aparecem.
            const hideOnMobile = index < trail.length - 2;
            // O separador some junto com o item anterior, para a trilha não começar com ">".
            const hideSeparatorOnMobile = index - 1 < trail.length - 2;
            return (
              <Fragment key={`${crumb.title}-${index}`}>
                {index > 0 && (
                  <BreadcrumbSeparator className={hideSeparatorOnMobile ? "hidden md:block" : undefined} />
                )}
                <BreadcrumbItem className={hideOnMobile ? "hidden md:inline-flex" : "min-w-0"}>
                  {last || !crumb.href ? (
                    <BreadcrumbPage className="truncate">{crumb.title}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={crumb.href} className="truncate">
                        {crumb.title}
                      </Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              </Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
      <SearchDialog />
      <ThemeToggle />
    </header>
  );
}
