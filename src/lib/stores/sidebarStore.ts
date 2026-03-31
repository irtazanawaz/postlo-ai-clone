import { create } from "zustand";

interface SidebarStore {
  isOpen: boolean;      // mobile drawer open
  isCollapsed: boolean; // desktop collapsed to icon-only
  open: () => void;
  close: () => void;
  toggle: () => void;
  toggleCollapse: () => void;
}

export const useSidebarStore = create<SidebarStore>((set) => ({
  isOpen: false,
  isCollapsed: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
  toggleCollapse: () => set((s) => ({ isCollapsed: !s.isCollapsed })),
}));
