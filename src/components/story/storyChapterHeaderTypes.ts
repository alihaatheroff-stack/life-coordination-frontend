import type { ReactNode } from "react";
import type { ChecklistStyle } from "@/lib/plannerChecklist";
import { MENU_ITEMS } from "./storyChapterHeaderConstants";

export type StoryChapterHeaderProps = {
  saving: boolean;
  lastSyncedAt: Date | null;
  zoom: string;
  onZoomChange: (value: string) => void;
  stylePreset: string;
  onStylePresetChange: (value: string) => void;
  fontFamily: string;
  onFontFamilyChange: (value: string) => void;
  fontSize: string;
  onFontSizeChange: (value: string) => void;
  onFindChapter: () => void;
  onAddChapter: () => void;
  onRemoveChapter: () => void;
  selectedPerspective: string;
  onPerspectiveChange: (id: string) => void;
  onExec: (cmd: string, value?: string) => void;
  onInsertChecklist: (style: ChecklistStyle) => void;
  onSave: () => void;
  onNewDocument: () => void;
  onOpenDrive: () => void;
  onPrint: () => void;
  menuContent: (menu: (typeof MENU_ITEMS)[number]) => React.ReactNode;
};
