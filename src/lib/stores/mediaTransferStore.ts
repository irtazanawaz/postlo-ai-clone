import { create } from "zustand";
import type { MediaItem } from "@/types/media";

interface MediaTransferStore {
  pendingMedia: MediaItem[];
  setPendingMedia: (media: MediaItem[]) => void;
  consumePendingMedia: () => MediaItem[];
}

export const useMediaTransferStore = create<MediaTransferStore>((set, get) => ({
  pendingMedia: [],
  setPendingMedia: (media) => set({ pendingMedia: media }),
  consumePendingMedia: () => {
    const media = get().pendingMedia;
    set({ pendingMedia: [] });
    return media;
  },
}));
