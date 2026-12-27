import { create } from "zustand";
import type { Player } from "../types";

export type Formation = "4-3-3" | "4-2-1-3" | "4-4-2" | "3-2-4-1";

interface SquadState {
  formation: Formation;
  squad: Record<number, Player | null>;
  setFormation: (formation: Formation) => void;
  setPlayer: (slot: number, player: Player | null) => void;
  clearSquad: () => void;
}

export const formationSlots: Record<Formation, Array<{ label: string; x: number; y: number }>> = {
  "4-3-3": [
    { label: "LWF", x: 20, y: 17 }, { label: "CF", x: 50, y: 12 }, { label: "RWF", x: 80, y: 17 },
    { label: "CMF", x: 36, y: 39 }, { label: "DMF", x: 50, y: 45 }, { label: "CMF", x: 64, y: 39 },
    { label: "LB", x: 17, y: 69 }, { label: "CB", x: 39, y: 73 }, { label: "CB", x: 61, y: 73 },
    { label: "RB", x: 83, y: 69 }, { label: "GK", x: 50, y: 91 },
  ],
  "4-2-1-3": [
    { label: "LWF", x: 20, y: 17 }, { label: "CF", x: 50, y: 12 }, { label: "RWF", x: 80, y: 17 },
    { label: "AMF", x: 50, y: 36 }, { label: "DMF", x: 39, y: 53 }, { label: "DMF", x: 61, y: 53 },
    { label: "LB", x: 17, y: 73 }, { label: "CB", x: 39, y: 73 }, { label: "CB", x: 61, y: 73 },
    { label: "RB", x: 83, y: 73 }, { label: "GK", x: 50, y: 91 },
  ],
  "4-4-2": [
    { label: "CF", x: 39, y: 15 }, { label: "CF", x: 61, y: 15 },
    { label: "LMF", x: 17, y: 42 }, { label: "CMF", x: 39, y: 45 }, { label: "CMF", x: 61, y: 45 }, { label: "RMF", x: 83, y: 42 },
    { label: "LB", x: 17, y: 72 }, { label: "CB", x: 39, y: 75 }, { label: "CB", x: 61, y: 75 }, { label: "RB", x: 83, y: 72 },
    { label: "GK", x: 50, y: 91 },
  ],
  "3-2-4-1": [
    { label: "CF", x: 50, y: 12 },
    { label: "AMF", x: 20, y: 34 }, { label: "AMF", x: 40, y: 38 }, { label: "AMF", x: 60, y: 38 }, { label: "AMF", x: 80, y: 34 },
    { label: "DMF", x: 40, y: 55 }, { label: "DMF", x: 60, y: 55 },
    { label: "CB", x: 28, y: 75 }, { label: "CB", x: 50, y: 78 }, { label: "CB", x: 72, y: 75 },
    { label: "GK", x: 50, y: 91 },
  ],
};

export const useSquadStore = create<SquadState>((set) => ({
  formation: "4-3-3",
  squad: {},
  setFormation: (formation) => set({ formation }),
  setPlayer: (slot, player) => set((state) => ({ squad: { ...state.squad, [slot]: player } })),
  clearSquad: () => set({ squad: {} }),
}));
