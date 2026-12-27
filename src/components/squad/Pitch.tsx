import { Plus } from "lucide-react";
import type { CSSProperties } from "react";
import { formationSlots, useSquadStore } from "../../store/useSquadStore";

export function Pitch({ onPick }: { onPick: (slot: number) => void }) {
  const formation = useSquadStore((state) => state.formation);
  const squad = useSquadStore((state) => state.squad);
  const slots = formationSlots[formation];

  return (
    <div className="pitch" aria-label={`${formation} football pitch`}>
      <div className="pitch-lines">
        <div className="pitch-halfway" /><div className="pitch-circle" />
        <div className="pitch-box pitch-box-top" /><div className="pitch-box pitch-box-bottom" />
        <div className="pitch-goal pitch-goal-top" /><div className="pitch-goal pitch-goal-bottom" />
      </div>
      {slots.map((slot, index) => {
        const player = squad[index];
        return (
          <button
            type="button"
            className={`pitch-player ${player ? "has-player" : ""}`}
            style={{ left: `${slot.x}%`, top: `${slot.y}%`, "--player-accent": player?.color ?? "#00f0ff" } as CSSProperties & { "--player-accent": string }}
            key={`${formation}-${index}`}
            onClick={() => onPick(index)}
            aria-label={player ? `Replace ${player.name} at ${slot.label}` : `Add ${slot.label}`}
          >
            <span className="pitch-avatar">{player ? player.initials : <Plus size={16} />}</span>
            <span className="pitch-player-name">{player?.name ?? slot.label}</span>
            {player && <span className="pitch-player-rating">{player.rating}</span>}
          </button>
        );
      })}
    </div>
  );
}
