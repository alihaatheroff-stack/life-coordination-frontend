import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  X, Minimize2, Maximize2, Pin, GripVertical, Plus,
  CheckSquare, List, ListOrdered, Palette, Timer,
  Clock, Bell, BookOpen, Trash2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useFloatingNotes, StickyNote } from "./FloatingNoteContext";

const NOTE_COLORS = [
  "#FFF9C4", "#F8BBD0", "#C8E6C9", "#BBDEFB",
  "#E1BEE7", "#FFE0B2", "#B2DFDB", "#F5F5F5",
  "#FFCDD2", "#D1C4E9",
];

export const FloatingNoteWidget = ({ note }: { note: StickyNote }) => {
  const { updateNote, deleteNote, toggleFloating, createNote } = useFloatingNotes();
  const [position, setPosition] = useState({ x: note.position_x, y: note.position_y });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [expanded, setExpanded] = useState(note.is_expanded);
  const [showColors, setShowColors] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [listType, setListType] = useState(note.list_type);
  const [timerActive, setTimerActive] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(note.timer_seconds ?? 0);
  const [stopwatchRunning, setStopwatchRunning] = useState(false);
  const [stopwatchSeconds, setStopwatchSeconds] = useState(0);
  // Resizable dimensions
  const [size, setSize] = useState({ w: expanded ? 480 : 240, h: expanded ? 360 : 180 });
  const [isResizing, setIsResizing] = useState(false);
  const resizeStart = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const saveTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync expanded state to size
  useEffect(() => {
    if (expanded) {
      setSize(prev => ({ w: Math.max(prev.w, 480), h: Math.max(prev.h, 360) }));
    } else {
      setSize({ w: 240, h: 180 });
    }
  }, [expanded]);

  const debouncedSave = useCallback((updates: Partial<StickyNote>) => {
    if (saveTimeout.current) clearTimeout(saveTimeout.current);
    saveTimeout.current = setTimeout(() => {
      updateNote(note.id, updates);
    }, 800);
  }, [note.id, updateNote]);

  // Timer countdown
  useEffect(() => {
    if (timerActive && timerSeconds > 0) {
      timerRef.current = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev <= 1) {
            setTimerActive(false);
            try { new Audio("data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdm+Jk5WHbnxkfoyYl4N0a2h1gI2XkYFvZ2p6hpOVi3twaXN/i5WTh3h0cXV9hY6Uj397enh9g4qQkYN/f36Ag4mOkYaCgYCBg4iMj4aDgoKCg4aKjY6Fg4ODhIaJi4yGhISEhYeJi4uGhYWFhoiKi4qHhoeHiImKioiHiIiIiYqKiYiIiIiJiYqJiYmJiYmJiomJiYmJiYmJiQ==").play(); } catch {}
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => { if (timerRef.current) clearInterval(timerRef.current); };
    }
  }, [timerActive]);

  // Stopwatch
  useEffect(() => {
    if (stopwatchRunning) {
      const id = setInterval(() => setStopwatchSeconds(s => s + 1), 1000);
      return () => clearInterval(id);
    }
  }, [stopwatchRunning]);

  // Drag handlers
  const handleDragStart = (e: React.MouseEvent) => {
    if (isResizing) return;
    const rect = noteRef.current?.getBoundingClientRect();
    if (!rect) return;
    setDragOffset({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: MouseEvent) => {
      const x = Math.max(0, Math.min(e.clientX - dragOffset.x, window.innerWidth - size.w));
      const y = Math.max(0, Math.min(e.clientY - dragOffset.y, window.innerHeight - 100));
      setPosition({ x, y });
    };
    const onUp = () => {
      setIsDragging(false);
      updateNote(note.id, { position_x: position.x, position_y: position.y });
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
  }, [isDragging, dragOffset]);

  // Resize handlers
  const handleResizeStart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    resizeStart.current = { x: e.clientX, y: e.clientY, w: size.w, h: size.h };
    setIsResizing(true);
  };

  useEffect(() => {
    if (!isResizing) return;
    const onMove = (e: MouseEvent) => {
      const dw = e.clientX - resizeStart.current.x;
      const dh = e.clientY - resizeStart.current.y;
      setSize({
        w: Math.max(200, Math.min(resizeStart.current.w + dw, 800)),
        h: Math.max(120, Math.min(resizeStart.current.h + dh, 600)),
      });
    };
    const onUp = () => setIsResizing(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
  }, [isResizing]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const renderContent = () => {
    if (listType === "checkbox") {
      const lines = content.split("\n").filter(l => l.length > 0);
      return (
        <div className="space-y-1">
          {lines.map((line, i) => {
            const checked = line.startsWith("[x] ");
            const text = line.replace(/^\[[ x]\] /, "");
            return (
              <label key={i} className="flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => {
                    const allLines = content.split("\n");
                    const realIdx = allLines.findIndex((l, idx) => {
                      let count = 0;
                      for (let j = 0; j <= idx; j++) { if (allLines[j].length > 0) count++; }
                      return count === i + 1;
                    });
                    if (realIdx >= 0) {
                      allLines[realIdx] = checked ? `[ ] ${text}` : `[x] ${text}`;
                    }
                    const newContent = allLines.join("\n");
                    setContent(newContent);
                    debouncedSave({ content: newContent });
                  }}
                  className="rounded"
                />
                <span className={cn(checked && "line-through opacity-60")}>{text}</span>
              </label>
            );
          })}
          <input
            placeholder="Add item..."
            className="bg-transparent text-xs outline-none w-full mt-1 placeholder:opacity-40"
            onKeyDown={e => {
              if (e.key === "Enter" && e.currentTarget.value.trim()) {
                const newContent = content + (content ? "\n" : "") + `[ ] ${e.currentTarget.value.trim()}`;
                setContent(newContent);
                debouncedSave({ content: newContent });
                e.currentTarget.value = "";
              }
            }}
          />
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      ref={noteRef}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="fixed z-[70] select-none"
      style={{
        left: position.x,
        top: position.y,
        cursor: isDragging ? "grabbing" : "default",
      }}
    >
      <div
        className="rounded-xl shadow-2xl border border-border/30 overflow-hidden flex flex-col"
        style={{
          backgroundColor: note.note_color,
          width: size.w,
          height: size.h,
          minWidth: 200,
          minHeight: 120,
        }}
      >
        {/* Header */}
        <div
          onMouseDown={handleDragStart}
          className="flex items-center justify-between px-3 py-2 cursor-grab active:cursor-grabbing bg-black/5 shrink-0"
        >
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            <GripVertical className="h-4 w-4 opacity-50 shrink-0" />
            <input
              value={title}
              onChange={e => { setTitle(e.target.value); debouncedSave({ title: e.target.value }); }}
              placeholder="Title..."
              className="bg-transparent text-sm font-semibold outline-none flex-1 min-w-0 placeholder:opacity-50"
              onMouseDown={e => e.stopPropagation()}
            />
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button onClick={() => createNote(note.note_color)} className="p-1 hover:bg-black/10 rounded" title="New Note">
              <Plus className="h-4 w-4" />
            </button>
            <button
              onClick={() => {
                const next = !expanded;
                setExpanded(next);
                updateNote(note.id, { is_expanded: next });
              }}
              className="p-1 hover:bg-black/10 rounded"
              title={expanded ? "Minimize" : "Expand"}
            >
              {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
            <button onClick={() => toggleFloating(note.id)} className="p-1 hover:bg-black/10 rounded" title="Close">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body - fills remaining space */}
        <div className="flex-1 overflow-auto p-3">
          {listType === "checkbox" ? (
            renderContent()
          ) : (
            <textarea
              value={content}
              onChange={e => { setContent(e.target.value); debouncedSave({ content: e.target.value }); }}
              placeholder="Write your note..."
              className="w-full h-full bg-transparent text-sm outline-none resize-none placeholder:opacity-40"
              style={listType === "bulleted" ? { paddingLeft: 16 } : listType === "numbered" ? { paddingLeft: 20 } : {}}
            />
          )}
        </div>

        {/* Timer / Stopwatch - shown when expanded */}
        {expanded && (
          <div className="flex items-center gap-3 px-3 py-1.5 text-xs border-t border-black/10 shrink-0">
            <div className="flex items-center gap-1">
              <Timer className="h-3.5 w-3.5" />
              <span className="font-mono">{formatTime(timerSeconds)}</span>
              <button onClick={() => { if (!timerActive) { setTimerSeconds(300); setTimerActive(true); } else setTimerActive(false); }}
                className="px-1.5 py-0.5 bg-black/10 rounded text-[10px] hover:bg-black/20">
                {timerActive ? "Stop" : "5m"}
              </button>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span className="font-mono">{formatTime(stopwatchSeconds)}</span>
              <button onClick={() => setStopwatchRunning(!stopwatchRunning)}
                className="px-1.5 py-0.5 bg-black/10 rounded text-[10px] hover:bg-black/20">
                {stopwatchRunning ? "Pause" : "Go"}
              </button>
              <button onClick={() => { setStopwatchRunning(false); setStopwatchSeconds(0); }}
                className="px-1.5 py-0.5 bg-black/10 rounded text-[10px] hover:bg-black/20">
                Reset
              </button>
            </div>
          </div>
        )}

        {/* Toolbar */}
        <div className="flex items-center gap-1 px-3 py-1.5 bg-black/5 border-t border-black/10 shrink-0 flex-wrap">
          <button onClick={() => { setListType("checkbox"); debouncedSave({ list_type: "checkbox" }); }}
            className={cn("p-1 rounded hover:bg-black/10", listType === "checkbox" && "bg-black/15")}>
            <CheckSquare className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => { setListType("bulleted"); debouncedSave({ list_type: "bulleted" }); }}
            className={cn("p-1 rounded hover:bg-black/10", listType === "bulleted" && "bg-black/15")}>
            <List className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => { setListType("numbered"); debouncedSave({ list_type: "numbered" }); }}
            className={cn("p-1 rounded hover:bg-black/10", listType === "numbered" && "bg-black/15")}>
            <ListOrdered className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => { setListType("plain"); debouncedSave({ list_type: "plain" }); }}
            className={cn("p-1 rounded hover:bg-black/10 text-[10px] font-bold", listType === "plain" && "bg-black/15")}>
            Aa
          </button>
          <div className="w-px h-4 bg-black/10 mx-0.5" />
          <div className="relative">
            <button onClick={() => setShowColors(!showColors)} className="p-1 rounded hover:bg-black/10">
              <Palette className="h-3.5 w-3.5" />
            </button>
            {showColors && (
              <div className="absolute bottom-7 left-0 bg-card shadow-lg rounded-lg p-1.5 grid grid-cols-5 gap-1 z-10 border">
                {NOTE_COLORS.map(c => (
                  <button key={c} onClick={() => { updateNote(note.id, { note_color: c }); setShowColors(false); }}
                    className="w-5 h-5 rounded-full border border-black/20 hover:scale-110 transition-transform"
                    style={{ backgroundColor: c }} />
                ))}
              </div>
            )}
          </div>
          <button onClick={() => updateNote(note.id, { is_pinned: !note.is_pinned })}
            className={cn("p-1 rounded hover:bg-black/10", note.is_pinned && "bg-black/15")}
            title={note.is_pinned ? "Unpin" : "Pin to all pages"}>
            <Pin className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => updateNote(note.id, { synced_to_journal: !note.synced_to_journal })}
            className={cn("p-1 rounded hover:bg-black/10", note.synced_to_journal && "bg-black/15")}
            title="Sync to Journal">
            <BookOpen className="h-3.5 w-3.5" />
          </button>
          <div className="flex-1" />
          <button onClick={() => { toggleFloating(note.id); deleteNote(note.id); }}
            className="p-1 rounded hover:bg-red-200 text-red-600" title="Delete">
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Resize handle - bottom-right corner */}
        <div
          onMouseDown={handleResizeStart}
          className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
          style={{ touchAction: "none" }}
        >
          <svg viewBox="0 0 16 16" className="w-full h-full opacity-30">
            <path d="M14 14L8 14L14 8Z" fill="currentColor" />
            <path d="M14 14L11 14L14 11Z" fill="currentColor" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
};
