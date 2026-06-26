import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  LayoutGrid,
  Zap,
  Heart,
  Cloud,
  Wrench,
  User,
  Check,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SidebarSectionFilter =
  | "overview"
  | "quick"
  | "life"
  | "platforms"
  | "tools"
  | "account";

type SectionFilterOption = {
  id: SidebarSectionFilter;
  label: string;
  description: string;
  icon: LucideIcon;
};

/** Single source of truth — sidebar menu section filters only (no duplicate "content type" group). */
const MENU_SECTION_OPTIONS: SectionFilterOption[] = [
  { id: "overview", label: "Overview", description: "Dashboard home", icon: LayoutGrid },
  { id: "quick", label: "Quick Access", description: "Notes, goals, messages…", icon: Zap },
  { id: "life", label: "Life Areas", description: "Spirit, body, career…", icon: Heart },
  { id: "platforms", label: "Platforms", description: "System, sphere, news…", icon: Cloud },
  { id: "tools", label: "Tools & Sync", description: "Bible sync, calendar…", icon: Wrench },
  { id: "account", label: "Account", description: "Profile & settings", icon: User },
];

interface CoordinatorSidebarSearchProps {
  selectedSections: SidebarSectionFilter[];
  onSelectedSectionsChange: (sections: SidebarSectionFilter[]) => void;
}

function arraysEqual(a: string[], b: string[]) {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((value, index) => value === sortedB[index]);
}

function FilterChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onRemove}
      className="inline-flex items-center gap-1 rounded-full bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-700 ring-1 ring-sky-500/20 transition-colors hover:bg-sky-500/15 dark:text-sky-300"
    >
      {label}
      <X className="h-3 w-3" />
    </button>
  );
}

export function CoordinatorSidebarSearch({
  selectedSections,
  onSelectedSectionsChange,
}: CoordinatorSidebarSearchProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [draftSections, setDraftSections] = useState<SidebarSectionFilter[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    if (!filtersOpen) return;
    setDraftSections(selectedSections);
  }, [filtersOpen, selectedSections]);

  const toggleDraftSection = (id: SidebarSectionFilter) => {
    setDraftSections((prev) =>
      prev.includes(id) ? prev.filter((section) => section !== id) : [...prev, id]
    );
  };

  const hasPendingChanges = !arraysEqual(draftSections, selectedSections);

  const applyFilters = () => {
    onSelectedSectionsChange(draftSections);
    setFiltersOpen(false);
  };

  const resetDraft = () => {
    setDraftSections(selectedSections);
  };

  const clearAllFilters = () => {
    setDraftSections([]);
    onSelectedSectionsChange([]);
  };

  const activeFilterCount = selectedSections.length;
  const draftFilterCount = draftSections.length;

  const handleSearch = () => {
    const trimmed = query.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}&types=features,platforms,life,tools`);
    }
  };

  const activeChips = selectedSections.map((id) => ({
    id,
    label: MENU_SECTION_OPTIONS.find((o) => o.id === id)?.label ?? id,
    onRemove: () => onSelectedSectionsChange(selectedSections.filter((s) => s !== id)),
  }));

  return (
    <div className="shrink-0 space-y-3 px-4 py-3">
      <div className="flex gap-2">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            strokeWidth={2.25}
          />
          <Input
            id="coordinator-sidebar-search"
            type="search"
            placeholder="Search menu..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
            className="h-10 w-full rounded-xl border-border/50 bg-muted/30 pl-9 text-[14px] shadow-none placeholder:text-muted-foreground/70 focus-visible:bg-background"
          />
        </div>
        <Button
          type="button"
          className="h-10 shrink-0 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 text-sm font-semibold text-white shadow-sm hover:from-sky-400 hover:to-blue-500"
          onClick={handleSearch}
          disabled={!query.trim()}
        >
          Go
        </Button>
      </div>

      <Collapsible open={filtersOpen} onOpenChange={setFiltersOpen}>
        <div className="overflow-hidden rounded-xl bg-muted/25 ring-1 ring-border/40">
          <CollapsibleTrigger asChild>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors hover:bg-muted/40"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400">
                  <SlidersHorizontal className="h-4 w-4" strokeWidth={2.25} />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">Filter menu</p>
                    {activeFilterCount > 0 && (
                      <Badge className="h-5 min-w-5 shrink-0 bg-sky-600 px-1.5 text-[11px] text-white hover:bg-sky-600">
                        {activeFilterCount}
                      </Badge>
                    )}
                    {filtersOpen && hasPendingChanges && (
                      <Badge
                        variant="outline"
                        className="border-amber-300 bg-amber-50 text-[10px] text-amber-700"
                      >
                        Unsaved
                      </Badge>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {filtersOpen
                      ? "Choose sections to show, then apply"
                      : "Show only the menu sections you need"}
                  </p>
                </div>
              </div>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                  filtersOpen && "rotate-180"
                )}
              />
            </button>
          </CollapsibleTrigger>

          {!filtersOpen && activeChips.length > 0 && (
            <div className="border-t border-border/30 px-3.5 pb-3 pt-2">
              <div className="flex flex-wrap gap-1.5">
                {activeChips.map((chip) => (
                  <span key={chip.id} onClick={(e) => e.stopPropagation()}>
                    <FilterChip label={chip.label} onRemove={chip.onRemove} />
                  </span>
                ))}
              </div>
            </div>
          )}

          <CollapsibleContent>
            <div className="border-t border-border/30">
              <div className="max-h-[300px] space-y-3 overflow-y-auto overscroll-contain px-3.5 py-3 [scrollbar-gutter:stable]">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Menu sections
                  </p>
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="shrink-0 text-xs font-semibold text-sky-600 hover:text-sky-700 underline-offset-2 hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  Tick the sections you want visible in the sidebar. Leave all unchecked to show
                  everything.
                </p>

                {activeChips.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-muted-foreground">Currently showing</p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeChips.map((chip) => (
                        <FilterChip key={chip.id} label={chip.label} onRemove={chip.onRemove} />
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-0.5 rounded-lg bg-background/60 p-1 ring-1 ring-border/30">
                  {MENU_SECTION_OPTIONS.map(({ id, label, description, icon: Icon }) => {
                    const checked = draftSections.includes(id);
                    return (
                      <label
                        key={id}
                        className={cn(
                          "flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors",
                          checked ? "bg-sky-500/10" : "hover:bg-muted/50"
                        )}
                      >
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => toggleDraftSection(id)}
                          className="h-4 w-4 data-[state=checked]:border-sky-600 data-[state=checked]:bg-sky-600"
                        />
                        <Icon className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={2} />
                        <div className="min-w-0">
                          <span className="block text-sm font-medium text-foreground">{label}</span>
                          <span className="block text-[11px] text-muted-foreground truncate">
                            {description}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2 border-t border-border/30 bg-muted/20 px-3.5 py-3">
                <p className="text-center text-xs text-muted-foreground">
                  {draftFilterCount === 0
                    ? "No filter — all sections visible"
                    : `${draftFilterCount} section${draftFilterCount !== 1 ? "s" : ""} selected`}
                  {hasPendingChanges ? " · not applied yet" : ""}
                </p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-9 flex-1 rounded-lg text-xs font-medium"
                    onClick={resetDraft}
                    disabled={!hasPendingChanges}
                  >
                    Reset
                  </Button>
                  <Button
                    type="button"
                    className="h-9 flex-1 gap-1.5 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 text-xs font-semibold text-white hover:from-sky-400 hover:to-blue-500"
                    onClick={applyFilters}
                    disabled={!hasPendingChanges}
                  >
                    <Check className="h-3.5 w-3.5" />
                    Apply
                  </Button>
                </div>
              </div>
            </div>
          </CollapsibleContent>
        </div>
      </Collapsible>
    </div>
  );
}

export function isSectionVisible(
  sectionId: SidebarSectionFilter,
  selectedSections: SidebarSectionFilter[]
): boolean {
  return selectedSections.length === 0 || selectedSections.includes(sectionId);
}
