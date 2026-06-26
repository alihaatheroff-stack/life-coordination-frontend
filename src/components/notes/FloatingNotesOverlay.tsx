import { AnimatePresence } from "framer-motion";
import { useFloatingNotes } from "./FloatingNoteContext";
import { FloatingNoteWidget } from "./FloatingNoteWidget";

export const FloatingNotesOverlay = () => {
  const { floatingNotes } = useFloatingNotes();

  if (floatingNotes.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[69]">
      <div className="pointer-events-auto">
        <AnimatePresence>
          {floatingNotes.map(note => (
            <FloatingNoteWidget key={note.id} note={note} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
