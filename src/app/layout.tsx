import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Chakra_Petch } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteFooter } from "@/components/layout/site-footer";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getNavData } from "@/lib/nav";
import { OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

/** Fonte dos títulos: traço angular que conversa com a interface do jogo. Baixada no build e servida pelo site. */
const chakra = Chakra_Petch({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-chakra",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: { type: "website", locale: "pt_BR", siteName: SITE_TITLE, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e0d0c" },
    { media: "(prefers-color-scheme: light)", color: "#efebe2" },
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const nav = await getNavData();
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${chakra.variable}`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <TooltipProvider delayDuration={0}>
            <a
              href="#conteudo"
              className="sr-only z-50 rounded-md bg-foreground px-3 py-2 text-background focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
            >
              Pular para o conteúdo
            </a>
            <SidebarProvider>
              <AppSidebar nav={nav} />
              <SidebarInset>
                <main
                  id="conteudo"
                  className="@container/main flex min-w-0 flex-1 flex-col px-4 sm:px-6 lg:px-8"
                >
                  <div className="flex-1">{children}</div>
                  <SiteFooter />
                </main>
              </SidebarInset>
            </SidebarProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
