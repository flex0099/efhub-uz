import { useEffect, useMemo, useState } from "react";
import { Check, Search, Share2, Trash2, Users } from "lucide-react";
import type { CSSProperties } from "react";
import { players } from "../../data/players";
import { useSquadStore } from "../../store/useSquadStore";
import { FormationSelect } from "./FormationSelect";
import { Pitch } from "./Pitch";

export function SquadBuilder({
  isTelegram,
  sendData,
  configureMainButton,
}: {
  isTelegram: boolean;
  sendData: (data: unknown) => boolean;
  configureMainButton: (text?: string, onClick?: () => void) => () => void;
}) {
  const squad = useSquadStore((state) => state.squad);
  const setPlayer = useSquadStore((state) => state.setPlayer);
  const clearSquad = useSquadStore((state) => state.clearSquad);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const filled = Object.values(squad).filter(Boolean);
  const teamRating = filled.length ? Math.round(filled.reduce((total, player) => total + (player?.rating ?? 0), 0) / filled.length) : 0;
  const availablePlayers = useMemo(() => players.filter((player) =>
    (!Object.entries(squad).some(([slot, assigned]) => Number(slot) !== selectedSlot && assigned?.id === player.id))
    && (player.name.toLowerCase().includes(query.toLowerCase()) || player.position.toLowerCase().includes(query.toLowerCase())),
  ), [query, selectedSlot, squad]);

  const shareSquad = async () => {
    const payload = {
      type: "efhub_squad",
      formation: useSquadStore.getState().formation,
      players: Object.entries(squad).filter(([, player]) => player).map(([slot, player]) => ({ slot: Number(slot), id: player?.id, name: player?.name })),
      teamRating,
    };
    if (sendData(payload)) return;
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}?squad=${encodeURIComponent(JSON.stringify(payload))}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error("Could not copy squad link", error);
    }
  };

  useEffect(() => configureMainButton(isTelegram ? "SHARE SQUAD" : undefined, isTelegram ? () => { void shareSquad(); } : undefined), [configureMainButton, isTelegram, squad, teamRating]);

  return (
    <section className="squad-builder">
      <div className="squad-topbar">
        <div><span className="eyebrow">YOUR DREAM XI</span><h2>Squad builder</h2></div>
        <FormationSelect />
      </div>
      <div className="squad-content">
        <div className="pitch-wrap"><Pitch onPick={setSelectedSlot} /><div className="pitch-caption"><span><i /> Tap a position to add a player</span><strong>eFHUB · MY CLUB</strong></div></div>
        <aside className="squad-summary">
          <div className="squad-score"><span>TEAM STRENGTH</span><strong>{teamRating || "—"}<small> OVR</small></strong><div className="score-progress"><i style={{ transform: `scaleX(${teamRating / 100})` }} /></div><p>{filled.length} <span>/ 11 players selected</span></p></div>
          <div className="chemistry-card"><span className="chemistry-icon"><Users size={17} /></span><div><strong>Playstyle fit</strong><small>{filled.length > 0 ? `${new Set(filled.map((player) => player?.playingStyle)).size} styles represented` : "Add players to build chemistry"}</small></div><b>{filled.length ? "ACTIVE" : "—"}</b></div>
          <button className="share-squad-button" onClick={shareSquad}><Share2 size={17} />{isTelegram ? "Share squad to bot" : copied ? "Link copied" : "Copy share link"}{copied && <Check size={16} />}</button>
          {filled.length > 0 && <button className="clear-squad-button" onClick={clearSquad}><Trash2 size={15} /> Clear squad</button>}
        </aside>
      </div>
      {selectedSlot !== null && (
        <div className="picker-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedSlot(null); }}>
          <section className="player-picker" role="dialog" aria-modal="true" aria-labelledby="picker-heading">
            <div className="picker-heading"><div><span className="eyebrow">SLOT {selectedSlot + 1}</span><h3 id="picker-heading">Choose a player</h3></div><button className="icon-button" onClick={() => setSelectedSlot(null)} aria-label="Close player picker">×</button></div>
            <label className="search-box picker-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search roster..." /></label>
            <div className="picker-list">
              {availablePlayers.map((player) => <button key={player.id} className="picker-player" onClick={() => { setPlayer(selectedSlot, player); setSelectedSlot(null); setQuery(""); }}><span style={{ "--player-accent": player.color } as CSSProperties & { "--player-accent": string }}>{player.initials}</span><span><strong>{player.name}</strong><small>{player.club} · {player.position}</small></span><b>{player.rating}</b></button>)}
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
