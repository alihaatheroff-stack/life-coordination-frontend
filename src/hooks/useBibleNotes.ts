import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  type BibleNote,
  createBibleNote,
  deleteBibleNote,
  fetchBibleNotes,
  getCurrentUserId,
  updateBibleNote,
} from "@/services/bibleNotesApi";

export function useBibleNotes(selectedVerse: string) {
  const { toast } = useToast();
  const [userId, setUserId] = useState<string | null>(null);
  const [notes, setNotes] = useState<BibleNote[]>([]);
  const [currentNote, setCurrentNote] = useState("");
  const [highlightColor, setHighlightColor] = useState("yellow");

  useEffect(() => {
    void (async () => {
      const id = await getCurrentUserId();
      setUserId(id);
    })();
  }, []);

  useEffect(() => {
    if (!selectedVerse || !userId) return;

    void (async () => {
      try {
        const data = await fetchBibleNotes(userId, selectedVerse);
        setNotes(data);
        if (data.length > 0) {
          setCurrentNote(data[0].note_text || "");
          setHighlightColor(data[0].highlight_color || "yellow");
        } else {
          setCurrentNote("");
          setHighlightColor("yellow");
        }
      } catch (error) {
        console.error("Error loading notes:", error);
      }
    })();
  }, [selectedVerse, userId]);

  const saveNote = useCallback(async () => {
    if (!userId) {
      toast({
        title: "Please sign in",
        description: "You need to be signed in to save notes.",
        variant: "destructive",
      });
      return;
    }

    if (!selectedVerse || !currentNote.trim()) {
      toast({
        title: "Error",
        description: "Please select a verse and write a note.",
        variant: "destructive",
      });
      return;
    }

    const existingNote = notes.find((n) => n.verse_reference === selectedVerse);

    try {
      if (existingNote) {
        await updateBibleNote(existingNote.id, currentNote, highlightColor);
        setNotes(
          notes.map((n) =>
            n.id === existingNote.id
              ? { ...n, note_text: currentNote, highlight_color: highlightColor }
              : n
          )
        );
      } else {
        const data = await createBibleNote(
          userId,
          selectedVerse,
          currentNote,
          highlightColor
        );
        setNotes([...notes, data]);
      }

      toast({ title: "Success", description: "Your note has been saved!" });
    } catch {
      toast({
        title: "Error",
        description: existingNote ? "Failed to update note." : "Failed to save note.",
        variant: "destructive",
      });
    }
  }, [userId, selectedVerse, currentNote, highlightColor, notes, toast]);

  const removeNote = useCallback(async () => {
    if (!userId || !selectedVerse) return;

    const existingNote = notes.find((n) => n.verse_reference === selectedVerse);
    if (!existingNote) return;

    try {
      await deleteBibleNote(existingNote.id);
      setNotes(notes.filter((n) => n.id !== existingNote.id));
      setCurrentNote("");
      toast({ title: "Success", description: "Note deleted." });
    } catch {
      toast({
        title: "Error",
        description: "Failed to delete note.",
        variant: "destructive",
      });
    }
  }, [userId, selectedVerse, notes, toast]);

  return {
    userId,
    notes,
    currentNote,
    setCurrentNote,
    highlightColor,
    setHighlightColor,
    saveNote,
    removeNote,
  };
}
