import { create } from "zustand";

interface HeaderStore {
  title: string;
  setTitle: (title: string) => void;
  onBack: (() => void) | null;
  setOnBack: (fn: (() => void) | null) => void;
}

export const useHeaderStore = create<HeaderStore>()((set) => ({
  title: "",
  setTitle: (title) => set({ title }),
  onBack: null,
  setOnBack: (fn) => set({ onBack: fn }),
}));
