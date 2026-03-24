import { create } from "zustand";

interface HeaderStore {
  title: string;
  setTitle: (title: string) => void;
}

export const useHeaderStore = create<HeaderStore>((set) => ({
  title: "Overview",
  setTitle: (title) => set({ title }),
}));
