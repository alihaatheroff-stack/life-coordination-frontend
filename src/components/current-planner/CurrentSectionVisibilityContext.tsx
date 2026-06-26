import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CURRENT_HIDE_ALL_SECTIONS,
  CURRENT_PLANNER_ANCHOR_ID,
  CURRENT_PAGE_SECTIONS,
  CURRENT_SECTION_VISIBILITY_KEY,
  DEFAULT_CURRENT_SECTION_VISIBILITY,
  type CurrentPageSectionId,
} from "@/constants/currentPageSections";

type CurrentSectionVisibilityContextValue = {
  isOpen: boolean;
  openPanel: () => void;
  closePanel: () => void;
  togglePanel: () => void;
  activeSectionId: CurrentPageSectionId;
  setActiveSectionId: (id: CurrentPageSectionId) => void;
  isVisible: (id: CurrentPageSectionId) => boolean;
  toggleVisibility: (id: CurrentPageSectionId) => void;
  toggleSection: (id: CurrentPageSectionId) => void;
  showAll: () => void;
  hideAll: () => void;
  allVisible: boolean;
  sectionRefs: Record<CurrentPageSectionId, (el: HTMLElement | null) => void>;
  scrollToSection: (id: CurrentPageSectionId) => void;
};

const CurrentSectionVisibilityContext =
  createContext<CurrentSectionVisibilityContextValue | null>(null);

function loadVisibility(): Record<CurrentPageSectionId, boolean> {
  if (typeof window === "undefined") return { ...DEFAULT_CURRENT_SECTION_VISIBILITY };
  try {
    const raw = sessionStorage.getItem(CURRENT_SECTION_VISIBILITY_KEY);
    if (!raw) return { ...DEFAULT_CURRENT_SECTION_VISIBILITY };
    const parsed = JSON.parse(raw) as Partial<Record<CurrentPageSectionId, boolean>>;
    const merged = { ...DEFAULT_CURRENT_SECTION_VISIBILITY, ...parsed };
    const hasVisibleSection = CURRENT_PAGE_SECTIONS.some((section) => merged[section.id]);
    if (!hasVisibleSection) {
      return { ...DEFAULT_CURRENT_SECTION_VISIBILITY };
    }
    return merged;
  } catch {
    return { ...DEFAULT_CURRENT_SECTION_VISIBILITY };
  }
}

function saveVisibility(visibility: Record<CurrentPageSectionId, boolean>) {
  try {
    sessionStorage.setItem(CURRENT_SECTION_VISIBILITY_KEY, JSON.stringify(visibility));
  } catch {
    // ignore storage errors
  }
}

export function CurrentSectionVisibilityProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] =
    useState<CurrentPageSectionId>("reminders");
  const [visibility, setVisibility] = useState(loadVisibility);
  const [sectionElements, setSectionElements] = useState<
    Partial<Record<CurrentPageSectionId, HTMLElement | null>>
  >({});

  const setSectionRef = useCallback(
    (id: CurrentPageSectionId) => (el: HTMLElement | null) => {
      setSectionElements((prev) => {
        if (prev[id] === el) return prev;
        return { ...prev, [id]: el };
      });
    },
    []
  );

  const sectionRefs = useMemo(
    () =>
      Object.fromEntries(
        CURRENT_PAGE_SECTIONS.map((section) => [section.id, setSectionRef(section.id)])
      ) as Record<CurrentPageSectionId, (el: HTMLElement | null) => void>,
    [setSectionRef]
  );

  const updateVisibility = useCallback(
    (updater: (prev: Record<CurrentPageSectionId, boolean>) => Record<CurrentPageSectionId, boolean>) => {
      setVisibility((prev) => {
        const next = updater(prev);
        saveVisibility(next);
        return next;
      });
    },
    []
  );

  const isVisible = useCallback((id: CurrentPageSectionId) => visibility[id], [visibility]);

  const toggleVisibility = useCallback(
    (id: CurrentPageSectionId) => {
      updateVisibility((prev) => ({ ...prev, [id]: !prev[id] }));
    },
    [updateVisibility]
  );

  const showAll = useCallback(() => {
    updateVisibility(() =>
      Object.fromEntries(
        CURRENT_PAGE_SECTIONS.map((section) => [section.id, true])
      ) as Record<CurrentPageSectionId, boolean>
    );
  }, [updateVisibility]);

  const hideAll = useCallback(() => {
    updateVisibility((prev) => {
      const next = { ...prev };
      for (const section of CURRENT_HIDE_ALL_SECTIONS) {
        next[section.id] = false;
      }
      return next;
    });
    requestAnimationFrame(() => {
      document.getElementById(CURRENT_PLANNER_ANCHOR_ID)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, [updateVisibility]);

  const allVisible = useMemo(
    () => CURRENT_HIDE_ALL_SECTIONS.every((section) => visibility[section.id]),
    [visibility]
  );

  const scrollToSection = useCallback(
    (id: CurrentPageSectionId) => {
      const el = sectionElements[id];
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [sectionElements]
  );

  const selectSection = useCallback(
    (id: CurrentPageSectionId) => {
      setActiveSectionId(id);
      updateVisibility((prev) => ({ ...prev, [id]: true }));
      requestAnimationFrame(() => scrollToSection(id));
    },
    [scrollToSection, updateVisibility]
  );

  const toggleSection = useCallback(
    (id: CurrentPageSectionId) => {
      if (visibility[id]) {
        updateVisibility((prev) => ({ ...prev, [id]: false }));
        return;
      }
      setActiveSectionId(id);
      updateVisibility((prev) => ({ ...prev, [id]: true }));
      requestAnimationFrame(() => {
        requestAnimationFrame(() => scrollToSection(id));
      });
    },
    [visibility, scrollToSection, updateVisibility]
  );

  const value = useMemo(
    () => ({
      isOpen,
      openPanel: () => setIsOpen(true),
      closePanel: () => setIsOpen(false),
      togglePanel: () => setIsOpen((open) => !open),
      activeSectionId,
      setActiveSectionId: selectSection,
      isVisible,
      toggleVisibility,
      toggleSection,
      showAll,
      hideAll,
      allVisible,
      sectionRefs,
      scrollToSection,
    }),
    [
      isOpen,
      activeSectionId,
      selectSection,
      isVisible,
      toggleVisibility,
      toggleSection,
      showAll,
      hideAll,
      allVisible,
      sectionRefs,
      scrollToSection,
    ]
  );

  return (
    <CurrentSectionVisibilityContext.Provider value={value}>
      {children}
    </CurrentSectionVisibilityContext.Provider>
  );
}

export function useCurrentSectionVisibility() {
  const ctx = useContext(CurrentSectionVisibilityContext);
  if (!ctx) {
    throw new Error(
      "useCurrentSectionVisibility must be used within CurrentSectionVisibilityProvider"
    );
  }
  return ctx;
}
