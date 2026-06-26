import { useState, useCallback, useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Shield, FileUp, PenLine } from "lucide-react";
import { toast } from "sonner";
import { FieldTooltip } from "@/components/ui/field-tooltip";
import { UploadedDocumentPreview } from "@/components/auth/UploadedDocumentPreview";
import { cn } from "@/lib/utils";
import {
  openDocumentFilePicker,
  releaseFilePickerFocus,
  type DocumentPickerSession,
} from "@/lib/documentFilePicker";
import {
  registrationCardSelectedClass,
  registrationCardUnselectedClass,
} from "@/components/registration/registrationCardStyles";
import { EconomicClassManualSection } from "@/components/registration/EconomicClassManualSection";
import type { useFieldTooltips } from "@/hooks/useFieldTooltips";

export interface IDVerificationData {
  idType1: string;
  file1: File | null;
  idType2?: string;
  file2?: File | null;
  manualEntry?: boolean;
}

interface IDVerificationProps {
  onComplete?: (data: { idType1: string; file1: File; idType2?: string; file2?: File }) => void;
  onSkip?: () => void;
  /** When true, hides standalone header/footer — for registration wizard embedding. */
  embedded?: boolean;
  onDataChange?: (data: IDVerificationData) => void;
  value?: Partial<IDVerificationData>;
  /** Self = user ID; parent = parent/guardian ID for minor consent. */
  mode?: "self" | "parent";
  /** Shown below manual ID fields when manual entry is active (registration flow). */
  economicClass?: {
    value: string;
    onChange: (value: string) => void;
    fieldTooltips: ReturnType<typeof useFieldTooltips>;
  };
}

const PRIMARY_TOOLTIP =
  "Your primary government-issued photo ID is used to verify your identity and protect the community from fraud.";
const SECONDARY_TOOLTIP =
  "A second form of ID strengthens verification and helps us comply with federal requirements.";

export const IDVerification = ({
  onComplete,
  onSkip,
  embedded = false,
  onDataChange,
  value,
  mode = "self",
  economicClass,
}: IDVerificationProps) => {
  const [idType1, setIdType1] = useState<string>(value?.idType1 ?? "");
  const [file1, setFile1] = useState<File | null>(value?.file1 ?? null);
  const [idType2, setIdType2] = useState<string>(value?.idType2 ?? "");
  const [file2, setFile2] = useState<File | null>(value?.file2 ?? null);
  const [dragActive, setDragActive] = useState<1 | 2 | null>(null);
  const [manualEntry, setManualEntry] = useState<boolean>(value?.manualEntry ?? false);
  const [manualId1, setManualId1] = useState({ number: "", issuingState: "", expiryDate: "" });
  const [manualId2, setManualId2] = useState({ number: "", issuingState: "", expiryDate: "" });
  /** Blocks click-through from reopening the OS file picker right after selection. */
  const suppressPickerRef = useRef(false);
  const activePickerRef = useRef<DocumentPickerSession | null>(null);
  const manualContentRef = useRef<HTMLDivElement>(null);
  const dragDepthRef = useRef<{ 1: number; 2: number }>({ 1: 0, 2: 0 });
  const fileDragSessionRef = useRef(false);
  const reducedMotion = useReducedMotion();

  const dismissFilePicker = useCallback(() => {
    activePickerRef.current?.dismiss();
    activePickerRef.current = null;
    releaseFilePickerFocus();
    suppressPickerRef.current = true;
    window.setTimeout(() => {
      suppressPickerRef.current = false;
    }, 1500);
  }, []);

  useEffect(() => {
    const preventWindowDropBlock = (e: DragEvent) => {
      if (e.dataTransfer?.types.includes("Files")) {
        e.preventDefault();
      }
    };
    const cancelPickerOnFileDrag = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes("Files")) return;
      if (fileDragSessionRef.current) return;
      fileDragSessionRef.current = true;
      dismissFilePicker();
    };
    const endFileDragSession = () => {
      fileDragSessionRef.current = false;
    };
    window.addEventListener("dragover", preventWindowDropBlock);
    window.addEventListener("dragenter", cancelPickerOnFileDrag);
    window.addEventListener("drop", endFileDragSession);
    window.addEventListener("dragend", endFileDragSession);
    return () => {
      window.removeEventListener("dragover", preventWindowDropBlock);
      window.removeEventListener("dragenter", cancelPickerOnFileDrag);
      window.removeEventListener("drop", endFileDragSession);
      window.removeEventListener("dragend", endFileDragSession);
    };
  }, [dismissFilePicker]);

  useEffect(() => () => dismissFilePicker(), [dismissFilePicker]);

  useEffect(() => {
    if (value?.manualEntry !== undefined) {
      setManualEntry(value.manualEntry);
    }
  }, [value?.manualEntry]);

  useEffect(() => {
    if (!embedded || !manualEntry) return;
    window.requestAnimationFrame(() => {
      manualContentRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "nearest",
      });
    });
  }, [manualEntry, embedded, reducedMotion]);

  const isParentMode = mode === "parent";
  const primaryLabel = isParentMode ? "Parent/Guardian ID" : "Primary Government ID";
  const secondaryLabel = isParentMode ? "Secondary Parent/Guardian ID (optional)" : "Secondary ID";
  const primaryTooltip = isParentMode
    ? "Upload a government-issued photo ID for your parent or guardian to verify consent."
    : PRIMARY_TOOLTIP;
  const secondaryTooltip = isParentMode
    ? "An optional second ID for your parent or guardian."
    : SECONDARY_TOOLTIP;

  const idTypes = [
    { value: "drivers_license", label: "Driver's License" },
    { value: "state_id", label: "State ID" },
    { value: "passport", label: "Passport" },
    { value: "national_id", label: "National ID" },
    { value: "military_id", label: "Military ID" },
    { value: "other", label: "Other Government ID" },
  ];

  useEffect(() => {
    onDataChange?.({ idType1, file1, idType2, file2, manualEntry });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idType1, file1, idType2, file2, manualEntry]);

  const isAllowedFile = (file: File) =>
    file.type.startsWith("image/") ||
    file.type === "application/pdf" ||
    /\.(jpe?g|png|gif|webp|bmp|heic|heif|pdf)$/i.test(file.name);

  const handleDragEnter = useCallback(
    (e: React.DragEvent, slot: 1 | 2) => {
      e.preventDefault();
      e.stopPropagation();
      if (!e.dataTransfer.types.includes("Files")) return;

      dragDepthRef.current[slot] += 1;
      setDragActive(slot);
      dismissFilePicker();
    },
    [dismissFilePicker]
  );

  const handleDragOver = useCallback((e: React.DragEvent, slot: 1 | 2) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.types.includes("Files")) {
      e.dataTransfer.dropEffect = "copy";
      setDragActive(slot);
    }
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent, slot: 1 | 2) => {
    e.preventDefault();
    e.stopPropagation();
    dragDepthRef.current[slot] = Math.max(0, dragDepthRef.current[slot] - 1);
    if (dragDepthRef.current[slot] === 0) {
      setDragActive(null);
    }
  }, []);

  const acceptFile = useCallback(
    (file: File, slot: 1 | 2) => {
      dismissFilePicker();

      if (!isAllowedFile(file)) {
        toast.error("Please upload an image or PDF file");
        return;
      }

      dragDepthRef.current[1] = 0;
      dragDepthRef.current[2] = 0;
      setDragActive(null);

      if (slot === 1) {
        setFile1(file);
        toast.success("Primary ID uploaded");
      } else {
        setFile2(file);
        toast.success("Secondary ID uploaded");
      }

      releaseFilePickerFocus();
    },
    [dismissFilePicker]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent, slot: 1 | 2) => {
      e.preventDefault();
      e.stopPropagation();
      dismissFilePicker();
      dragDepthRef.current[slot] = 0;
      setDragActive(null);

      const files = e.dataTransfer.files;
      if (files?.[0]) {
        acceptFile(files[0], slot);
      }
    },
    [acceptFile, dismissFilePicker]
  );

  const openFilePicker = useCallback(
    (slot: 1 | 2) => {
      if (suppressPickerRef.current || activePickerRef.current) return;

      dismissFilePicker();

      const { promise, session } = openDocumentFilePicker();
      activePickerRef.current = session;

      void promise.then((file) => {
        if (activePickerRef.current === session) {
          activePickerRef.current = null;
        }
        if (file) {
          acceptFile(file, slot);
        }
      });
    },
    [acceptFile, dismissFilePicker]
  );

  const handleSubmit = () => {
    if (manualEntry) {
      if (!idType1 || !manualId1.number) {
        toast.error("Please provide at least one form of ID information");
        return;
      }
      const id1Text = `Type: ${idType1}\nNumber: ${manualId1.number}\nIssuing State/Country: ${manualId1.issuingState}\nExpiry: ${manualId1.expiryDate}`;
      const id1Blob = new Blob([id1Text], { type: "text/plain" });
      const id1File = new File([id1Blob], `id1-manual-${Date.now()}.txt`, { type: "text/plain" });

      let id2File: File | undefined;
      if (idType2 && manualId2.number) {
        const id2Text = `Type: ${idType2}\nNumber: ${manualId2.number}\nIssuing State/Country: ${manualId2.issuingState}\nExpiry: ${manualId2.expiryDate}`;
        const id2Blob = new Blob([id2Text], { type: "text/plain" });
        id2File = new File([id2Blob], `id2-manual-${Date.now()}.txt`, { type: "text/plain" });
      }

      onComplete?.({
        idType1,
        file1: id1File,
        idType2: idType2 || undefined,
        file2: id2File,
      });
    } else {
      if (!idType1 || !file1) {
        toast.error("Please upload at least one form of ID");
        return;
      }

      onComplete?.({
        idType1,
        file1,
        idType2: idType2 || undefined,
        file2: file2 || undefined,
      });
    }
  };

  const renderManualEntry = (slot: 1 | 2) => {
    const manualData = slot === 1 ? manualId1 : manualId2;
    const setManualData = slot === 1 ? setManualId1 : setManualId2;
    const idType = slot === 1 ? idType1 : idType2;
    const setIdType = slot === 1 ? setIdType1 : setIdType2;
    const isPrimary = slot === 1;
    const label = isPrimary ? primaryLabel : secondaryLabel;
    const tooltip = isPrimary ? primaryTooltip : secondaryTooltip;

    return (
      <Card className="p-5 space-y-4">
        <Label className="text-base font-semibold flex items-center">
          {label} {isPrimary && <span className="text-destructive ml-0.5">*</span>}
          <FieldTooltip text={tooltip} faqLink="identity-verification" />
        </Label>

        <Select value={idType} onValueChange={setIdType}>
          <SelectTrigger>
            <SelectValue placeholder="Select ID type" />
          </SelectTrigger>
          <SelectContent>
            {idTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div>
          <Label>
            ID Number {isPrimary && <span className="text-destructive">*</span>}
          </Label>
          <Input
            placeholder="Enter ID number"
            value={manualData.number}
            onChange={(e) => setManualData({ ...manualData, number: e.target.value })}
            required={isPrimary}
          />
        </div>

        <div>
          <Label>Issuing State/Country</Label>
          <Input
            placeholder="e.g., California, Texas"
            value={manualData.issuingState}
            onChange={(e) => setManualData({ ...manualData, issuingState: e.target.value })}
          />
        </div>

        <div>
          <Label>Expiry Date</Label>
          <Input
            type="date"
            value={manualData.expiryDate}
            onChange={(e) => setManualData({ ...manualData, expiryDate: e.target.value })}
          />
        </div>
      </Card>
    );
  };

  const renderUploadZone = (slot: 1 | 2) => {
    const file = slot === 1 ? file1 : file2;
    const idType = slot === 1 ? idType1 : idType2;
    const setIdType = slot === 1 ? setIdType1 : setIdType2;
    const setFile = slot === 1 ? setFile1 : setFile2;
    const isPrimary = slot === 1;
    const label = isPrimary ? primaryLabel : secondaryLabel;
    const tooltip = isPrimary ? primaryTooltip : secondaryTooltip;

    return (
      <Card className="p-5 space-y-4">
        <Label className="text-base font-semibold flex items-center">
          {label} {isPrimary && <span className="text-destructive ml-0.5">*</span>}
          <FieldTooltip text={tooltip} faqLink="identity-verification" />
        </Label>

        <Select value={idType} onValueChange={setIdType}>
          <SelectTrigger>
            <SelectValue placeholder="Select ID type" />
          </SelectTrigger>
          <SelectContent>
            {idTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {!file ? (
          <>
            <div
              className={cn(
                "border-2 border-dashed rounded-xl p-8 text-center transition-colors",
                dragActive === slot
                  ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                  : "border-muted-foreground/25"
              )}
              onDragEnter={(e) => handleDragEnter(e, slot)}
              onDragOver={(e) => handleDragOver(e, slot)}
              onDragLeave={(e) => handleDragLeave(e, slot)}
              onDrop={(e) => handleDrop(e, slot)}
            >
              <Upload
                className={cn(
                  "w-10 h-10 mx-auto mb-3",
                  dragActive === slot ? "text-primary" : "text-muted-foreground"
                )}
              />
              <p className="text-sm text-muted-foreground mb-1">
                {dragActive === slot ? "Release to upload" : "Drag and drop your file here"}
              </p>
              <p className="text-xs text-muted-foreground mb-3">
                JPG, PNG, or PDF — uploads instantly on release
              </p>
              <Button
                type="button"
                variant="outline"
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  openFilePicker(slot);
                }}
              >
                Browse files
              </Button>
            </div>
          </>
        ) : (
          <UploadedDocumentPreview file={file} onRemove={() => setFile(null)} />
        )}
      </Card>
    );
  };

  return (
    <div className="space-y-5">
      {!embedded && (
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-2">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <h2 className="text-3xl font-bold">
            {isParentMode ? "Parent/Guardian Verification" : "Identity Verification"}
          </h2>
          <p className="text-muted-foreground">
            {isParentMode
              ? "Upload your parent or guardian's identification document"
              : manualEntry
                ? "Enter your ID information manually"
                : "Upload 2 forms of ID for secure platform access"}
          </p>
          <p className="text-xs text-muted-foreground">
            Required for communication features and professional services
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setManualEntry(false)}
          className={cn(
            "flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200",
            !manualEntry ? registrationCardSelectedClass : registrationCardUnselectedClass
          )}
        >
          <span
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-semibold tabular-nums",
              !manualEntry
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            1
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              <FileUp className="h-4 w-4 shrink-0 text-primary" aria-hidden />
              Upload files
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">
              Drag & drop or browse
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setManualEntry(true)}
          className={cn(
            "flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200",
            manualEntry ? registrationCardSelectedClass : registrationCardUnselectedClass
          )}
        >
          <span
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-semibold tabular-nums",
              manualEntry
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            2
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              <PenLine className="h-4 w-4 shrink-0 text-primary" aria-hidden />
              Manual entry
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">
              Type ID details instead
            </span>
          </span>
        </button>
      </div>

      <div ref={manualContentRef} className="flex flex-col gap-4">
        {manualEntry ? (
          <>
            {renderManualEntry(1)}
            {!isParentMode && renderManualEntry(2)}
            {economicClass && (
              <EconomicClassManualSection
                value={economicClass.value}
                onChange={economicClass.onChange}
                fieldTooltips={economicClass.fieldTooltips}
              />
            )}
          </>
        ) : (
          <>
            {renderUploadZone(1)}
            {!isParentMode && renderUploadZone(2)}
          </>
        )}
      </div>

      {!embedded && (
        <>
          <div className="flex gap-4">
            <Button onClick={handleSubmit} className="flex-1" size="lg">
              Complete Verification
            </Button>
            {onSkip && (
              <Button onClick={onSkip} variant="outline" className="flex-1" size="lg">
                Skip for Now
              </Button>
            )}
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Your documents are encrypted and stored securely. They will only be used for
            verification purposes.
          </p>
        </>
      )}
    </div>
  );
};
