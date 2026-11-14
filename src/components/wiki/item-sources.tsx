import { CalendarDays, Map as MapIcon, ShoppingBag } from "lucide-react";
import Link from "next/link";

/**
 * Fontes gerais de itens e moedas, confirmadas para o jogo como um todo. Ainda não se sabe
 * quais itens saem de cada fonte nem em que quantidade.
 */
const SOURCES = [
  {
    icon: MapIcon,
    title: "Jornada",
    text: "Recompensas da jornada.",
  },
  {
    icon: CalendarDays,
    title: "Prêmios diários, semanais e mensais",
    text: "Recompensas que se renovam a cada dia, semana ou mês.",
  },
  {
    icon: ShoppingBag,
    title: "Compra com dinheiro real",
    text: "Itens e moedas comprados com dinheiro real.",
  },
];

export const ITEM_SOURCES_ANCHOR = "como-obter";

export function ItemSources() {
  return (
    <>
      <ul className="grid gap-3 @3xl/main:grid-cols-3">
        {SOURCES.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-3 rounded-xl border border-border bg-card p-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
              <Icon className="size-4" aria-hidden />
            </span>
            <span>
              <span className="block font-semibold">{title}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">{text}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
        Há também outras fontes. Ainda não se sabe quais itens vêm de cada fonte nem em que quantidade; essas
        taxas estão na página{" "}
        <Link href="/a-confirmar/" className="text-primary hover:underline">
          A confirmar
        </Link>
        .
      </p>
    </>
  );
}

/** Texto de "Onde obter" para itens sem fonte específica registrada. */
export function GeneralSourcesLink() {
  return (
    <Link href={`/itens/#${ITEM_SOURCES_ANCHOR}`} className="text-primary hover:underline">
      Fontes gerais
    </Link>
  );
}
