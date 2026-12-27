import { useState } from "react";
import { Minus, Plus, Sparkles } from "lucide-react";
import type { Player } from "../../types";
import { CountUp } from "../ui/CountUp";

const statItems: Array<{ key: keyof Player["stats"]; label: string }> = [
  { key: "attacking", label: "Attacking" },
  { key: "passing", label: "Passing" },
  { key: "dribbling", label: "Dribbling" },
  { key: "defending", label: "Defending" },
  { key: "physical", label: "Physical" },
  { key: "goalkeeping", label: "Goalkeeping" },
];

export function ProgressionCalc({ player, onInteract }: { player: Player; onInteract: () => void }) {
  const [points, setPoints] = useState(0);
  const [booster, setBooster] = useState(0);
  const rating = Math.min(player.maxRating + booster, player.rating + Math.floor(points / 3) + booster);

  return (
    <section className="progression-panel">
      <div className="progression-heading">
        <div><span className="eyebrow">BUILD YOUR PLAYER</span><h3>Progression builder</h3></div>
        <div className="build-rating"><span>BUILD OVR</span><strong><CountUp value={rating} /></strong></div>
      </div>
      <div className="points-control">
        <div className="points-caption"><span>Progression points</span><strong>{points} <small>/ 15</small></strong></div>
        <div className="stepper">
          <button aria-label="Remove progression point" onClick={() => { onInteract(); setPoints(Math.max(0, points - 1)); }}><Minus size={16} /></button>
          <input aria-label="Progression points" type="range" min="0" max="15" value={points} onChange={(event) => setPoints(Number(event.target.value))} onPointerUp={onInteract} onTouchEnd={onInteract} onKeyUp={onInteract} />
          <button aria-label="Add progression point" onClick={() => { onInteract(); setPoints(Math.min(15, points + 1)); }}><Plus size={16} /></button>
        </div>
      </div>
      <div className="stats-list">
        {statItems.map(({ key, label }) => {
          const value = Math.min(99, player.stats[key] + (key === "attacking" || key === "dribbling" ? Math.floor(points / 3) : Math.floor(points / 5)) + booster);
          return (
            <div className="stat-row" key={key}>
              <span>{label}</span>
              <div className="stat-track"><i style={{ transform: `scaleX(${value / 100})` }} /></div>
              <b><CountUp value={value} /></b>
            </div>
          );
        })}
      </div>
      <label className="booster-toggle">
        <span className="booster-icon"><Sparkles size={16} /></span>
        <span><strong>Manager boost</strong><small>Apply a team playstyle bonus</small></span>
        <select value={booster} onChange={(event) => { onInteract(); setBooster(Number(event.target.value)); }} aria-label="Manager boost">
          <option value={0}>Off</option><option value={1}>+1</option><option value={2}>+2</option><option value={3}>+3</option>
        </select>
      </label>
    </section>
  );
}
