import { create } from "zustand";
import type { MediaItem, PostFormat, PostTone } from "@/lib/api";
import type { EditAccountEntry } from "./draftPostStore";

interface DraftAIPostStore {
  caption: string;
  idea: string;
  tone: PostTone;
  format: PostFormat;
  aiCaption: string;
  uploadedMedia: MediaItem[];
  selectedAccounts: EditAccountEntry[];
  setCaption: (caption: string) => void;
  setIdea: (idea: string) => void;
  setTone: (tone: PostTone) => void;
  setFormat: (format: PostFormat) => void;
  setAiCaption: (aiCaption: string) => void;
  setUploadedMedia: (media: MediaItem[]) => void;
  setSelectedAccounts: (accounts: EditAccountEntry[]) => void;
  clearDraft: () => void;
}

export const useDraftAIPostStore = create<DraftAIPostStore>()((set) => ({
  caption: "",
  idea: "",
  tone: "excited",
  format: "one_short",
  aiCaption: "",
  uploadedMedia: [],
  selectedAccounts: [],
  setCaption: (caption) => set({ caption }),
  setIdea: (idea) => set({ idea }),
  setTone: (tone) => set({ tone }),
  setFormat: (format) => set({ format }),
  setAiCaption: (aiCaption) => set({ aiCaption }),
  setUploadedMedia: (uploadedMedia) => set({ uploadedMedia }),
  setSelectedAccounts: (selectedAccounts) => set({ selectedAccounts }),
  clearDraft: () =>
    set({
      caption: "",
      idea: "",
      tone: "excited",
      format: "one_short",
      aiCaption: "",
      uploadedMedia: [],
      selectedAccounts: [],
    }),
}));
