import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Topbar } from "@/components/layout/topbar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Pending } from "@/components/wiki/pending";
import { RarityBadge } from "@/components/wiki/rarity";
import { Section } from "@/components/wiki/section";
import { formatNumber } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { getItems, getPetPromotion, getPets } from "@/lib/repository";

export const metadata = pageMetadata({
  title: "Pets",
  description:
    "Pets de batalha de Ninja Return Legends: descrição, velocidade, origem e a tabela de promoção.",
  path: "/pets/",
});

const percent = (value: number) => `${formatNumber(Math.round(value * 1000) / 10)}%`;

export default async function PetsPage() {
  const [pets, promotion, items] = await Promise.all([getPets(), getPetPromotion(), getItems()]);
  const stone = items.find((item) => item.slug === promotion.stoneItemSlug);

  return (
    <>
      <Topbar items={[{ title: "Pets" }]} />
      <PageHeader
        title="Pets"
        icon="pets"
        kind="Catálogo"
        lede="Os pets de batalha do catálogo do jogo, com a descrição, a faixa de velocidade e a origem de cada um. Mais abaixo, a tabela de promoção, igual para todos."
      />

      <Section
        title="Pets de batalha"
        description="As artes vêm dos arquivos do jogo e foram ligadas a cada pet comparando o desenho com o nome; a conferência na tela de pets do jogo está a confirmar."
        hint="pet"
      >
        <Table aria-label="Pets de batalha">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Pet</TableHead>
              <TableHead>Raridade</TableHead>
              <TableHead data-numeric>Velocidade</TableHead>
              <TableHead data-numeric>Bônus inicial</TableHead>
              <TableHead>Onde obter</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pets.map((pet) => (
              <TableRow key={pet.slug}>
                <TableCell>
                  <Link
                    href={`/pets/${pet.slug}/`}
                    className="flex items-center gap-3 font-medium whitespace-nowrap hover:text-primary hover:underline"
                  >
                    {pet.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={pet.image.src}
                        width={32}
                        height={32}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="size-8 shrink-0 rounded-sm object-contain"
                      />
                    ) : (
                      <span className="size-8 shrink-0 rounded-sm bg-muted" aria-hidden />
                    )}
                    {pet.name}
                  </Link>
                </TableCell>
                <TableCell>
                  <RarityBadge stars={pet.stars} />
                </TableCell>
                <TableCell data-numeric className="whitespace-nowrap">
                  {formatNumber(pet.speed.min)} a {formatNumber(pet.speed.max)}
                </TableCell>
                <TableCell data-numeric>{formatNumber(pet.speed.initialBonus)}</TableCell>
                <TableCell className="text-muted-foreground">{pet.source ?? <Pending />}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
          “Velocidade” é a faixa mínima e máxima do catálogo; “Bônus inicial” é o campo initialSpeedBonus.
          Como a faixa e o bônus inicial atuam na batalha ainda está{" "}
          <Link href="/a-confirmar/" className="text-primary hover:underline">
            a confirmar
          </Link>
          .
        </p>
      </Section>

      <Section
        title="Promoção"
        id="promocao"
        hint="promocao"
        description={`Cada nível pede uma velocidade mínima e Pedras de promoção. A promoção exige o pet em ${promotion.requiredStars}★.`}
      >
        <Table aria-label="Níveis de promoção dos pets">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Nível</TableHead>
              <TableHead data-numeric>Velocidade exigida</TableHead>
              <TableHead data-numeric>Pedras</TableHead>
              <TableHead data-numeric>Redução de dano</TableHead>
              <TableHead data-numeric>Precisão</TableHead>
              <TableHead data-numeric>Durabilidade</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {promotion.levels.map((level) => (
              <TableRow key={level.level}>
                <TableCell className="font-medium tabular-nums">Nv. {level.level}</TableCell>
                <TableCell data-numeric>{formatNumber(level.requiredSpeed)}</TableCell>
                <TableCell data-numeric>{formatNumber(level.cost)}</TableCell>
                <TableCell data-numeric>
                  {level.damageReduction ? `+${percent(level.damageReduction)}` : "—"}
                </TableCell>
                <TableCell data-numeric>{level.precision ? `+${percent(level.precision)}` : "—"}</TableCell>
                <TableCell data-numeric>{level.durability ? `+${percent(level.durability)}` : "—"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <p className="mt-3 max-w-[68ch] text-sm text-muted-foreground">
          Pedras: quantidade de{" "}
          {stone ? (
            <Link href={`/itens/${stone.slug}/`} className="text-primary hover:underline">
              {stone.name}
            </Link>
          ) : (
            "Pedras de promoção"
          )}{" "}
          em cada nível. Pelo catálogo, a redução de dano chega no máximo a{" "}
          {percent(promotion.maxDamageReduction)} e os bônus, a {percent(promotion.maxBuff)}. Se os bônus de
          cada nível se somam aos anteriores, o catálogo não diz: <Pending />
        </p>
      </Section>
    </>
  );
}
