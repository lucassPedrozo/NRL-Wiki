"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavSecondary } from "@/components/nav-secondary";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { OfficialLogo } from "@/components/wiki/official-logo";
import type { NavData } from "@/lib/nav";

/** Barra lateral da wiki, no layout "inset" do sidebar-08 do shadcn/ui. */
export function AppSidebar({ nav, ...props }: { nav: NavData } & ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="h-auto py-2">
              <Link href="/">
                <OfficialLogo size="header" />
                <span className="grid flex-1 text-left leading-tight">
                  <span className="truncate text-sm font-semibold">NRL Wiki</span>
                  <span className="truncate text-xs text-muted-foreground">Wiki da comunidade</span>
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavProjects label="Wiki" items={nav.wiki} />
        <NavMain label="Catálogo" items={nav.catalog} />
        <NavProjects label="Guias" items={nav.guides} />
        <NavSecondary items={nav.external} className="mt-auto" />
      </SidebarContent>
    </Sidebar>
  );
}
