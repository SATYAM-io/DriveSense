import { DriveEvent } from "@/constants/drive";
import { create } from "zustand";

interface DriveState {
  isDriving: boolean;

  startTime: number | null;
  endTime: number | null;

  score: number;

  events: DriveEvent[];

  startDrive: () => void;
  endDrive: () => void;

  addEvent: (event: DriveEvent) => void;

  resetDrive: () => void;
}

export const useDriveStore = create<DriveState>((set) => ({
  isDriving: false,
  startTime: null,
  endTime: null,
  score: 100,
  events: [],

  startDrive: () =>
    set({
      isDriving: true,
      startTime: Date.now(),
      endTime: null,
      score: 100,
      events: [],
    }),

  endDrive: () => set({ isDriving: false, endTime: Date.now() }),

  addEvent: (event: DriveEvent) =>
    set((state: DriveState) => {
      if (!state.isDriving) return {};

      return {
        events: [...state.events, event],
        score: Math.max(0, state.score - event.penalty),
      };
    }),

  resetDrive: () =>
    set(() => ({
      isDriving: false,
      startTime: null,
      endTime: null,
      score: 100,
      events: [],
    })),
}));
