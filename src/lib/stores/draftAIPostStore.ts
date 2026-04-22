import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MediaItem, PostFormat, PostTone } from "@/lib/api";

interface DraftAIPostStore {
  caption: string;
  idea: string;
  tone: PostTone;
  format: PostFormat;
  aiCaption: string;
  uploadedMedia: MediaItem[];
  setCaption: (caption: string) => void;
  setIdea: (idea: string) => void;
  setTone: (tone: PostTone) => void;
  setFormat: (format: PostFormat) => void;
  setAiCaption: (aiCaption: string) => void;
  setUploadedMedia: (media: MediaItem[]) => void;
  clearDraft: () => void;
}

export const useDraftAIPostStore = create<DraftAIPostStore>()(
  persist(
    (set) => ({
      caption: "",
      idea: "",
      tone: "excited",
      format: "one_short",
      aiCaption: "",
      uploadedMedia: [],
      setCaption: (caption) => set({ caption }),
      setIdea: (idea) => set({ idea }),
      setTone: (tone) => set({ tone }),
      setFormat: (format) => set({ format }),
      setAiCaption: (aiCaption) => set({ aiCaption }),
      setUploadedMedia: (uploadedMedia) => set({ uploadedMedia }),
      clearDraft: () => set({ caption: "", idea: "", tone: "excited", format: "one_short", aiCaption: "", uploadedMedia: [] }),
    }),
    { name: "postlo-draft-ai-post" }
  )
);
