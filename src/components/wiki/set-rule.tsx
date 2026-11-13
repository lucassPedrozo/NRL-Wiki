import Link from "next/link";
import { Callout } from "./callout";
import { Pending } from "./pending";

/** Regra do bônus de set, repetida nas páginas de equipamento e de set. */
export function SetRule({ compact = false }: { compact?: boolean }) {
  return (
    <Callout title="Regra do bônus de set">
      <p>
        A partir de 5★, equipar as 3 peças de um mesmo set, todas da mesma raridade, concede à carta um bônus
        adicional além dos status de cada peça. O valor numérico do bônus em cada raridade está <Pending />.
      </p>
      {compact && (
        <Link href="/equipamentos/sets/" className="mt-1 inline-block hover:underline">
          Ver sets de equipamento
        </Link>
      )}
    </Callout>
  );
}
