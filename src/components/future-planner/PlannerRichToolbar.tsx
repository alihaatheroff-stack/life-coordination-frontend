import {
  Search,
  Undo,
  Redo,
  Printer,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Link,
  Image,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SlotFontSizeToggle } from "@/components/future-planner/SlotFontSizeToggle";
import { ChecklistToolbarDropdown } from "@/components/future-planner/ChecklistToolbarDropdown";
import { HighlightColorPicker, TextColorPicker } from "@/components/story/EditorColorPicker";
import { PLANNED_FONT_FAMILIES } from "@/lib/plannerEditorCommands";
import type { ChecklistStyle } from "@/lib/plannerSlotTasks";

function ToolbarButton({
  icon: Icon,
  label,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      title={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

type PlannerRichToolbarProps = {
  zoom: string;
  onZoomChange: (value: string) => void;
  slotFontSize: number;
  onFontSizeChange: (value: number) => void;
  stylePreset: string;
  onStylePresetChange: (value: string) => void;
  fontFamily: string;
  onFontFamilyChange: (value: string) => void;
  onCaptureToolbarSelection: () => void;
  onSearch: () => void;
  onRunCmd: (cmd: string, val?: string) => void;
  onChecklistSelect: (style: ChecklistStyle) => void;
  onChecklistTriggerPointerDown: () => void;
  onInsertLink: () => void;
  onInsertImage: () => void;
};

export function PlannerRichToolbar({
  zoom,
  onZoomChange,
  slotFontSize,
  onFontSizeChange,
  stylePreset,
  onStylePresetChange,
  fontFamily,
  onFontFamilyChange,
  onCaptureToolbarSelection,
  onSearch,
  onRunCmd,
  onChecklistSelect,
  onChecklistTriggerPointerDown,
  onInsertLink,
  onInsertImage,
}: PlannerRichToolbarProps) {
  return (
    <div
      className="flex w-full items-center justify-between gap-0.5 border-t border-border/40 px-3 py-1.5 sm:px-6"
      onPointerDownCapture={onCaptureToolbarSelection}
      onMouseDown={(e) => e.preventDefault()}
    >
      <div className="flex shrink-0 items-center gap-0.5">
        <ToolbarButton icon={Search} label="Search" onClick={onSearch} />
        <ToolbarButton icon={Undo} label="Undo" onClick={() => onRunCmd("undo")} />
        <ToolbarButton icon={Redo} label="Redo" onClick={() => onRunCmd("redo")} />
        <ToolbarButton icon={Printer} label="Print" onClick={() => window.print()} />
      </div>
      <div className="mx-1 h-5 w-px shrink-0 bg-border" />
      <div className="flex shrink-0 items-center gap-0.5">
        <Select value={zoom} onValueChange={onZoomChange}>
          <SelectTrigger
            className="h-8 w-[72px] border-none text-xs shadow-none"
            onMouseDown={(e) => e.preventDefault()}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {["75", "90", "100", "110", "125"].map((z) => (
              <SelectItem key={z} value={z}>
                {z}%
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <SlotFontSizeToggle value={slotFontSize} onChange={onFontSizeChange} compact />
        <Select value={stylePreset} onValueChange={onStylePresetChange}>
          <SelectTrigger
            className="h-8 w-[88px] border-none text-xs shadow-none"
            onMouseDown={(e) => e.preventDefault()}
          >
            <SelectValue placeholder="Normal" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="normal">Normal</SelectItem>
            <SelectItem value="heading">Heading</SelectItem>
            <SelectItem value="subheading">Subheading</SelectItem>
          </SelectContent>
        </Select>
        <Select value={fontFamily} onValueChange={onFontFamilyChange}>
          <SelectTrigger
            className="h-8 w-[80px] border-none text-xs shadow-none"
            onMouseDown={(e) => e.preventDefault()}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent onCloseAutoFocus={(e) => e.preventDefault()}>
            {PLANNED_FONT_FAMILIES.map((f) => (
              <SelectItem key={f} value={f} onPointerDown={(e) => e.preventDefault()}>
                {f}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="mx-1 h-5 w-px shrink-0 bg-border" />
      <div className="flex shrink-0 items-center gap-0.5">
        <ToolbarButton icon={Bold} label="Bold" onClick={() => onRunCmd("bold")} />
        <ToolbarButton icon={Italic} label="Italic" onClick={() => onRunCmd("italic")} />
        <ToolbarButton icon={Underline} label="Underline" onClick={() => onRunCmd("underline")} />
        <ToolbarButton icon={Strikethrough} label="Strikethrough" onClick={() => onRunCmd("strikeThrough")} />
        <TextColorPicker letter="A" onSelect={(color) => onRunCmd("foreColor", color)} />
        <HighlightColorPicker onSelect={(color) => onRunCmd("backColor", color)} />
        <ToolbarButton icon={Link} label="Link" onClick={onInsertLink} />
        <ToolbarButton icon={Image} label="Image" onClick={onInsertImage} />
      </div>
      <div className="mx-1 h-5 w-px shrink-0 bg-border" />
      <div className="flex shrink-0 items-center gap-0.5">
        <ToolbarButton icon={AlignLeft} label="Align left" onClick={() => onRunCmd("justifyLeft")} />
        <ToolbarButton icon={AlignCenter} label="Align center" onClick={() => onRunCmd("justifyCenter")} />
        <ToolbarButton icon={AlignRight} label="Align right" onClick={() => onRunCmd("justifyRight")} />
        <ToolbarButton icon={AlignJustify} label="Justify" onClick={() => onRunCmd("justifyFull")} />
        <ToolbarButton icon={List} label="Bullet list" onClick={() => onRunCmd("insertUnorderedList")} />
        <ToolbarButton icon={ListOrdered} label="Numbered list" onClick={() => onRunCmd("insertOrderedList")} />
        <ChecklistToolbarDropdown
          onSelect={onChecklistSelect}
          onTriggerPointerDown={onChecklistTriggerPointerDown}
        />
      </div>
    </div>
  );
}
