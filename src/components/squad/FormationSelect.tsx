import { ChevronDown } from "lucide-react";
import { useSquadStore } from "../../store/useSquadStore";
import type { Formation } from "../../store/useSquadStore";

const formations: Formation[] = ["4-3-3", "4-2-1-3", "4-4-2", "3-2-4-1"];

export function FormationSelect() {
  const formation = useSquadStore((state) => state.formation);
  const setFormation = useSquadStore((state) => state.setFormation);
  return (
    <label className="formation-select">
      <span>FORMATION</span>
      <select value={formation} onChange={(event) => setFormation(event.target.value as Formation)}>
        {formations.map((item) => <option key={item}>{item}</option>)}
      </select>
      <ChevronDown size={16} />
    </label>
  );
}
