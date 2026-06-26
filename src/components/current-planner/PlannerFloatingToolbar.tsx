import { Maximize2, Type, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFloatingNotesOptional } from "@/components/notes/FloatingNoteContext";
import { useNavigate } from "react-router-dom";

export function PlannerFloatingToolbar() {
  const floatingNotes = useFloatingNotesOptional();
  const navigate = useNavigate();

  const items = [
    {
      id: "expand",
      icon: Maximize2,
      label: "Fullscreen",
      onClick: () => {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.();
        } else {
          document.exitFullscreen?.();
        }
      },
    },
    {
      id: "text",
      icon: Type,
      label: "Quick text note",
      onClick: () => floatingNotes?.toggleQuickNote(),
    },
    {
      id: "draw",
      icon: Pencil,
      label: "Note sync",
      onClick: () => navigate("/note-sync"),
    },
  ] as const;

  return (
    <div
      className={cn(
        "pointer-events-none fixed bottom-8 left-1/2 z-30 -translate-x-1/2",
        "flex items-center gap-1 rounded-full border border-border/80 bg-white/95 px-2 py-1.5 shadow-lg backdrop-blur-sm"
      )}
    >
      {items.map(({ id, icon: Icon, label, onClick }) => (
        <button
          key={id}
          type="button"
          title={label}
          onClick={onClick}
          className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <Icon className="h-4 w-4" />
        </button>
      ))}
    </div>
  );
}
