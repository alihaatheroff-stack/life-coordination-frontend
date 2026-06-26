import { Check, ChevronLeft, ChevronRight, Eye, EyeOff, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCurrentSectionVisibility } from "@/components/current-planner/CurrentSectionVisibilityContext";
import { CURRENT_PAGE_SECTIONS } from "@/constants/currentPageSections";

const PANEL_WIDTH_PX = 360;
/** Fixed right rail tab width — keep content padding in sync */
export const CURRENT_SECTIONS_TOGGLE_WIDTH_PX = 40;
export const CURRENT_SECTIONS_RAIL_PADDING_CLOSED_PX =
  CURRENT_SECTIONS_TOGGLE_WIDTH_PX + 12;

export function CurrentSectionsRail({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { isOpen } = useCurrentSectionVisibility();

  return (
    <div
      className={cn(className, "min-w-0 transition-[padding] duration-200 ease-out")}
      style={{
        paddingRight: isOpen ? PANEL_WIDTH_PX : CURRENT_SECTIONS_RAIL_PADDING_CLOSED_PX,
      }}
    >
      {children}
    </div>
  );
}

function SectionVisibilityRow({
  label,
  visible,
  onToggle,
  onToggleVisibility,
}: {
  label: string;
  visible: boolean;
  onToggle: () => void;
  onToggleVisibility: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-lg border p-3 text-left transition-colors",
        visible ? "border-[#3F3697]/30 bg-[#3F3697]/[0.04]" : "border-border/70 hover:bg-muted/40"
      )}
    >
      <span
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
          visible
            ? "border-[#3F3697] bg-[#3F3697] text-white"
            : "border-muted-foreground/40 bg-transparent"
        )}
        aria-hidden
      >
        {visible ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-foreground">{label}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">
          {visible ? "Visible on this page" : "Hidden"}
        </span>
      </span>

      <button
        type="button"
        title={visible ? "Hide section" : "Show section"}
        onClick={(e) => {
          e.stopPropagation();
          onToggleVisibility();
        }}
        className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        {visible ? (
          <Eye className="h-4 w-4 text-emerald-600" strokeWidth={2.25} />
        ) : (
          <EyeOff className="h-4 w-4" strokeWidth={2.25} />
        )}
      </button>
    </div>
  );
}

function SectionVisibilityPanel() {
  const {
    isOpen,
    closePanel,
    isVisible,
    toggleSection,
    toggleVisibility,
    showAll,
    hideAll,
    allVisible,
  } = useCurrentSectionVisibility();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-[55] bg-slate-900/20"
        onClick={closePanel}
        aria-hidden="true"
      />
      <aside
        className={cn(
          "fixed right-0 top-0 z-[58] flex h-full flex-col",
          "border-l border-border bg-background shadow-2xl"
        )}
        style={{ width: PANEL_WIDTH_PX }}
        aria-label="Section visibility"
      >
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <Eye className="h-4 w-4" strokeWidth={2.25} />
            Section visibility
          </h2>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={closePanel}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2 border-b px-4 py-2">
          <Button
            variant="outline"
            size="sm"
            className="h-8 shrink-0 text-xs"
            onClick={allVisible ? hideAll : showAll}
          >
            {allVisible ? "Hide all" : "Show all"}
          </Button>
          <p className="text-[11px] text-muted-foreground">Preferences are saved per visit</p>
        </div>

        <ScrollArea className="flex-1 p-3">
          <div className="space-y-2">
            {CURRENT_PAGE_SECTIONS.map((section) => (
              <SectionVisibilityRow
                key={section.id}
                label={section.label}
                visible={isVisible(section.id)}
                onToggle={() => toggleSection(section.id)}
                onToggleVisibility={() => toggleVisibility(section.id)}
              />
            ))}
          </div>
        </ScrollArea>
      </aside>
    </>
  );
}

export function CurrentSectionsToggle() {
  const { isOpen, togglePanel } = useCurrentSectionVisibility();

  return (
    <>
      <button
        type="button"
        className={cn(
          "fixed top-1/3 z-[60] transition-[right] duration-200 ease-out",
          "flex h-96 w-10 flex-col items-center justify-center gap-3 px-1",
          "bg-primary/80 hover:bg-primary",
          "shadow-lg backdrop-blur-sm",
          "rounded-l-full"
        )}
        style={{ right: isOpen ? PANEL_WIDTH_PX : 0 }}
        onClick={togglePanel}
        aria-label={isOpen ? "Hide all current sections" : "Show all current sections"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <ChevronRight className="h-5 w-5 text-primary-foreground" />
        ) : (
          <ChevronLeft className="h-5 w-5 text-primary-foreground" />
        )}
        <span className="whitespace-nowrap text-xs font-semibold text-primary-foreground [writing-mode:vertical-rl]">
          {isOpen ? "HIDE ALL CURRENT SECTIONS" : "SHOW ALL CURRENT SECTIONS"}
        </span>
        {isOpen ? (
          <ChevronRight className="h-5 w-5 text-primary-foreground" />
        ) : (
          <ChevronLeft className="h-5 w-5 text-primary-foreground" />
        )}
      </button>

      <SectionVisibilityPanel />
    </>
  );
}
