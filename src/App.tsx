import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, ArrowDownWideNarrow, Database, Github, UsersRound } from "lucide-react";
import { FilterBar, type PlayerFilters } from "./components/players/FilterBar";
import { PlayerCard } from "./components/players/PlayerCard";
import { CompareModal } from "./components/players/CompareModal";
import { PlayerDetail } from "./components/players/PlayerDetail";
import { SquadBuilder } from "./components/squad/SquadBuilder";
import { useTelegram } from "./hooks/useTelegram";
import { useSquadStore } from "./store/useSquadStore";
import { players } from "./data/players";
import type { Player } from "./types";
import { CountUp } from "./components/ui/CountUp";
import { GradientText } from "./components/ui/GradientText";
import { LenisProvider } from "./hooks/useLenis";
import { ManagerGrid } from "./components/players/ManagerGrid";

gsap.registerPlugin(ScrollTrigger);

type View = "database" | "squad";

function AppContent() {
  const [view, setView] = useState<View>("database");
  const [filters, setFilters] = useState<PlayerFilters>({ query: "", position: "All", cardType: "All", playingStyle: "All", minRating: 0, maxRating: 98 });
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [comparePlayers, setComparePlayers] = useState<Player[]>([]);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [sortDescending, setSortDescending] = useState(true);
  const [notice, setNotice] = useState("");
  const gridRef = useRef<HTMLDivElement>(null);
  const haptics = useTelegram();
  const squadCount = useSquadStore((state) => Object.values(state.squad).filter(Boolean).length);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(filters.query), 180);
    return () => window.clearTimeout(timer);
  }, [filters.query]);

  useEffect(() => {
    const shared = new URLSearchParams(window.location.search).get("squad");
    if (!shared) return;

    const invalidLink = () => {
      setNotice("This squad link is invalid or no longer supported.");
      window.setTimeout(() => setNotice(""), 3200);
    };
    let decoded: unknown;
    try {
      decoded = JSON.parse(shared);
    } catch (error) {
      console.warn("Could not parse shared squad data", error);
      invalidLink();
      return;
    }

    if (typeof decoded !== "object" || decoded === null) {
      invalidLink();
      return;
    }
    const payload = decoded as Record<string, unknown>;
    const formation = payload.formation;
    if (formation !== "4-3-3" && formation !== "4-2-1-3" && formation !== "4-4-2" && formation !== "3-2-4-1") {
      invalidLink();
      return;
    }
    if (!Array.isArray(payload.players) || payload.players.length > 11) {
      invalidLink();
      return;
    }

    const playersById = new Map(players.map((player) => [player.id, player]));
    const loadedPlayers: Array<{ slot: number; player: Player }> = [];
    const occupiedSlots = new Set<number>();
    const selectedIds = new Set<string>();
    for (const entry of payload.players as unknown[]) {
      if (typeof entry !== "object" || entry === null) {
        invalidLink();
        return;
      }
      const item = entry as Record<string, unknown>;
      if (typeof item.slot !== "number" || !Number.isInteger(item.slot) || item.slot < 0 || item.slot > 10 || typeof item.id !== "string") {
        invalidLink();
        return;
      }
      const player = playersById.get(item.id);
      if (!player || occupiedSlots.has(item.slot) || selectedIds.has(item.id)) {
        invalidLink();
        return;
      }
      occupiedSlots.add(item.slot);
      selectedIds.add(item.id);
      loadedPlayers.push({ slot: item.slot, player });
    }

    const store = useSquadStore.getState();
    store.setFormation(formation);
    loadedPlayers.forEach(({ slot, player }) => store.setPlayer(slot, player));
    setView("squad");
    const cleanUrl = new URL(window.location.href);
    cleanUrl.searchParams.delete("squad");
    window.history.replaceState(null, "", cleanUrl);
  }, []);

  const filteredPlayers = useMemo(() => {
    const query = debouncedQuery.trim().toLowerCase();
    return players
      .filter((player) => {
        const searchable = `${player.name} ${player.club} ${player.nationality} ${player.playingStyle} ${player.position}`.toLowerCase();
        return (!query || searchable.includes(query))
          && (filters.position === "All" || player.positions.includes(filters.position))
          && (filters.cardType === "All" || player.cardType === filters.cardType)
          && (filters.playingStyle === "All" || player.playingStyle === filters.playingStyle)
          && player.rating >= filters.minRating
          && player.rating <= filters.maxRating;
      })
      .sort((a, b) => sortDescending ? b.rating - a.rating : a.rating - b.rating);
  }, [debouncedQuery, filters.position, filters.cardType, filters.playingStyle, filters.minRating, filters.maxRating, sortDescending]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || view !== "database") return;
    const context = gsap.context(() => {
      gsap.fromTo(".player-card", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.42, stagger: 0.035, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger: grid, start: "top 88%", once: true } });
    }, grid);
    return () => context.revert();
  }, [filteredPlayers.length, view]);

  useEffect(() => haptics.configureBackButton(selectedPlayer ? () => setSelectedPlayer(null) : undefined), [haptics.configureBackButton, selectedPlayer]);

  const toggleCompare = (player: Player) => {
    haptics.haptic();
    setComparisonOpen(false);
    setComparePlayers((current) => {
      if (current.some((item) => item.id === player.id)) return current.filter((item) => item.id !== player.id);
      return [...current, player].slice(-2);
    });
  };

  const addPlayerToSquad = () => {
    if (!selectedPlayer) return;
    const state = useSquadStore.getState();
    if (Object.values(state.squad).some((player) => player?.id === selectedPlayer.id)) {
      setNotice(`${selectedPlayer.name} is already in your squad.`);
      setView("squad");
      setSelectedPlayer(null);
      window.setTimeout(() => setNotice(""), 2600);
      return;
    }
    const slot = Array.from({ length: 11 }, (_, index) => index).find((index) => !state.squad[index]);
    if (slot === undefined) {
      setNotice("Your squad is full. Remove a player before adding another.");
      window.setTimeout(() => setNotice(""), 2600);
      return;
    }
    state.setPlayer(slot, selectedPlayer);
    setNotice(`${selectedPlayer.name} added to your squad.`);
    setView("squad");
    setSelectedPlayer(null);
    window.setTimeout(() => setNotice(""), 2600);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="eFHUB home" onClick={(event) => { event.preventDefault(); setView("database"); }}>
          <span className="brand-mark"><span /></span><span className="brand-word">eF<span>HUB</span></span>
          <span className="brand-divider" /><span className="brand-caption">PLAYER DATABASE</span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <button className={view === "database" ? "nav-link active" : "nav-link"} onClick={() => setView("database")}><Database size={16} />Players</button>
          <button className={view === "squad" ? "nav-link active" : "nav-link"} onClick={() => setView("squad")}><UsersRound size={16} />Squad builder{ squadCount > 0 && <span className="nav-count">{squadCount}</span>}</button>
        </nav>
        <div className="topbar-status"><span className="live-dot" /> DATABASE LIVE <span className="status-divider" /> v1.0</div>
      </header>

      <main>
        {view === "database" ? (
          <>
            <section className="hero-section">
              <div className="hero-grid" />
              <div className="hero-content">
                <div className="hero-kicker"><span className="live-dot" /> THE ULTIMATE PLAYER DATABASE</div>
                <h1>Find your next<br /><GradientText>game changer.</GradientText></h1>
                <p>Every player. Every detail. Build the squad that changes everything.</p>
                <div className="hero-metrics">
                  <div><strong><CountUp value={players.length} /> <i>+</i></strong><span>PLAYERS TRACKED</span></div>
                  <div><strong>05</strong><span>CARD TIERS</span></div>
                  <div><strong>LIVE</strong><span>PLAYER DATA</span></div>
                </div>
              </div>
              <div className="hero-orb" aria-hidden="true"><div className="orb-ring ring-one" /><div className="orb-ring ring-two" /><div className="orb-core"><span>eF</span><i>HUB</i></div><div className="orb-label orb-label-top">PLAYER<br />INTELLIGENCE</div><div className="orb-label orb-label-bottom">EST. 2024&nbsp; · &nbsp;01</div></div>
              <div className="hero-footnote"><span>01</span> / 04 <i /> SCOUTING TOOLS</div>
            </section>

            <section className="database-section">
              <div className="section-heading">
                <div><span className="eyebrow"><Activity size={13} /> PLAYER INDEX</span><h2>Explore the <em>roster.</em></h2></div>
                <button className="sort-button" onClick={() => setSortDescending((value) => !value)}><ArrowDownWideNarrow size={16} />Rating <span>{sortDescending ? "High to low" : "Low to high"}</span></button>
              </div>
              <FilterBar filters={filters} onChange={setFilters} resultCount={filteredPlayers.length} onInteract={haptics.haptic} />
              {comparePlayers.length > 0 && (
                <div className="compare-dock">
                  <div><span className="compare-dock-icon"><Activity size={16} /></span><span><strong>Compare players</strong><small>{comparePlayers.length}/2 selected</small></span></div>
                  <div className="compare-dock-players">{comparePlayers.map((player) => <span key={player.id}>{player.initials}</span>)}</div>
                  {comparePlayers.length === 2 ? <button onClick={() => { haptics.haptic(); setComparisonOpen(true); }}>Compare now <span>↗</span></button> : <button className="dock-dismiss" onClick={() => { setComparePlayers([]); setComparisonOpen(false); }}>Clear</button>}
                </div>
              )}
              {filters.query !== debouncedQuery ? (
                <div className="player-grid skeleton-grid" aria-label="Searching players">{Array.from({ length: 8 }, (_, index) => <div className="player-skeleton" key={index}><div /><span /><i /><b /></div>)}</div>
              ) : filteredPlayers.length > 0 ? (
                <div className="player-grid" ref={gridRef}>
                  {filteredPlayers.map((player) => <PlayerCard key={player.id} player={player} compareSelected={comparePlayers.some((item) => item.id === player.id)} onCompare={() => toggleCompare(player)} onSelect={() => { haptics.haptic(); setSelectedPlayer(player); }} />)}
                </div>
              ) : (
                <div className="empty-state"><span>⌕</span><h3>No players found</h3><p>Try a different search or clear some filters.</p><button onClick={() => setFilters({ query: "", position: "All", cardType: "All", playingStyle: "All", minRating: 0, maxRating: 98 })}>Clear filters</button></div>
              )}
              <ManagerGrid />
            </section>
          </>
        ) : (
          <section className="squad-page"><SquadBuilder isTelegram={haptics.isTelegram} sendData={haptics.sendData} configureMainButton={haptics.configureMainButton} /></section>
        )}
      </main>
      <footer className="site-footer"><a className="footer-brand" href="#" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>eFHUB<span>®</span></a><span>BUILT FOR THE LOVE OF THE GAME</span><div><span>PLAYER DATABASE · 2026</span><Github size={15} /></div></footer>

      {notice && <div className="app-toast" role="status">{notice}</div>}
      {selectedPlayer && <PlayerDetail player={selectedPlayer} onClose={() => setSelectedPlayer(null)} onInteract={haptics.haptic} onFavorite={() => { haptics.haptic(); addPlayerToSquad(); }} />}
      {comparisonOpen && comparePlayers.length === 2 && <CompareModal players={comparePlayers} onClose={() => setComparisonOpen(false)} />}
    </div>
  );
}

export default function App() {
  return <LenisProvider><AppContent /></LenisProvider>;
}
