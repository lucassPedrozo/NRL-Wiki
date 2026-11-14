import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { Callout } from "@/components/wiki/callout";
import { RuneCostTable, RuneMatrix } from "@/components/wiki/rune-tables";
import { Section } from "@/components/wiki/section";
import { formatNumber } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getRuneCostTable, getRuneRules, getRunes } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Runas",
  description:
    "As 7 runas de Ninja Return Legends, seus valores por nível e o custo em ouro e fusões até o nível 10.",
  path: "/runas/",
});

export default async function RunesPage() {
  const [runes, rules, costs] = await Promise.all([getRunes(), getRuneRules(), getRuneCostTable()]);
  const top = costs.at(-1);

  return (
    <>
      <Topbar items={[{ title: "Runas" }]} />
      <PageHeader
        title="Runas"
        icon="runas"
        kind="Catálogo"
        lede={`O jogo tem ${runes.length} runas, uma para cada atributo. Todas começam no nível 1 e sobem até o nível ${rules.maxLevel} por fusão: ${rules.fusionInputs} runas de um nível formam 1 runa do nível seguinte.`}
      />

      <Section title="Runas e valores por nível">
        <RuneMatrix runes={runes} />
        <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
          Clique no nome de uma runa para ver os detalhes. Entre parênteses, a sigla do bônus no jogo. Números
          normais foram vistos no jogo. Valores em itálico com “≈” ainda não foram vistos naquela runa: vêm de
          outra runa com os mesmos valores, de interpolação entre níveis conhecidos ou, nos níveis 9 e 10, do
          crescimento dos níveis anteriores. Envie os valores que você conhecer para completar a tabela.
        </p>
      </Section>

      <Section title="Fusão e custo em ouro">
        <Callout title="Como as runas sobem de nível">
          <p>
            Uma runa nível 1 custa {rules.baseGoldCost} de ouro. Para formar uma runa de nível N, são fundidas{" "}
            {rules.fusionInputs} runas do nível N−1. Assim, uma runa nível {rules.maxLevel} consome{" "}
            {formatNumber(top?.baseRunes ?? 0)} runas nível 1, ou {formatNumber(top?.gold ?? 0)} de ouro.
          </p>
        </Callout>
        <div className="mt-5">
          <RuneCostTable steps={costs} shapes={rules.shapes} />
        </div>
        <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
          O ouro total considera só o preço das runas nível 1. Se a fusão cobrar ouro à parte, o custo real é
          maior; isso ainda está em confirmação.
        </p>
      </Section>
    </>
  );
}
