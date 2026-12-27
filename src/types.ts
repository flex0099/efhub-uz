export type Position =
  | "CF"
  | "SS"
  | "LWF"
  | "RWF"
  | "AMF"
  | "LMF"
  | "RMF"
  | "CMF"
  | "DMF"
  | "LB"
  | "RB"
  | "CB"
  | "GK";

export type CardType = "Epic" | "Show Time" | "Big Time" | "Highlight" | "Standard";
export type PlayingStyle =
  | "Goal Poacher"
  | "Deep-Lying Forward"
  | "Creative Playmaker"
  | "Hole Player"
  | "Box-to-Box"
  | "Anchor Man"
  | "Destroyer"
  | "Offensive Full-back"
  | "Build Up"
  | "Offensive Goalkeeper"
  | "Prolific Winger";

export interface PlayerStats {
  attacking: number;
  passing: number;
  dribbling: number;
  defending: number;
  physical: number;
  goalkeeping: number;
  speed: number;
  finishing: number;
}

export interface Player {
  id: string;
  name: string;
  club: string;
  nationality: string;
  position: Position;
  positions: Position[];
  rating: number;
  maxRating: number;
  cardType: CardType;
  playingStyle: PlayingStyle;
  color: string;
  initials: string;
  image?: string;
  stats: PlayerStats;
}
