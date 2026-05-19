import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MediaItem } from "@/lib/api";

export interface EditAccountEntry {
  platformId: string;
  accountId: string;
}

interface DraftPostStore {
  caption: string;
  uploadedMedia: MediaItem[];
  editGroupId: string | null;
  editSelectedAccounts: EditAccountEntry[];
  draftSelectedAccounts: EditAccountEntry[];
  returnPath: string;
  setCaption: (caption: string) => void;
  setUploadedMedia: (media: MediaItem[]) => void;
  setEditGroupId: (id: string | null) => void;
  setEditSelectedAccounts: (accounts: EditAccountEntry[]) => void;
  setDraftSelectedAccounts: (accounts: EditAccountEntry[]) => void;
  setReturnPath: (path: string) => void;
  clearDraft: () => void;
}

export const useDraftPostStore = create<DraftPostStore>()(
  persist(
    (set) => ({
      caption: "",
      uploadedMedia: [],
      editGroupId: null,
      editSelectedAccounts: [],
      draftSelectedAccounts: [],
      returnPath: "/recent-posts",
      setCaption: (caption) => set({ caption }),
      setUploadedMedia: (uploadedMedia) => set({ uploadedMedia }),
      setEditGroupId: (editGroupId) => set({ editGroupId }),
      setEditSelectedAccounts: (editSelectedAccounts) =>
        set({ editSelectedAccounts }),
      setDraftSelectedAccounts: (draftSelectedAccounts) =>
        set({ draftSelectedAccounts }),
      setReturnPath: (returnPath) => set({ returnPath }),
      clearDraft: () =>
        set({
          caption: "",
          uploadedMedia: [],
          editGroupId: null,
          editSelectedAccounts: [],
          draftSelectedAccounts: [],
          returnPath: "/recent-posts",
        }),
    }),
    {
      name: "postlo-draft-post",
      partialize: (state) => ({
        caption: state.caption,
        uploadedMedia: state.uploadedMedia,
        draftSelectedAccounts: state.draftSelectedAccounts,
      }),
    },
  ),
);
