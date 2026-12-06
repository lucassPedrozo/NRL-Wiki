import {
  BookA,
  BookOpen,
  Boxes,
  CalendarDays,
  CircleHelp,
  CodeXml,
  ExternalLink,
  Gem,
  HeartPulse,
  House,
  Layers,
  LayoutGrid,
  type LucideIcon,
  Package,
  Rabbit,
  Scale,
  Shield,
  Shuffle,
  PawPrint,
  Swords,
  Ticket,
  TrendingUp,
} from "lucide-react";

/**
 * Ícone de cada seção da wiki. As chaves são texto para poderem atravessar a fronteira
 * entre componentes de servidor e de cliente (componentes React não são serializáveis).
 */
export const ICONS = {
  inicio: House,
  cartas: Layers,
  equipamentos: Swords,
  sets: Boxes,
  bijuus: PawPrint,
  runas: Gem,
  itens: Package,
  pets: Rabbit,
  guias: BookOpen,
  "melhoria-de-cartas": TrendingUp,
  "formacao-e-combate": LayoutGrid,
  eventos: CalendarDays,
  codigos: Ticket,
  "a-confirmar": CircleHelp,
  glossario: BookA,
  externo: ExternalLink,
  autor: CodeXml,
  "classe-ataque": Swords,
  "classe-defesa": Shield,
  "classe-cura": HeartPulse,
  "classe-equilibrio": Scale,
  "classe-hibrido": Shuffle,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof ICONS;

export function iconFor(key: string): LucideIcon {
  return key in ICONS ? ICONS[key as IconKey] : BookOpen;
}
