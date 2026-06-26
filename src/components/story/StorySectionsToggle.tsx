import { useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  GripVertical,
  Minus,
  PenLine,
  Plus,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useStorySections } from "@/components/story/StorySectionsContext";
import type { StorySectionDef } from "@/constants/storySections";

const PANEL_WIDTH_PX = 380;

export function StorySectionsRail({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isOpen, isMinimized } = useStorySections();
  const panelOpen = isOpen && !isMinimized;

  return (
    <div
      className={cn(className, "transition-[padding] duration-200 ease-out")}
      style={{ paddingRight: panelOpen ? PANEL_WIDTH_PX : 40 }}
    >
      {children}
    </div>
  );
}

function SectionCard({
  section,
  isActive,
  onWrite,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragging,
}: {
  section: StorySectionDef;
  isActive: boolean;
  onWrite: () => void;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: () => void;
  isDragging: boolean;
}) {
  return (
    <article
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        onWrite();
      }}
      className={cn(
        "cursor-pointer rounded-[10px] border bg-white px-3 py-3.5 transition-all",
        isActive
          ? "border-[#3F3697]/30 shadow-[0_0_0_1px_rgba(63,54,151,0.08)]"
          : "border-[#e5e7eb] shadow-sm",
        isDragging && "opacity-60"
      )}
    >
      <div className="flex gap-2.5">
        <button
          type="button"
          className="mt-0.5 shrink-0 cursor-grab text-[#9ca3af] active:cursor-grabbing"
          aria-label="Drag to reorder"
          tabIndex={-1}
        >
          <GripVertical className="h-4 w-4" strokeWidth={2.25} />
        </button>

        <div
          className="mt-0.5 w-[3px] shrink-0 self-stretch rounded-full"
          style={{ backgroundColor: section.color }}
          aria-hidden
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-2.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#e5e7eb] bg-[#f3f4f6] text-[11px] font-semibold text-[#6b7280]">
              {section.num}
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <h3 className="text-[13px] font-semibold leading-snug text-[#111827]">
                {section.title}
              </h3>
              <p className="mt-0.5 text-[12px] leading-snug text-[#6b7280]">
                {section.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onWrite}
            className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#374151] transition-colors hover:text-[#3F3697]"
          >
            <PenLine className="h-3.5 w-3.5" strokeWidth={2.25} />
            Write from this section
          </button>
        </div>
      </div>
    </article>
  );
}

function StorySectionsPanel() {
  const {
    isOpen,
    isMinimized,
    closePanel,
    minimizePanel,
    removeSection,
    sections,
    activeSectionId,
    writeFromSection,
    addSection,
    reorderSections,
    dragSectionId,
    setDragSectionId,
  } = useStorySections();

  const [dropTargetId, setDropTargetId] = useState<string | null>(null);

  if (!isOpen || isMinimized) return null;

  const handleDrop = (targetId: string) => {
    if (!dragSectionId || dragSectionId === targetId) return;
    const fromIndex = sections.findIndex((s) => s.id === dragSectionId);
    const toIndex = sections.findIndex((s) => s.id === targetId);
    if (fromIndex >= 0 && toIndex >= 0) {
      reorderSections(fromIndex, toIndex);
    }
    setDragSectionId(null);
    setDropTargetId(null);
  };

  return (
    <aside
      className={cn(
        "fixed right-0 top-0 z-[58] flex h-full flex-col",
        "border-l border-[#e5e7eb] bg-white shadow-[-4px_0_24px_rgba(0,0,0,0.06)]"
      )}
      style={{ width: PANEL_WIDTH_PX }}
      aria-label="Story sections panel"
    >
      <div className="flex items-center justify-between border-b border-[#e5e7eb] px-4 py-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[#374151]" strokeWidth={2} />
          <h2 className="text-sm font-semibold text-[#111827]">Story Sections</h2>
        </div>
        <div className="flex items-center gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-[#6b7280] hover:text-[#111827]"
            onClick={addSection}
            aria-label="Add section"
          >
            <Plus className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-[#6b7280] hover:text-[#111827]"
            onClick={removeSection}
            aria-label="Remove section"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-[#6b7280] hover:text-[#111827]"
            onClick={closePanel}
            aria-label="Close panel"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="border-b border-[#f3f4f6] px-4 py-2.5">
        <p className="text-[12px] leading-snug text-[#6b7280]">
          Drag to reorder. Click a section to start writing from it.
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-3 p-3">
          {sections.map((section) => (
            <div
              key={section.id}
              onDragOver={(e) => {
                e.preventDefault();
                setDropTargetId(section.id);
              }}
              className={cn(
                "rounded-[10px] transition-shadow",
                dropTargetId === section.id &&
                  dragSectionId &&
                  dragSectionId !== section.id &&
                  "ring-2 ring-[#3F3697]/20"
              )}
            >
              <SectionCard
                section={section}
                isActive={activeSectionId === section.id}
                isDragging={dragSectionId === section.id}
                onWrite={() => writeFromSection(section.id)}
                onDragStart={() => setDragSectionId(section.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handleDrop(section.id);
                }}
                onDragEnd={() => {
                  setDragSectionId(null);
                  setDropTargetId(null);
                }}
              />
            </div>
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}

export function StorySectionsToggle() {
  const { isOpen, isMinimized, togglePanel, openPanel } = useStorySections();

  const panelVisible = isOpen && !isMinimized;

  return (
    <>
      <button
        type="button"
        className={cn(
          "fixed top-1/2 z-[60] -translate-y-1/2 transition-[right] duration-200 ease-out",
          "flex w-10 flex-col items-center justify-center gap-2 py-5",
          "bg-[#3F3697] hover:bg-[#352f85]",
          "shadow-lg",
          "rounded-l-2xl"
        )}
        style={{ right: panelVisible ? PANEL_WIDTH_PX : 0 }}
        onClick={() => {
          if (isMinimized) openPanel();
          else togglePanel();
        }}
        aria-label={panelVisible ? "Hide story sections" : "Show story sections"}
        aria-expanded={panelVisible}
      >
        <BookOpen className="h-4 w-4 text-white" strokeWidth={2} />
        <span className="whitespace-nowrap text-[10px] font-semibold tracking-wide text-white [writing-mode:vertical-rl]">
          {panelVisible ? "HIDE" : "Story Sections"}
        </span>
        <ChevronLeft
          className={cn(
            "h-4 w-4 text-white transition-transform",
            panelVisible && "rotate-180"
          )}
        />
      </button>

      <StorySectionsPanel />
    </>
  );
}
