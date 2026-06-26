import { useState } from "react";
import { Check, ChevronDown, ListChecks } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { ChecklistStyle } from "@/lib/plannerChecklist";

function ChecklistStylePreview({ style }: { style: ChecklistStyle }) {
  return (
    <div className="w-[5.5rem] space-y-2 rounded-md border border-border/60 bg-white p-2.5">
      <div className="flex items-center gap-1.5">
        <div className="h-3 w-3 shrink-0 rounded-[3px] border border-muted-foreground/50" />
        <div className="h-1.5 flex-1 rounded-sm bg-muted" />
      </div>
      <div className="flex items-center gap-1.5">
        <div className="flex h-3 w-3 shrink-0 items-center justify-center rounded-[3px] border border-[#3F3697] bg-[#3F3697]">
          <Check className="h-2 w-2 text-white" strokeWidth={3} />
        </div>
        <div
          className={cn(
            "h-1.5 flex-1 rounded-sm bg-muted",
            style === "strike" && "line-through opacity-50"
          )}
        />
      </div>
    </div>
  );
}

interface ChecklistToolbarDropdownProps {
  onSelect: (style: ChecklistStyle) => void;
  onTriggerPointerDown?: () => void;
}

export function ChecklistToolbarDropdown({
  onSelect,
  onTriggerPointerDown,
}: ChecklistToolbarDropdownProps) {
  const [open, setOpen] = useState(false);

  const keepEditorSelection = (e: React.MouseEvent) => {
    onTriggerPointerDown?.();
    e.preventDefault();
  };

  const handleSelect = (style: ChecklistStyle) => {
    onSelect(style);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          title="Checklist"
          onMouseDown={keepEditorSelection}
          className="inline-flex h-8 items-center gap-0 rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <span className="inline-flex h-8 w-7 items-center justify-center">
            <ListChecks className="h-4 w-4" />
          </span>
          <span className="inline-flex h-8 w-4 items-center justify-center pr-0.5">
            <ChevronDown className="h-3 w-3" />
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-2">
        <div className="flex gap-2">
          <button
            type="button"
            title="Checklist with strikethrough"
            onMouseDown={keepEditorSelection}
            onClick={() => handleSelect("strike")}
            className="rounded-md p-1 transition-colors hover:bg-muted"
          >
            <ChecklistStylePreview style="strike" />
          </button>
          <button
            type="button"
            title="Checklist without strikethrough"
            onMouseDown={keepEditorSelection}
            onClick={() => handleSelect("plain")}
            className="rounded-md p-1 transition-colors hover:bg-muted"
          >
            <ChecklistStylePreview style="plain" />
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
