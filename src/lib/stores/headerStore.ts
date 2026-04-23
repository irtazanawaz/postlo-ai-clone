import { create } from "zustand";

interface HeaderStore {
  title: string;
  subtitle: string;
  setTitle: (title: string) => void;
  setSubtitle: (subtitle: string) => void;
  onBack: (() => void) | null;
  setOnBack: (fn: (() => void) | null) => void;
}

export const useHeaderStore = create<HeaderStore>()((set) => ({
  title: "",
  subtitle: "",
  setTitle: (title) => set({ title }),
  setSubtitle: (subtitle) => set({ subtitle }),
  onBack: null,
  setOnBack: (fn) => set({ onBack: fn }),
}));
