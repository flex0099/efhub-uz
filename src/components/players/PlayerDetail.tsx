import { ArrowLeft, Heart, X } from "lucide-react";
import type { CSSProperties } from "react";
import type { Player } from "../../types";
import { ProgressionCalc } from "./ProgressionCalc";

export function PlayerDetail({ player, onClose, onFavorite, onInteract }: { player: Player; onClose: () => void; onFavorite: () => void; onInteract: () => void }) {
  return (
    <div className="detail-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="detail-sheet" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <div className="detail-nav"><button className="back-link" onClick={onClose}><ArrowLeft size={17} /> Back to players</button><button className="icon-button detail-close" onClick={onClose} aria-label="Close player"><X size={19} /></button></div>
        <div className="detail-layout">
          <div className="detail-hero" style={{ "--card-accent": player.color } as CSSProperties & { "--card-accent": string }}>
            <div className="detail-aura" />
            <span className="detail-tier">{player.cardType}</span>
            <span className="detail-initials">{player.initials}</span>
            <span className="detail-position">{player.position}</span>
            <button className="favorite-button" onClick={onFavorite}><Heart size={17} /> Add to squad</button>
            <div className="detail-hero-copy"><span>{player.club} · {player.nationality}</span><h1 id="detail-title">{player.name}</h1><p>{player.playingStyle}</p></div>
            <div className="detail-overall"><strong>{player.rating}</strong><span>MAX {player.maxRating}</span></div>
          </div>
          <ProgressionCalc player={player} onInteract={onInteract} />
        </div>
        <div className="detail-footer"><span>POSITION COMPATIBILITY</span><div>{player.positions.map((position) => <b key={position}>{position}</b>)}</div></div>
      </section>
    </div>
  );
}
