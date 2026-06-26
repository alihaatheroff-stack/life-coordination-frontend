import { useState } from "react";
import {
  Plus, Search, Pin, Trash2, ExternalLink,
  CheckSquare, List, ListOrdered, Palette, BookOpen, Clock, Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageLayout } from "@/components/layout/PageLayout";
import { useFloatingNotes, StickyNote } from "@/components/notes/FloatingNoteContext";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

const NOTE_COLORS = [
  "#FFF9C4", "#F8BBD0", "#C8E6C9", "#BBDEFB",
  "#E1BEE7", "#FFE0B2", "#B2DFDB", "#F5F5F5",
  "#FFCDD2", "#D1C4E9",
];

const NoteSync = () => {
  const { notes, loading, createNote, updateNote, deleteNote, toggleFloating } = useFloatingNotes();
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [colorPickerId, setColorPickerId] = useState<string | null>(null);
  const [alarmId, setAlarmId] = useState<string | null>(null);
  const [alarmValue, setAlarmValue] = useState("");

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreateNote = async (color?: string) => {
    const note = await createNote(color);
    if (note) setEditingId(note.id);
  };

  const listTypeIcon = (type: string) => {
    switch (type) {
      case "checkbox": return <CheckSquare className="h-3 w-3" />;
      case "bulleted": return <List className="h-3 w-3" />;
      case "numbered": return <ListOrdered className="h-3 w-3" />;
      default: return null;
    }
  };

  return (
    <PageLayout headerVariant="system">
      <div className="container mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              📝 Note Sync
            </h1>
            <p className="text-sm text-muted-foreground">
              Floating sticky notes across your entire ecosystem
            </p>
          </div>
          <div className="flex gap-2">
            {NOTE_COLORS.slice(0, 4).map(c => (
              <button
                key={c}
                onClick={() => handleCreateNote(c)}
                className="w-8 h-8 rounded-lg border-2 border-border hover:scale-110 transition-transform shadow-sm"
                style={{ backgroundColor: c }}
                title={`New ${c} note`}
              />
            ))}
            <Button onClick={() => handleCreateNote()}>
              <Plus className="mr-2 h-4 w-4" /> New Note
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search notes..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        {/* Notes Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="h-48 rounded-xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 space-y-4">
            <div className="text-6xl">📝</div>
            <h2 className="text-xl font-semibold text-foreground">No notes yet</h2>
            <p className="text-muted-foreground">Create your first floating sticky note!</p>
            <Button onClick={() => handleCreateNote()} size="lg">
              <Plus className="mr-2 h-4 w-4" /> Create Note
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map(note => (
              <div
                key={note.id}
                className={cn(
                  "rounded-xl shadow-md border border-border/30 overflow-hidden",
                  "hover:shadow-lg transition-all cursor-pointer group relative",
                  "animate-fade-in"
                )}
                style={{ backgroundColor: note.note_color }}
                onClick={() => setEditingId(editingId === note.id ? null : note.id)}
              >
                {/* Pinned badge */}
                {note.is_pinned && (
                  <div className="absolute top-1 right-1">
                    <Pin className="h-3 w-3 fill-current opacity-60" />
                  </div>
                )}

                {/* Synced badge */}
                {note.synced_to_journal && (
                  <div className="absolute top-1 left-1">
                    <BookOpen className="h-3 w-3 opacity-60" />
                  </div>
                )}

                {/* Content */}
                <div className="p-3 min-h-[120px]">
                  {note.title && (
                    <h3 className="text-sm font-semibold mb-1 truncate">{note.title}</h3>
                  )}
                  <div className="flex items-start gap-1">
                    {listTypeIcon(note.list_type)}
                    <p className="text-xs opacity-70 line-clamp-5 flex-1 whitespace-pre-wrap">
                      {note.content || "Empty note..."}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-3 py-1.5 bg-black/5 text-[10px] opacity-60">
                  {format(new Date(note.updated_at), "MMM d, h:mm a")}
                </div>

                {/* Editing Overlay */}
                {editingId === note.id && (
                  <div
                    className="absolute inset-0 bg-black/5 backdrop-blur-[1px] rounded-xl"
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="p-2 space-y-1.5 h-full flex flex-col" style={{ backgroundColor: note.note_color + "F0" }}>
                      <input
                        value={note.title}
                        onChange={e => updateNote(note.id, { title: e.target.value })}
                        placeholder="Title..."
                        className="bg-transparent text-sm font-semibold outline-none border-b border-black/10 pb-1"
                        autoFocus
                      />
                      <textarea
                        value={note.content}
                        onChange={e => updateNote(note.id, { content: e.target.value })}
                        placeholder="Write something..."
                        className="flex-1 bg-transparent text-xs outline-none resize-none"
                      />
                      <div className="flex items-center gap-1 flex-wrap">
                        <button onClick={() => updateNote(note.id, { list_type: "checkbox" })}
                          className={cn("p-1 rounded hover:bg-black/10", note.list_type === "checkbox" && "bg-black/15")}>
                          <CheckSquare className="h-3 w-3" />
                        </button>
                        <button onClick={() => updateNote(note.id, { list_type: "bulleted" })}
                          className={cn("p-1 rounded hover:bg-black/10", note.list_type === "bulleted" && "bg-black/15")}>
                          <List className="h-3 w-3" />
                        </button>
                        <button onClick={() => updateNote(note.id, { list_type: "numbered" })}
                          className={cn("p-1 rounded hover:bg-black/10", note.list_type === "numbered" && "bg-black/15")}>
                          <ListOrdered className="h-3 w-3" />
                        </button>
                        <button onClick={() => updateNote(note.id, { list_type: "plain" })}
                          className={cn("p-1 rounded hover:bg-black/10 text-[9px] font-bold", note.list_type === "plain" && "bg-black/15")}>
                          Aa
                        </button>
                        <div className="w-px h-4 bg-black/10" />
                        <div className="relative">
                          <button onClick={() => setColorPickerId(colorPickerId === note.id ? null : note.id)} className="p-1 rounded hover:bg-black/10">
                            <Palette className="h-3 w-3" />
                          </button>
                          {colorPickerId === note.id && (
                            <div className="absolute bottom-6 left-0 bg-card shadow-lg rounded-lg p-1.5 grid grid-cols-5 gap-1 z-10 border">
                              {NOTE_COLORS.map(c => (
                                <button key={c} onClick={() => { updateNote(note.id, { note_color: c }); setColorPickerId(null); }}
                                  className="w-5 h-5 rounded-full border border-black/20 hover:scale-110 transition-transform"
                                  style={{ backgroundColor: c }} />
                              ))}
                            </div>
                          )}
                        </div>
                        <button onClick={() => updateNote(note.id, { is_pinned: !note.is_pinned })}
                          className={cn("p-1 rounded hover:bg-black/10", note.is_pinned && "bg-black/15")}>
                          <Pin className="h-3 w-3" />
                        </button>
                        <button onClick={() => toggleFloating(note.id)}
                          className={cn("p-1 rounded hover:bg-black/10", note.is_floating && "bg-black/15")}
                          title="Float this note">
                          <ExternalLink className="h-3 w-3" />
                        </button>
                        <button onClick={() => updateNote(note.id, { synced_to_journal: !note.synced_to_journal })}
                          className={cn("p-1 rounded hover:bg-black/10", note.synced_to_journal && "bg-black/15")}
                          title="Sync to Journal">
                          <BookOpen className="h-3 w-3" />
                        </button>
                        {/* Alarm */}
                        <div className="relative">
                          <button onClick={() => setAlarmId(alarmId === note.id ? null : note.id)}
                            className={cn("p-1 rounded hover:bg-black/10", note.alarm_at && "bg-black/15")}>
                            <Bell className="h-3 w-3" />
                          </button>
                          {alarmId === note.id && (
                            <div className="absolute bottom-6 right-0 bg-card shadow-lg rounded-lg p-2 z-10 border min-w-[180px]">
                              <label className="text-[10px] font-medium">Set Alarm</label>
                              <input
                                type="datetime-local"
                                value={alarmValue}
                                onChange={e => setAlarmValue(e.target.value)}
                                className="w-full text-xs mt-1 border rounded p-1"
                              />
                              <Button size="sm" className="w-full mt-1 h-6 text-[10px]"
                                onClick={() => { updateNote(note.id, { alarm_at: new Date(alarmValue).toISOString() }); setAlarmId(null); }}>
                                Set
                              </Button>
                            </div>
                          )}
                        </div>
                        <div className="flex-1" />
                        <button onClick={() => { deleteNote(note.id); setEditingId(null); }}
                          className="p-1 rounded hover:bg-red-200 text-red-600">
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Sync Status */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground border-t pt-4">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          {notes.length} notes synced • {notes.filter(n => n.is_floating).length} floating
          {notes.filter(n => n.synced_to_journal).length > 0 && (
            <> • {notes.filter(n => n.synced_to_journal).length} synced to Journal</>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default NoteSync;
