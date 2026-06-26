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
import { ToolbarMenuAction, ToolbarPopoverMenu } from "./storyChapterToolbarPrimitives";

export function ChapterDropdown({
  onFindChapter,
  onAddChapter,
  onRemoveChapter,
}: {
  onFindChapter: () => void;
  onAddChapter: () => void;
  onRemoveChapter: () => void;
}) {
  return (
    <ToolbarPopoverMenu icon={BookOpenCheck} label="Chapter">
      {(close) => (
        <>
          <ToolbarMenuAction
            icon={Search}
            label="Find chapter"
            onClick={() => {
              close();
              onFindChapter();
            }}
          />
          <ToolbarMenuAction
            icon={Plus}
            label="Add chapter"
            onClick={() => {
              close();
              onAddChapter();
            }}
          />
          <ToolbarMenuAction
            icon={Trash2}
            label="Remove chapter"
            onClick={() => {
              close();
              onRemoveChapter();
            }}
          />
        </>
      )}
    </ToolbarPopoverMenu>
  );
}

export function PerspectiveDropdown({
  selectedPerspective,
  onPerspectiveChange,
}: {
  selectedPerspective: string;
  onPerspectiveChange: (id: string) => void;
}) {
  const storySections = useStorySections();

  return (
    <ToolbarPopoverMenu icon={Glasses} label="Perspective">
      {(close) => (
        <>
          <ToolbarMenuAction
            icon={Search}
            label="Find perspective"
            onClick={() => {
              close();
              const current = storySections.sections.find((s) => s.id === selectedPerspective);
              const query = prompt("Find perspective", current?.title ?? "");
              if (query) {
                const match = storySections.sections.find((s) =>
                  s.title.toLowerCase().includes(query.toLowerCase())
                );
                if (match) {
                  onPerspectiveChange(match.id);
                  storySections.setActiveSectionId(match.id);
                  toast.success(`Switched to ${match.title}`);
                } else {
                  toast.error("No matching perspective found");
                }
              }
            }}
          />
          <ToolbarMenuAction
            icon={Plus}
            label="Add perspective"
            onClick={() => {
              close();
              storySections.addSection();
            }}
          />
          <ToolbarMenuAction
            icon={Trash2}
            label="Remove perspective"
            onClick={() => {
              close();
              storySections.removeSection();
            }}
          />
        </>
      )}
    </ToolbarPopoverMenu>
  );
}
