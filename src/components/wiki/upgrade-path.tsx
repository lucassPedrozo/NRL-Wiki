import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import type { UpgradeCost, UpgradeStep } from "@/types/wiki";
import { Pending } from "./pending";
import { RarityBadge } from "./rarity";

function Cost({ cost, cardName }: { cost: UpgradeCost; cardName: string }) {
  if (cost.kind === "carta") {
    return (
      <span className="inline-flex flex-wrap items-center gap-1.5">
        <span className="tabular-nums">{cost.quantity}×</span>
        <span>{cardName}</span>
        {cost.rank ? (
          <RarityBadge stars={cost.rank.stars} plus={cost.rank.plus} />
        ) : (
          <span className="text-muted-foreground">(cópia)</span>
        )}
      </span>
    );
  }
  const href =
    cost.kind === "material"
      ? cost.cardSlug && `/cartas/${cost.cardSlug}/`
      : cost.itemSlug && `/itens/${cost.itemSlug}/`;
  const name = href ? (
    <Link href={href} className="text-primary hover:underline">
      {cost.name}
    </Link>
  ) : (
    <span>{cost.name}</span>
  );
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      {cost.quantity !== undefined ? (
        <span className="tabular-nums">{cost.quantity.toLocaleString("pt-BR")}×</span>
      ) : null}
      {name}
      {cost.kind === "material" && <span className="text-muted-foreground">(carta de material)</span>}
      {cost.quantity === undefined && (
        <>
          <span className="text-muted-foreground">quantidade</span> <Pending />
        </>
      )}
    </span>
  );
}

/**
 * Passos de melhoria de estrela. Com `cardName`, os custos em cartas citam a própria carta;
 * sem ele (no guia), aparecem como "carta igual".
 */
export function UpgradePath({
  steps,
  cardName = "carta igual",
}: {
  steps: UpgradeStep[];
  cardName?: string;
}) {
  if (steps.length === 0) {
    return <p className="text-muted-foreground">Esta carta não tem passos de evolução registrados.</p>;
  }

  return (
    <ol className="list-none divide-y divide-border border-y border-border pl-0">
      {steps.map((step) => (
        <li
          key={`${step.from.stars}-${step.from.plus ?? 0}`}
          className="mt-0 grid items-center gap-x-6 gap-y-2 py-2.5 sm:grid-cols-[11rem_minmax(0,1fr)]"
        >
          <p className="flex items-center gap-1.5">
            <RarityBadge stars={step.from.stars} plus={step.from.plus} />
            <ArrowRight aria-hidden className="size-3.5 text-muted-foreground" />
            <span className="sr-only">para</span>
            <RarityBadge stars={step.to.stars} plus={step.to.plus} />
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {step.costs.map((cost, index) => (
              <Fragment key={index}>
                <Cost cost={cost} cardName={cardName} />
              </Fragment>
            ))}
          </p>
        </li>
      ))}
    </ol>
  );
}
