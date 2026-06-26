import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

export interface StickyNote {
  id: string;
  user_id: string;
  title: string;
  content: string;
  note_color: string;
  list_type: string;
  is_pinned: boolean;
  is_floating: boolean;
  is_expanded: boolean;
  position_x: number;
  position_y: number;
  timer_seconds: number | null;
  alarm_at: string | null;
  synced_to_journal: boolean;
  created_at: string;
  updated_at: string;
}

interface FloatingNotesContextType {
  notes: StickyNote[];
  floatingNotes: StickyNote[];
  loading: boolean;
  createNote: (color?: string) => Promise<StickyNote | null>;
  updateNote: (id: string, updates: Partial<StickyNote>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  toggleFloating: (id: string) => Promise<void>;
  toggleQuickNote: () => Promise<void>;
  refreshNotes: () => Promise<void>;
}

const FloatingNotesContext = createContext<FloatingNotesContextType | null>(null);

export const useFloatingNotes = () => {
  const ctx = useContext(FloatingNotesContext);
  if (!ctx) throw new Error("useFloatingNotes must be used within FloatingNotesProvider");
  return ctx;
};

export const useFloatingNotesOptional = () => useContext(FloatingNotesContext);

const notesKey = (userId: string | null) =>
  userId ? `lc_sticky_notes_${userId}` : "sticky_notes_local";

const loadNotes = (userId: string | null): StickyNote[] => {
  try {
    const raw = localStorage.getItem(notesKey(userId));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveNotes = (userId: string | null, notes: StickyNote[]) => {
  localStorage.setItem(notesKey(userId), JSON.stringify(notes));
};

const makeNote = (userId: string, color: string): StickyNote => ({
  id: crypto.randomUUID(),
  user_id: userId,
  title: "",
  content: "",
  note_color: color,
  list_type: "plain",
  is_pinned: false,
  is_floating: true,
  is_expanded: false,
  position_x: 100 + Math.floor(Math.random() * 200),
  position_y: 100 + Math.floor(Math.random() * 200),
  timer_seconds: null,
  alarm_at: null,
  synced_to_journal: false,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
});

export const FloatingNotesProvider = ({ children }: { children: ReactNode }) => {
  const { userId } = useAuth();
  const [notes, setNotes] = useState<StickyNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [quickNoteId, setQuickNoteId] = useState<string | null>(null);

  const refreshNotes = useCallback(async () => {
    setNotes(loadNotes(userId));
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    void refreshNotes();
  }, [refreshNotes]);

  useEffect(() => {
    if (!loading) saveNotes(userId, notes);
  }, [notes, userId, loading]);

  const createNote = async (color = "#FFF9C4") => {
    const uid = userId ?? "guest";
    const note = makeNote(uid, color);
    setNotes((prev) => [note, ...prev]);
    if (!userId) {
      toast.info("Sign in to save notes to your account.");
    }
    return note;
  };

  const updateNote = async (id: string, updates: Partial<StickyNote>) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, ...updates, updated_at: new Date().toISOString() } : n
      )
    );
  };

  const deleteNote = async (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (quickNoteId === id) setQuickNoteId(null);
  };

  const toggleFloating = async (id: string) => {
    const note = notes.find((n) => n.id === id);
    if (!note) return;
    await updateNote(id, { is_floating: !note.is_floating });
  };

  const toggleQuickNote = async () => {
    if (quickNoteId) {
      const existing = notes.find((n) => n.id === quickNoteId);
      if (existing?.is_floating && !existing.is_pinned) {
        await updateNote(quickNoteId, { is_floating: false });
      }
      setQuickNoteId(null);
      return;
    }
    const note = await createNote();
    if (note) setQuickNoteId(note.id);
  };

  const floatingNotes = notes.filter((n) => n.is_floating || n.is_pinned);

  return (
    <FloatingNotesContext.Provider
      value={{
        notes,
        floatingNotes,
        loading,
        createNote,
        updateNote,
        deleteNote,
        toggleFloating,
        toggleQuickNote,
        refreshNotes,
      }}
    >
      {children}
    </FloatingNotesContext.Provider>
  );
};
