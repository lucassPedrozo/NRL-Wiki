import Link from "next/link";
import { Callout } from "./callout";

/** Regra do bônus de set, repetida nas páginas de equipamento e de set. */
export function SetRule({ compact = false }: { compact?: boolean }) {
  return (
    <Callout title="Regra do bônus de set">
      <p>
        Com as 3 peças equipadas, todas da mesma raridade, a carta ganha o próprio{" "}
        <strong className="font-semibold text-foreground">Adicional do Conjunto</strong>, além dos status de
        cada peça. O valor não é do set: cada carta tem o seu, liberado a partir de 5★+1 e mostrado na página
        dela.
      </p>
      {compact && (
        <Link href="/equipamentos/sets/" className="mt-1 inline-block hover:underline">
          Ver sets de equipamento
        </Link>
      )}
    </Callout>
  );
}
