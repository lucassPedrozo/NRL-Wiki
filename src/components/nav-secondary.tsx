"use client";

import type { ComponentPropsWithoutRef } from "react";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { SectionIcon } from "@/components/wiki/section-icon";
import type { NavLink } from "@/lib/nav";

/** Links externos no rodapé da barra lateral. */
export function NavSecondary({
  items,
  ...props
}: { items: NavLink[] } & ComponentPropsWithoutRef<typeof SidebarGroup>) {
  return (
    <SidebarGroup {...props}>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => {
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild size="sm">
                  <a href={item.href} rel="noopener noreferrer" target="_blank">
                    <SectionIcon name={item.icon} />
                    <span>{item.title}</span>
                    <span className="sr-only">(abre em nova aba)</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
