import { Search, SlidersHorizontal, X } from "lucide-react";
import type { CardType, PlayingStyle, Position } from "../../types";
import { players } from "../../data/players";

const positions: Position[] = ["CF", "SS", "LWF", "RWF", "AMF", "LMF", "RMF", "CMF", "DMF", "CB", "LB", "RB", "GK"];
const cardTypes: CardType[] = ["Epic", "Show Time", "Big Time", "Highlight", "Standard"];
const styles = Array.from(new Set(players.map((player) => player.playingStyle)));

export interface PlayerFilters {
  query: string;
  position: Position | "All";
  cardType: CardType | "All";
  playingStyle: PlayingStyle | "All";
  minRating: number;
  maxRating: number;
}

export function FilterBar({
  filters,
  onChange,
  resultCount,
  onInteract,
}: {
  filters: PlayerFilters;
  onChange: (filters: PlayerFilters) => void;
  resultCount: number;
  onInteract: () => void;
}) {
  const update = (patch: Partial<PlayerFilters>) => onChange({ ...filters, ...patch });
  const hasFilters = filters.position !== "All" || filters.cardType !== "All" || filters.playingStyle !== "All" || filters.minRating > 0 || filters.maxRating < 98;

  return (
    <section className="filter-panel">
      <div className="search-row">
        <label className="search-box">
          <Search size={18} />
          <input
            type="search"
            value={filters.query}
            onChange={(event) => update({ query: event.target.value })}
            placeholder="Search players, clubs, nations..."
            aria-label="Search players"
          />
          {filters.query && <button className="clear-search" onClick={() => update({ query: "" })} aria-label="Clear search"><X size={15} /></button>}
        </label>
        <div className="result-count"><SlidersHorizontal size={15} /><span>{resultCount} players</span></div>
      </div>
      <div className="filter-group">
        <span className="filter-label">POSITION</span>
        <div className="filter-chips">
          <button className={`filter-chip ${filters.position === "All" ? "active" : ""}`} onClick={() => { onInteract(); update({ position: "All" }); }}>All</button>
          {positions.map((position) => <button key={position} className={`filter-chip ${filters.position === position ? "active" : ""}`} onClick={() => { onInteract(); update({ position }); }}>{position}</button>)}
        </div>
      </div>
      <div className="filter-secondary">
        <label className="select-filter">
          <span>CARD TYPE</span>
          <select value={filters.cardType} onChange={(event) => { onInteract(); update({ cardType: event.target.value as PlayerFilters["cardType"] }); }}>
            <option value="All">All card types</option>
            {cardTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
        <label className="select-filter">
          <span>PLAYING STYLE</span>
          <select value={filters.playingStyle} onChange={(event) => { onInteract(); update({ playingStyle: event.target.value as PlayerFilters["playingStyle"] }); }}>
            <option value="All">All styles</option>
            {styles.map((style) => <option key={style}>{style}</option>)}
          </select>
        </label>
        <div className="select-filter rating-filter">
          <span>RATING <b>{filters.minRating || 0} — {filters.maxRating}</b></span>
          <div className="rating-range">
            <input aria-label="Minimum rating" type="range" min="0" max="98" step="1" value={filters.minRating} onChange={(event) => update({ minRating: Math.min(Number(event.target.value), filters.maxRating) })} onPointerUp={onInteract} onTouchEnd={onInteract} onKeyUp={onInteract} />
            <input aria-label="Maximum rating" type="range" min="0" max="98" step="1" value={filters.maxRating} onChange={(event) => update({ maxRating: Math.max(Number(event.target.value), filters.minRating) })} onPointerUp={onInteract} onTouchEnd={onInteract} onKeyUp={onInteract} />
          </div>
        </div>
        {hasFilters && <button className="reset-filters" onClick={() => onChange({ query: filters.query, position: "All", cardType: "All", playingStyle: "All", minRating: 0, maxRating: 98 })}>Reset</button>}
      </div>
    </section>
  );
}
