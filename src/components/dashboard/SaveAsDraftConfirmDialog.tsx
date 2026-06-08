import Dialog from "@/components/ui/Dialog";

interface SaveAsDraftConfirmDialogProps {
  open: boolean;
  isSavingDraft: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function SaveAsDraftConfirmDialog({
  open,
  isSavingDraft,
  onClose,
  onConfirm,
}: SaveAsDraftConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={isSavingDraft ? () => {} : onClose}
      title="Save as Draft"
      maxWidth={460}
    >
      <div className="flex flex-col gap-5">
        <div className="rounded-xl px-4 py-3.5 bg-primary/8 border border-primary/20">
          <p className="font-sans text-[13px] text-muted3 leading-relaxed">
            <span className="font-semibold text-primary-soft">Note: </span>
            All posts across every selected account will be saved as a draft.
            "You can publish them later from <b>My Content</b> Tab"
          </p>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSavingDraft}
            className="px-5 py-2.5 rounded-[10px] font-sans text-[13px] font-semibold text-muted3 border border-border cursor-pointer transition-opacity hover:opacity-80 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSavingDraft}
            className="flex items-center gap-2 px-5 py-2.5 rounded-[10px] font-sans text-[13px] font-semibold text-primary-soft border border-primary/60 cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSavingDraft && (
              <span className="size-3.5 border-2 border-primary-soft border-t-transparent rounded-full animate-spin shrink-0" />
            )}
            {isSavingDraft ? "Saving…" : "Save as Draft"}
          </button>
        </div>
      </div>
    </Dialog>
  );
}
