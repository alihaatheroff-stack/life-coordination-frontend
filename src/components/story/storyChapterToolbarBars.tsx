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
  TOOLBAR_SELECT_TRIGGER,
} from "./storyChapterHeaderConstants";
import {
  ToolbarMenuAction,
  ToolbarPopoverMenu,
  FontSelect,
  StyleSelect,
  ZoomSelect,
  TBtn,
} from "./storyChapterToolbarPrimitives";

export function formatSyncTime(date: Date) {
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function SyncStatusBar({
  saving,
  lastSyncedAt,
  onNewDocument,
  onOpenDrive,
  onPrint,
  onSave,
}: {
  saving: boolean;
  lastSyncedAt: Date | null;
  onNewDocument: () => void;
  onOpenDrive: () => void;
  onPrint: () => void;
  onSave: () => void;
}) {
  return (
    <div className="flex items-center gap-1.5 text-[#5f6368]">
      {saving ? (
        <span className="px-1 text-xs">Saving…</span>
      ) : lastSyncedAt ? (
        <span className="flex items-center gap-1.5 px-1 text-xs">
          <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#188038]">
            <Check className="h-3 w-3 stroke-[3] text-white" />
          </span>
          Synced - {formatSyncTime(lastSyncedAt)}
        </span>
      ) : (
        <span className="px-1 text-xs">Draft</span>
      )}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-[#5f6368] hover:bg-[#f1f3f4]"
        title="New document"
        onClick={onNewDocument}
      >
        <FilePlus className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 gap-1 px-2 text-xs font-normal text-[#5f6368] hover:bg-[#f1f3f4]"
        onClick={onOpenDrive}
      >
        <ArrowRight className="h-4 w-4" />
        Open
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 text-[#5f6368] hover:bg-[#f1f3f4]"
        title="Preview"
        onClick={onPrint}
      >
        <Eye className="h-4 w-4" />
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-[#5f6368] hover:bg-[#f1f3f4]">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={onSave}>Save</DropdownMenuItem>
          <DropdownMenuItem onClick={onOpenDrive}>Open in LC Drive</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export function MenuBar({
  menuContent,
}: {
  menuContent: (menu: (typeof MENU_ITEMS)[number]) => React.ReactNode;
}) {
  return (
    <>
      {MENU_ITEMS.map((menu) => (
        <DropdownMenu key={menu}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 shrink-0 rounded-sm px-2.5 text-[13px] font-normal text-[#202124] hover:bg-[#e8eaed]"
            >
              {menu}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">{menuContent(menu)}</DropdownMenuContent>
        </DropdownMenu>
      ))}
      <Separator orientation="vertical" className="mx-0.5 h-5 shrink-0 bg-[#dadce0]" />
    </>
  );
}

export function PrimaryToolbar({
  stylePreset,
  onStylePresetChange,
  fontFamily,
  onFontFamilyChange,
  onExec,
  onInsertChecklist,
  onPrint,
  onSave,
  onOpenDrive,
}: {
  stylePreset: string;
  onStylePresetChange: (value: string) => void;
  fontFamily: string;
  onFontFamilyChange: (value: string) => void;
  onExec: (cmd: string, value?: string) => void;
  onInsertChecklist: (style: ChecklistStyle) => void;
  onPrint: () => void;
  onSave: () => void;
  onOpenDrive: () => void;
}) {
  const pickLink = () => {
    const url = prompt("Enter URL");
    if (url) onExec("createLink", url);
  };

  const pickImage = () => {
    const url = prompt("Image URL");
    if (url) onExec("insertImage", url);
  };

  return (
    <div className="flex items-center gap-0.5 overflow-x-auto border-b border-[#e8eaed] px-2 py-1 sm:px-3">
      <TBtn icon={Search} label="Search" onClick={() => toast.info("Search coming soon")} />
      <TBtn icon={Undo} label="Undo" onClick={() => onExec("undo")} />
      <TBtn icon={Redo} label="Redo" onClick={() => onExec("redo")} />
      <TBtn icon={Printer} label="Print" onClick={onPrint} />
      <Separator orientation="vertical" className="mx-1 h-5 bg-[#dadce0]" />
      <StyleSelect value={stylePreset} onChange={onStylePresetChange} className="w-[108px]" />
      <FontSelect
        value={fontFamily}
        onChange={onFontFamilyChange}
        onExec={onExec}
        className="w-[88px]"
      />
      <Separator orientation="vertical" className="mx-1 h-5 bg-[#dadce0]" />
      <TBtn icon={Bold} label="Bold" onClick={() => onExec("bold")} />
      <TBtn icon={Italic} label="Italic" onClick={() => onExec("italic")} />
      <TBtn icon={Underline} label="Underline" onClick={() => onExec("underline")} />
      <TextColorPicker letter="T" onSelect={(color) => onExec("foreColor", color)} />
      <TBtn icon={Link} label="Link" onClick={pickLink} />
      <TBtn icon={Image} label="Image" onClick={pickImage} />
      <TBtn icon={AlignLeft} label="Align left" onClick={() => onExec("justifyLeft")} />
      <ChecklistToolbarDropdown onSelect={onInsertChecklist} />
      <TBtn icon={List} label="Bullets" onClick={() => onExec("insertUnorderedList")} />
      <TBtn icon={ListOrdered} label="Numbered" onClick={() => onExec("insertOrderedList")} />
      <div className="ml-auto flex shrink-0 items-center gap-1.5 pl-2">
        <StorySectionsDropdown />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-[#5f6368] hover:bg-[#e8eaed]">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onSave}>Save</DropdownMenuItem>
            <DropdownMenuItem onClick={onOpenDrive}>Open in LC Drive</DropdownMenuItem>
            <DropdownMenuItem onClick={onPrint}>Print</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export function FullFormattingToolbar({
  zoom,
  onZoomChange,
  stylePreset,
  onStylePresetChange,
  fontFamily,
  onFontFamilyChange,
  fontSize,
  onFontSizeChange,
  onExec,
  menuContent,
}: {
  zoom: string;
  onZoomChange: (value: string) => void;
  stylePreset: string;
  onStylePresetChange: (value: string) => void;
  fontFamily: string;
  onFontFamilyChange: (value: string) => void;
  fontSize: string;
  onFontSizeChange: (value: string) => void;
  onExec: (cmd: string, value?: string) => void;
  menuContent: (menu: (typeof MENU_ITEMS)[number]) => React.ReactNode;
}) {
  const pickLink = () => {
    const url = prompt("Enter URL");
    if (url) onExec("createLink", url);
  };

  const pickImage = () => {
    const url = prompt("Image URL");
    if (url) onExec("insertImage", url);
  };

  return (
    <div className="flex items-center gap-0.5 overflow-x-auto border-b border-[#e8eaed] px-2 py-1 sm:px-3">
      <MenuBar menuContent={menuContent} />
      <TextColorPicker letter="A" onSelect={(color) => onExec("foreColor", color)} />
      <HighlightColorPicker variant="paintbrush" onSelect={(color) => onExec("backColor", color)} />
      <Separator orientation="vertical" className="mx-0.5 h-5 bg-[#dadce0]" />
      <ZoomSelect value={zoom} onChange={onZoomChange} className="w-[72px]" />
      <StyleSelect value={stylePreset} onChange={onStylePresetChange} className="w-[116px]" />
      <FontSelect
        value={fontFamily}
        onChange={onFontFamilyChange}
        onExec={onExec}
        className="w-[148px]"
      />
      <div className="flex items-center gap-0.5 rounded-sm border border-[#dadce0] bg-white px-0.5">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-[#444746] hover:bg-[#e8eaed]"
          onClick={() => onFontSizeChange(String(Math.max(8, Number(fontSize) - 1)))}
        >
          <Minus className="h-3.5 w-3.5" />
        </Button>
        <span className="min-w-[22px] text-center text-xs tabular-nums text-[#202124]">{fontSize}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-[#444746] hover:bg-[#e8eaed]"
          onClick={() => onFontSizeChange(String(Math.min(36, Number(fontSize) + 1)))}
        >
          <Plus className="h-3.5 w-3.5" />
        </Button>
      </div>
      <Separator orientation="vertical" className="mx-0.5 h-5 bg-[#dadce0]" />
      <TBtn icon={Bold} label="Bold" onClick={() => onExec("bold")} />
      <TBtn icon={Italic} label="Italic" onClick={() => onExec("italic")} />
      <TBtn icon={Underline} label="Underline" onClick={() => onExec("underline")} />
      <TBtn icon={Strikethrough} label="Strikethrough" onClick={() => onExec("strikeThrough")} />
      <TextColorPicker letter="T" onSelect={(color) => onExec("foreColor", color)} />
      <HighlightColorPicker onSelect={(color) => onExec("backColor", color)} />
      <TBtn icon={Link} label="Link" onClick={pickLink} />
      <TBtn icon={MessageSquare} label="Comment" onClick={() => toast.info("Comments coming soon")} />
      <TBtn icon={Image} label="Image" onClick={pickImage} />
      <Separator orientation="vertical" className="mx-0.5 h-5 bg-[#dadce0]" />
      <TBtn icon={AlignLeft} label="Align left" onClick={() => onExec("justifyLeft")} />
      <TBtn icon={AlignCenter} label="Center" onClick={() => onExec("justifyCenter")} />
      <TBtn icon={AlignRight} label="Align right" onClick={() => onExec("justifyRight")} />
      <TBtn icon={AlignJustify} label="Justify" onClick={() => onExec("justifyFull")} />
    </div>
  );
}
