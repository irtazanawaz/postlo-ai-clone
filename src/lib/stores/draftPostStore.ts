import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MediaItem } from "@/lib/api";

export interface EditAccountEntry {
  platformId: string;
  accountId: string;
  postState?: string;
  publishDate?: string;
}

export interface LockedAccountEntry {
  platformId: string;
  accountId: string;
}

interface DraftPostStore {
  caption: string;
  uploadedMedia: MediaItem[];
  editGroupId: string | null;
  editPostIsLive: boolean;
  editSelectedAccounts: EditAccountEntry[];
  editPostIds: string[];
  draftSelectedAccounts: EditAccountEntry[];
  groupLockedAccountIds: LockedAccountEntry[];
  returnPath: string;
  setCaption: (caption: string) => void;
  setUploadedMedia: (media: MediaItem[]) => void;
  setEditGroupId: (id: string | null) => void;
  setEditPostIsLive: (isLive: boolean) => void;
  setEditSelectedAccounts: (accounts: EditAccountEntry[]) => void;
  setEditPostIds: (ids: string[]) => void;
  setDraftSelectedAccounts: (accounts: EditAccountEntry[]) => void;
  setGroupLockedAccountIds: (ids: LockedAccountEntry[]) => void;
  setReturnPath: (path: string) => void;
  clearDraft: () => void;
}

export const useDraftPostStore = create<DraftPostStore>()(
  persist(
    (set) => ({
      caption: "",
      uploadedMedia: [],
      editGroupId: null,
      editPostIsLive: false,
      editSelectedAccounts: [],
      editPostIds: [],
      draftSelectedAccounts: [],
      groupLockedAccountIds: [],
      returnPath: "/recent-posts",
      setCaption: (caption) => set({ caption }),
      setUploadedMedia: (uploadedMedia) => set({ uploadedMedia }),
      setEditGroupId: (editGroupId) => set({ editGroupId }),
      setEditPostIsLive: (editPostIsLive) => set({ editPostIsLive }),
      setEditSelectedAccounts: (editSelectedAccounts) =>
        set({ editSelectedAccounts }),
      setEditPostIds: (editPostIds) => set({ editPostIds }),
      setDraftSelectedAccounts: (draftSelectedAccounts) =>
        set({ draftSelectedAccounts }),
      setGroupLockedAccountIds: (groupLockedAccountIds) =>
        set({ groupLockedAccountIds }),
      setReturnPath: (returnPath) => set({ returnPath }),
      clearDraft: () =>
        set({
          caption: "",
          uploadedMedia: [],
          editGroupId: null,
          editPostIsLive: false,
          editSelectedAccounts: [],
          editPostIds: [],
          draftSelectedAccounts: [],
          groupLockedAccountIds: [],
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
