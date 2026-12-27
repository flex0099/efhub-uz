import { ArrowDown, ArrowUp, X } from "lucide-react";
import type { Player } from "../../types";

const metrics: Array<{ key: keyof Player["stats"]; label: string }> = [
  { key: "attacking", label: "ATTACK" },
  { key: "passing", label: "PASS" },
  { key: "dribbling", label: "DRIBBLE" },
  { key: "defending", label: "DEFEND" },
  { key: "physical", label: "PHYSICAL" },
  { key: "speed", label: "SPEED" },
  { key: "finishing", label: "FINISH" },
  { key: "goalkeeping", label: "KEEP" },
];

export function CompareModal({ players, onClose }: { players: Player[]; onClose: () => void }) {
  if (players.length !== 2) return null;
  const [first, second] = players;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="compare-modal" role="dialog" aria-modal="true" aria-labelledby="compare-title">
        <div className="modal-heading"><div><span className="eyebrow">HEAD TO HEAD</span><h2 id="compare-title">Player comparison</h2></div><button className="icon-button" onClick={onClose} aria-label="Close comparison"><X size={19} /></button></div>
        <div className="compare-players">
          {[first, second].map((player) => <div className="compare-player" key={player.id}><span>{player.initials}</span><strong>{player.name}</strong><small>{player.club} · {player.position}</small><b>{player.rating}<i> OVR</i></b></div>)}
        </div>
        <div className="compare-stats">
          {metrics.map(({ key, label }) => {
            const a = first.stats[key];
            const b = second.stats[key];
            return <div className="compare-stat-row" key={key}><strong className={a > b ? "stat-winner" : a < b ? "stat-loser" : ""}>{a > b ? <ArrowUp /> : a < b ? <ArrowDown /> : null}{a}</strong><span>{label}</span><strong className={b > a ? "stat-winner" : b < a ? "stat-loser" : ""}>{b > a ? <ArrowUp /> : b < a ? <ArrowDown /> : null}{b}</strong></div>;
          })}
        </div>
        <p className="compare-note"><span className="up-dot" /> Higher stat <span className="down-dot" /> Lower stat</p>
      </section>
    </div>
  );
}
