import { create } from "zustand";
import { persist } from "zustand/middleware";

const INITIAL_VALUES = {
  volume: 50,
  previous: 0,
  next: 0,
  mute: false,
  fullScreen: false,
  seek: "00:00:00"
}

type PlayerStore = {
  volume: number,
  setVolume: (vol: number) => void,
  previous: number,
  setPrevious: (pr: number) => void,
  next: number,
  setNext: (nx: number) => void,
  mute: boolean,
  setMute: (mute: boolean) => void,
  fullScreen: boolean,
  setFullScreen: (full: boolean) => void,
  seek: string,
  setSeek: (seek: string) => void,
}

export const usePlayerContext = create<PlayerStore>()(
  persist((
    (set) => ({
      ...INITIAL_VALUES,

      setVolume: (volume: number) => {
        set({ volume })
      },

      setPrevious: (previous: number) => {
        set({ previous })
      },

      setNext: (next: number) => {
        set({ next })
      },

      setMute: (mute: boolean) => {
        console.log("sent to store - mute:", mute)
        set({ mute })
      },

      setFullScreen: (fullScreen: boolean) => {
        set({fullScreen})
      },

      setSeek: (seek: string) => {
        set({seek})
      }
    })
  ), { name: "player-storage" }
  ))