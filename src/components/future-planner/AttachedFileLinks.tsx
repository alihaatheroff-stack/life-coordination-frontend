import type { PlannerAttachedFileMeta } from "@/lib/plannerAttachedFiles";
import { isPlannerAttachedFileMeta } from "@/lib/plannerAttachedFiles";
import { cn } from "@/lib/utils";

type AttachedFileLinksProps = {
  files: (PlannerAttachedFileMeta | { name: string; size: number })[];
  onPreview: (fileId: string) => void;
  className?: string;
  emptyLabel?: string;
};

export function AttachedFileLinks({
  files,
  onPreview,
  className,
  emptyLabel = "No files",
}: AttachedFileLinksProps) {
  if (!files.length) {
    return <span className={cn("text-[10px] text-muted-foreground", className)}>{emptyLabel}</span>;
  }

  return (
    <span className={cn("inline-flex max-w-[12rem] flex-wrap items-center gap-x-1 gap-y-0.5", className)}>
      {files.map((file, index) => {
        const previewable = isPlannerAttachedFileMeta(file);
        return (
          <span key={previewable ? file.id : `${file.name}-${index}`} className="inline-flex items-center">
            {index > 0 ? <span className="text-[10px] text-muted-foreground">·</span> : null}
            {previewable ? (
              <button
                type="button"
                title={`Preview ${file.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onPreview(file.id);
                }}
                className="max-w-[6rem] truncate text-[10px] font-medium text-primary underline-offset-2 hover:underline"
              >
                {file.name}
              </button>
            ) : (
              <span
                className="max-w-[6rem] truncate text-[10px] text-muted-foreground"
                title="Re-attach this file to preview"
              >
                {file.name}
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
