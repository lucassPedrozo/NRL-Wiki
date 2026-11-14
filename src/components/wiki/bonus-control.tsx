"use client";

import { useId } from "react";
import { Switch } from "@/components/ui/switch";
import { BONUS_STAGES, type BonusStage } from "@/lib/set-bonus";
import { Segmented } from "./choice-group";
import { InfoTip } from "./info-tip";

/**
 * Liga a soma do "Adicional do Conjunto" e escolhe até qual estágio somar
 * (5★+1, 5★+2, 5★+3 ou 6★, acumulando as linhas anteriores).
 */
export function BonusControl({
  enabled,
  onEnabledChange,
  stage,
  onStageChange,
}: {
  enabled: boolean;
  onEnabledChange: (value: boolean) => void;
  stage: BonusStage;
  onStageChange: (value: BonusStage) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="flex items-center gap-1">
        <label htmlFor={id} className="flex cursor-pointer items-center gap-2.5 text-sm">
          <Switch id={id} checked={enabled} onCheckedChange={onEnabledChange} />
          Somar adicional do conjunto
        </label>
        <InfoTip term="adicional-conjunto" />
      </span>
      {enabled && (
        <Segmented<BonusStage>
          className="animate-fade-in"
          label="Somar o adicional do conjunto até o estágio"
          value={stage}
          onChange={onStageChange}
          options={BONUS_STAGES}
        />
      )}
    </div>
  );
}
