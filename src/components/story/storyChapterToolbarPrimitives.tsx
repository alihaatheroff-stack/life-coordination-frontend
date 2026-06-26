import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  ArrowRight,
  BookOpenCheck,
  Bold,
  Check,
  ChevronDown,
  Eye,
  FilePlus,
  Glasses,
  Image,
  IndentDecrease,
  IndentIncrease,
  Italic,
  Link,
  List,
  ListOrdered,
  MessageSquare,
  Minus,
  MoreVertical,
  Plus,
  Printer,
  Redo,
  RemoveFormatting,
  Search,
  Strikethrough,
  Trash2,
  Underline,
  Undo,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { StorySectionsDropdown } from "@/components/story/StorySectionsDropdown";
import { HighlightColorPicker, TextColorPicker } from "@/components/story/EditorColorPicker";
import { useStorySections } from "@/components/story/StorySectionsContext";
import { toast } from "sonner";
import { ChecklistToolbarDropdown } from "@/components/future-planner/ChecklistToolbarDropdown";
import type { ChecklistStyle } from "@/lib/plannerChecklist";
import {
  MENU_ITEMS,
  FONT_OPTIONS,
  ZOOM_OPTIONS,
  STYLE_PRESETS,
  styleLabel,
  TOOLBAR_SELECT_TRIGGER,
  TOOLBAR_DROPDOWN_CONTENT,
  TOOLBAR_DROPDOWN_ITEM,
} from "./storyChapterHeaderConstants";

export function ToolbarMenuAction({
  icon: Icon,
  label,
  onClick,
}: {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={TOOLBAR_DROPDOWN_ITEM}
    >
      <Icon className="h-4 w-4 shrink-0" />
      {label}
    </button>
  );
}

export function ToolbarPopoverMenu({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType;
  label: string;
  children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-sm border-0 bg-transparent px-2 text-xs font-normal text-[#444746] shadow-none transition-colors hover:bg-[#e8eaed] hover:text-[#444746] focus-visible:outline-none focus-visible:ring-0 data-[state=open]:bg-[#e8eaed] data-[state=open]:text-[#444746]"
        >
          <Icon className="h-4 w-4 shrink-0 stroke-[1.75]" />
          {label}
          <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-60" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className={cn(TOOLBAR_DROPDOWN_CONTENT, "w-auto p-1.5")}
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        {children(close)}
      </PopoverContent>
    </Popover>
  );
}

export function FontSelect({
  value,
  onChange,
  onExec,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  onExec: (cmd: string, val?: string) => void;
  className?: string;
}) {
  return (
    <Select
      value={value}
      onValueChange={(v) => {
        onChange(v);
        onExec("fontName", v);
      }}
    >
      <SelectTrigger className={cn(TOOLBAR_SELECT_TRIGGER, className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {FONT_OPTIONS.map((font) => (
          <SelectItem key={font} value={font} style={{ fontFamily: font }}>
            {font}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function StyleSelect({
  value,
  onChange,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={cn(TOOLBAR_SELECT_TRIGGER, className)}>
        <SelectValue>{styleLabel(value)}</SelectValue>
      </SelectTrigger>
      <SelectContent className="min-w-[180px]">
        {STYLE_PRESETS.map((preset) => (
          <SelectItem key={preset.value} value={preset.value} className="py-2">
            <span className={preset.previewClass}>{preset.label}</span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function ZoomSelect({
  value,
  onChange,
  className,
}: {
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={cn(TOOLBAR_SELECT_TRIGGER, className)}>
        <SelectValue>{value}%</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {ZOOM_OPTIONS.map((z) => (
          <SelectItem key={z} value={z}>
            {z}%
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function TBtn({
  icon: Icon,
  label,
  onClick,
  children,
}: {
  icon?: React.ElementType;
  label: string;
  onClick?: () => void;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-[#444746] transition-colors hover:bg-[#e8eaed]"
    >
      {children ?? (Icon ? <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} /> : null)}
    </button>
  );
}
