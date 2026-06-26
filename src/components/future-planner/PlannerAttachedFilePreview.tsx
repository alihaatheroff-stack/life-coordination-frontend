import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink, FileText, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  getPlannerAttachedFile,
  openPlannerAttachedBlob,
  type PlannerAttachedFileMeta,
} from "@/lib/plannerAttachedFiles";

type PlannerAttachedFilePreviewProps = {
  fileId: string | null;
  fallbackMeta?: PlannerAttachedFileMeta;
  onOpenChange: (open: boolean) => void;
};

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

const DIALOG_CLOSE_MS = 200;

export function PlannerAttachedFilePreview({
  fileId,
  fallbackMeta,
  onOpenChange,
}: PlannerAttachedFilePreviewProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState<PlannerAttachedFileMeta | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [missing, setMissing] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current != null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const resetContent = useCallback(() => {
    setMeta(null);
    setBlob(null);
    setMissing(false);
    setLoading(false);
  }, []);

  const handleOpenChange = useCallback(
    (nextOpen: boolean) => {
      if (nextOpen) {
        clearCloseTimer();
        setOpen(true);
        return;
      }

      setOpen(false);
      clearCloseTimer();
      closeTimerRef.current = window.setTimeout(() => {
        closeTimerRef.current = null;
        resetContent();
        onOpenChange(false);
      }, DIALOG_CLOSE_MS);
    },
    [clearCloseTimer, onOpenChange, resetContent]
  );

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  const previewUrl = useMemo(() => {
    if (!blob) return null;
    return URL.createObjectURL(blob);
  }, [blob]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    if (!fileId) return;

    let cancelled = false;
    clearCloseTimer();
    setMeta(fallbackMeta ?? null);
    setBlob(null);
    setLoading(true);
    setMissing(false);

    void getPlannerAttachedFile(fileId).then((record) => {
      if (cancelled) return;
      if (!record) {
        setBlob(null);
        setMissing(true);
        setLoading(false);
        setOpen(true);
        return;
      }
      setMeta(record.meta);
      setBlob(record.blob);
      setMissing(false);
      setLoading(false);
      setOpen(true);
    });

    return () => {
      cancelled = true;
    };
  }, [clearCloseTimer, fileId, fallbackMeta]);

  const mimeType = meta?.mimeType ?? "";
  const isImage = mimeType.startsWith("image/");
  const isPdf = mimeType === "application/pdf";
  const isVideo = mimeType.startsWith("video/");
  const isAudio = mimeType.startsWith("audio/");
  const canInlinePreview = Boolean(previewUrl && (isImage || isPdf || isVideo || isAudio));

  const handleOpen = () => {
    if (!blob || !meta) return;
    openPlannerAttachedBlob(blob, meta.name);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className={cn(
          "max-h-[90vh] max-w-2xl gap-0 overflow-hidden p-0 sm:rounded-xl",
          "data-[state=open]:[--tw-enter-scale:1] data-[state=closed]:[--tw-exit-scale:1]",
          "data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-1/2",
          "data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-1/2"
        )}
      >
        <DialogHeader className="space-y-1 border-b px-6 py-4 pr-12 text-left">
          <DialogTitle className="truncate text-base">{meta?.name ?? "Attached file"}</DialogTitle>
          <DialogDescription>
            {meta ? `${formatFileSize(meta.size)}${mimeType ? ` · ${mimeType}` : ""}` : "Loading file…"}
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-[60vh] overflow-auto bg-muted/20 p-4">
          {loading ? (
            <div className="flex h-48 items-center justify-center text-muted-foreground">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Loading preview…
            </div>
          ) : missing ? (
            <div className="flex h-48 flex-col items-center justify-center gap-2 text-center text-muted-foreground">
              <FileText className="h-10 w-10" />
              <p className="text-sm font-medium text-foreground">
                {meta?.name ? `${meta.name} is not available` : "This file is no longer available on this device."}
              </p>
              <p className="text-xs">Please attach it again to preview.</p>
            </div>
          ) : canInlinePreview ? (
            <div className="overflow-hidden rounded-xl border border-border/60 bg-background animate-in fade-in duration-200">
              {isImage && previewUrl ? (
                <img
                  src={previewUrl}
                  alt={meta?.name ?? "Attached image"}
                  className="mx-auto max-h-[50vh] w-full object-contain"
                />
              ) : null}
              {isPdf && previewUrl ? (
                <object
                  data={previewUrl}
                  type="application/pdf"
                  className="h-[50vh] w-full"
                  aria-label={meta?.name ?? "PDF preview"}
                >
                  <p className="p-4 text-center text-sm text-muted-foreground">
                    PDF preview is not supported here. Use Open file instead.
                  </p>
                </object>
              ) : null}
              {isVideo && previewUrl ? (
                <video src={previewUrl} controls className="mx-auto max-h-[50vh] w-full" />
              ) : null}
              {isAudio && previewUrl ? (
                <audio src={previewUrl} controls className="w-full p-6" />
              ) : null}
            </div>
          ) : (
            <div className="flex h-48 flex-col items-center justify-center gap-2 text-center text-muted-foreground">
              <FileText className="h-10 w-10" />
              <p className="text-sm">Preview not available for this file type.</p>
              <p className="text-xs">Open or download the file instead.</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 border-t px-6 py-4">
          <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
            Close
          </Button>
          {blob && meta ? (
            <Button type="button" onClick={handleOpen}>
              <ExternalLink className="mr-2 h-4 w-4" />
              Open file
            </Button>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}
