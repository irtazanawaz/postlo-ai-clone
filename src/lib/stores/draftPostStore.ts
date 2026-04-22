import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MediaItem } from "@/lib/api";

interface DraftPostStore {
  caption: string;
  uploadedMedia: MediaItem[];
  setCaption: (caption: string) => void;
  setUploadedMedia: (media: MediaItem[]) => void;
  clearDraft: () => void;
}

export const useDraftPostStore = create<DraftPostStore>()(
  persist(
    (set) => ({
      caption: "",
      uploadedMedia: [],
      setCaption: (caption) => set({ caption }),
      setUploadedMedia: (uploadedMedia) => set({ uploadedMedia }),
      clearDraft: () => set({ caption: "", uploadedMedia: [] }),
    }),
    { name: "postlo-draft-post" }
  )
);
