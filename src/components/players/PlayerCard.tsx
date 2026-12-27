import { ArrowUpRight, GitCompareArrows } from "lucide-react";
import type { CSSProperties } from "react";
import type { Player } from "../../types";
import { CountUp } from "../ui/CountUp";
import { GradientText } from "../ui/GradientText";
import { SpotlightCard } from "../ui/SpotlightCard";

const cardClass: Record<Player["cardType"], string> = {
  Epic: "tier-epic",
  "Show Time": "tier-showtime",
  "Big Time": "tier-bigtime",
  Highlight: "tier-highlight",
  Standard: "tier-standard",
};

export function PlayerCard({
  player,
  onSelect,
  onCompare,
  compareSelected,
}: {
  player: Player;
  onSelect: () => void;
  onCompare: () => void;
  compareSelected: boolean;
}) {
  return (
    <SpotlightCard
      className={`player-card ${cardClass[player.cardType]}`}
      style={{ "--card-accent": player.color } as CSSProperties & { "--card-accent": string }}
    >
      <button type="button" className="card-open-hitarea" aria-label={`View ${player.name}`} onClick={onSelect} />
      <div className="card-topline">
        <span className="card-tier">{player.cardType}</span>
        <button
          type="button"
          className={`icon-button compare-toggle ${compareSelected ? "is-selected" : ""}`}
          aria-label={`${compareSelected ? "Remove" : "Compare"} ${player.name}`}
          onClick={(event) => {
            event.stopPropagation();
            onCompare();
          }}
        >
          <GitCompareArrows size={16} />
        </button>
      </div>
      <div className="player-art">
        <div className="player-halo" />
        {player.image ? (
          <img className="player-face" src={player.image} alt={player.name} loading="lazy" />
        ) : (
          <span className="player-initials">{player.initials}</span>
        )}
        <span className="player-position">{player.position}</span>
        <div className="rating-block">
          <GradientText className="player-rating"><CountUp value={player.rating} /></GradientText>
          <span>OVR</span>
        </div>
        <span className="max-rating">MAX <CountUp value={player.maxRating} /></span>
      </div>
      <div className="player-card-info">
        <div className="player-card-heading">
          <div>
            <h3>{player.name}</h3>
            <p>{player.club} <span>·</span> {player.nationality}</p>
          </div>
          <ArrowUpRight size={17} className="card-arrow" />
        </div>
        <div className="card-bottomline">
          <span>{player.playingStyle}</span>
          <span className="mini-stats">{player.stats.speed} <i>SPD</i> · {player.stats.finishing} <i>FIN</i></span>
        </div>
      </div>
    </SpotlightCard>
  );
}
