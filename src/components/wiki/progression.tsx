import { getProgression } from "@/lib/repository";
import { UpgradePath } from "./upgrade-path";

/** Progressão completa de estrelas, para uso nos guias em MDX (<Progression />). */
export async function Progression() {
  const steps = await getProgression();
  return (
    <div className="my-6 text-base">
      <UpgradePath steps={steps} />
    </div>
  );
}
