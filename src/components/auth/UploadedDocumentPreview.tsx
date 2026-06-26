import { useEffect, useState } from "react";
import { FileCheck, FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UploadedDocumentPreviewProps {
  file: File;
  onRemove: () => void;
  className?: string;
}

export function UploadedDocumentPreview({
  file,
  onRemove,
  className,
}: UploadedDocumentPreviewProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const isImage = file.type.startsWith("image/");
  const isPdf = file.type === "application/pdf";

  return (
    <div className={cn("space-y-3", className)}>
      <div className="overflow-hidden rounded-xl border border-border/60 bg-muted/20">
        {isImage && previewUrl && (
          <img
            src={previewUrl}
            alt={`Preview of ${file.name}`}
            className="mx-auto max-h-72 w-full object-contain bg-background"
          />
        )}

        {isPdf && previewUrl && (
          <iframe
            src={previewUrl}
            title={`Preview of ${file.name}`}
            className="h-72 w-full bg-background"
          />
        )}

        {!isImage && !isPdf && (
          <div className="flex h-40 flex-col items-center justify-center gap-2 text-muted-foreground">
            <FileText className="h-10 w-10" />
            <p className="text-sm">Preview not available for this file type</p>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 rounded-lg bg-muted p-3">
        <FileCheck className="h-8 w-8 shrink-0 text-primary" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{file.name}</p>
          <p className="text-xs text-muted-foreground">
            {(file.size / 1024 / 1024).toFixed(2)} MB
            {isPdf ? " · PDF" : isImage ? " · Image" : ""}
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="shrink-0"
          onClick={onRemove}
          aria-label="Remove document"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
