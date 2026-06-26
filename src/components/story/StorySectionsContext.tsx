import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import {
  DEFAULT_STORY_SECTIONS,
  type StorySectionDef,
} from "@/constants/storySections";

type WriteFromSectionHandler = (section: StorySectionDef) => void;

type StorySectionsContextValue = {
  isOpen: boolean;
  isMinimized: boolean;
  openPanel: () => void;
  closePanel: () => void;
  togglePanel: () => void;
  minimizePanel: () => void;
  sections: StorySectionDef[];
  activeSectionId: string | null;
  setActiveSectionId: (id: string | null) => void;
  writeFromSection: (id: string) => void;
  registerWriteHandler: (handler: WriteFromSectionHandler | null) => void;
  addSection: () => void;
  removeSection: () => void;
  addChapter: () => void;
  reorderSections: (fromIndex: number, toIndex: number) => void;
  dragSectionId: string | null;
  setDragSectionId: (id: string | null) => void;
};

const StorySectionsContext = createContext<StorySectionsContextValue | null>(null);

export function StorySectionsProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [sections, setSections] = useState<StorySectionDef[]>(DEFAULT_STORY_SECTIONS);
  const [activeSectionId, setActiveSectionId] = useState<string | null>("story");
  const [dragSectionId, setDragSectionId] = useState<string | null>(null);
  const [customCounter, setCustomCounter] = useState(0);
  const writeHandlerRef = useRef<WriteFromSectionHandler | null>(null);

  const openPanel = useCallback(() => {
    setIsOpen(true);
    setIsMinimized(false);
  }, []);

  const closePanel = useCallback(() => {
    setIsOpen(false);
    setIsMinimized(false);
  }, []);

  const togglePanel = useCallback(() => {
    setIsOpen((open) => {
      if (open) {
        setIsMinimized(false);
        return false;
      }
      setIsMinimized(false);
      return true;
    });
  }, []);

  const minimizePanel = useCallback(() => {
    setIsMinimized(true);
  }, []);

  const registerWriteHandler = useCallback((handler: WriteFromSectionHandler | null) => {
    writeHandlerRef.current = handler;
  }, []);

  const writeFromSection = useCallback(
    (id: string) => {
      const section = sections.find((s) => s.id === id);
      if (!section) return;
      setActiveSectionId(id);
      writeHandlerRef.current?.(section);
    },
    [sections]
  );

  const addSection = useCallback(() => {
    const nextNum = sections.length + 1;
    const id = `custom-${customCounter + 1}`;
    setCustomCounter((c) => c + 1);
    setSections((prev) => [
      ...prev,
      {
        id,
        num: nextNum,
        title: `New Section ${nextNum}`,
        description: "Add your notes for this part of the chapter",
        color: "#94a3b8",
      },
    ]);
    openPanel();
    toast.success("New perspective added");
  }, [sections.length, customCounter, openPanel]);

  const removeSection = useCallback(() => {
    const removable = sections.filter((s) => s.id.startsWith("custom-"));
    if (!removable.length) {
      toast.info("Only custom perspectives can be removed");
      return;
    }
    const last = removable[removable.length - 1];
    setSections((prev) => prev.filter((s) => s.id !== last.id));
    if (activeSectionId === last.id) {
      setActiveSectionId("story");
    }
    toast.success("Perspective removed");
  }, [sections, activeSectionId]);

  const addChapter = useCallback(() => {
    toast.info("Additional chapters coming soon");
  }, []);

  const reorderSections = useCallback((fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex) return;
    setSections((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next.map((s, i) => ({ ...s, num: i + 1 }));
    });
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      isMinimized,
      openPanel,
      closePanel,
      togglePanel,
      minimizePanel,
      sections,
      activeSectionId,
      setActiveSectionId,
      writeFromSection,
      registerWriteHandler,
      addSection,
      removeSection,
      addChapter,
      reorderSections,
      dragSectionId,
      setDragSectionId,
    }),
    [
      isOpen,
      isMinimized,
      openPanel,
      closePanel,
      togglePanel,
      minimizePanel,
      sections,
      activeSectionId,
      writeFromSection,
      registerWriteHandler,
      addSection,
      removeSection,
      addChapter,
      reorderSections,
      dragSectionId,
    ]
  );

  return (
    <StorySectionsContext.Provider value={value}>{children}</StorySectionsContext.Provider>
  );
}

export function useStorySections() {
  const ctx = useContext(StorySectionsContext);
  if (!ctx) {
    throw new Error("useStorySections must be used within StorySectionsProvider");
  }
  return ctx;
}

export function useStorySectionsOptional() {
  return useContext(StorySectionsContext);
}
