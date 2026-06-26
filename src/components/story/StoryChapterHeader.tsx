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
import { MENU_ITEMS } from "./storyChapterHeaderConstants";
import type { StoryChapterHeaderProps } from "./storyChapterHeaderTypes";
import { TBtn } from "./storyChapterToolbarPrimitives";
import {
  PrimaryToolbar,
  FullFormattingToolbar,
  SyncStatusBar,
} from "./storyChapterToolbarBars";
import { ChapterDropdown, PerspectiveDropdown } from "./storyChapterDropdowns";

export type { StoryChapterHeaderProps } from "./storyChapterHeaderTypes";

export function StoryChapterHeader({
  saving,
  lastSyncedAt,
  zoom,
  onZoomChange,
  stylePreset,
  onStylePresetChange,
  fontFamily,
  onFontFamilyChange,
  fontSize,
  onFontSizeChange,
  onFindChapter,
  onAddChapter,
  onRemoveChapter,
  selectedPerspective,
  onPerspectiveChange,
  onExec,
  onInsertChecklist,
  onSave,
  onNewDocument,
  onOpenDrive,
  onPrint,
  menuContent,
}: StoryChapterHeaderProps) {
    return (
      <div className="sticky top-0 z-20 border-b border-[#dadce0] bg-[#f9fbfd]">
        {/* Row 1 — compact primary toolbar */}
        <PrimaryToolbar
          stylePreset={stylePreset}
          onStylePresetChange={onStylePresetChange}
          fontFamily={fontFamily}
          onFontFamilyChange={onFontFamilyChange}
          onExec={onExec}
          onInsertChecklist={onInsertChecklist}
          onPrint={onPrint}
          onSave={onSave}
          onOpenDrive={onOpenDrive}
        />
  
        {/* Row 2 — menu bar + full formatting toolbar */}
        <FullFormattingToolbar
          zoom={zoom}
          onZoomChange={onZoomChange}
          stylePreset={stylePreset}
          onStylePresetChange={onStylePresetChange}
          fontFamily={fontFamily}
          onFontFamilyChange={onFontFamilyChange}
          fontSize={fontSize}
          onFontSizeChange={onFontSizeChange}
          onExec={onExec}
          menuContent={menuContent}
        />
  
        {/* Row 3 — lists, chapter/perspective, sync status */}
        <div className="flex flex-wrap items-center gap-0.5 px-2 py-1.5 sm:px-3">
          <TBtn icon={List} label="Bullets" onClick={() => onExec("insertUnorderedList")} />
          <TBtn icon={ListOrdered} label="Numbered" onClick={() => onExec("insertOrderedList")} />
          <ChecklistToolbarDropdown onSelect={onInsertChecklist} />
          <TBtn icon={IndentDecrease} label="Decrease indent" onClick={() => onExec("outdent")} />
          <TBtn icon={IndentIncrease} label="Increase indent" onClick={() => onExec("indent")} />
          <TBtn icon={RemoveFormatting} label="Clear formatting" onClick={() => onExec("removeFormat")} />
          <Separator orientation="vertical" className="mx-1.5 h-6 bg-[#dadce0]" />
          <ChapterDropdown
            onFindChapter={onFindChapter}
            onAddChapter={onAddChapter}
            onRemoveChapter={onRemoveChapter}
          />
          <PerspectiveDropdown
            selectedPerspective={selectedPerspective}
            onPerspectiveChange={onPerspectiveChange}
          />
          <div className="ml-auto flex shrink-0 items-center">
            <SyncStatusBar
              saving={saving}
              lastSyncedAt={lastSyncedAt}
              onNewDocument={onNewDocument}
              onOpenDrive={onOpenDrive}
              onPrint={onPrint}
              onSave={onSave}
            />
          </div>
        </div>
      </div>
    );
}

export { MENU_ITEMS };
