import { useState, useEffect, useCallback, useRef } from "react";
import { isAuthenticated, communityApi } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Bold, Italic, Underline, Strikethrough,
  AlignLeft, AlignCenter, AlignRight,
  List, ListOrdered, CheckSquare,
  Image, Mic, Paperclip, Palette,
  Save, Plus, Trash2, Edit3, ChevronDown, ChevronRight,
  Eye, EyeOff, BookOpen, AlertTriangle,
} from "lucide-react";

const TEXT_COLORS = [
  { label: "Black", value: "#000000" },
  { label: "Red", value: "#DC2626" },
  { label: "Blue", value: "#2563EB" },
  { label: "Green", value: "#16A34A" },
  { label: "Orange", value: "#EA580C" },
  { label: "Purple", value: "#9333EA" },
  { label: "Pink", value: "#EC4899" },
  { label: "Gray", value: "#6B7280" },
];

const PERSPECTIVES = [
  { key: "bible", label: "📖 Bible", color: "border-amber-300 bg-amber-50 dark:bg-amber-950/30" },
  { key: "boc", label: "📜 BOC", color: "border-indigo-300 bg-indigo-50 dark:bg-indigo-950/30" },
  { key: "good", label: "✅ GOOD", color: "border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30" },
  { key: "ai", label: "🤖 AI", color: "border-sky-300 bg-sky-50 dark:bg-sky-950/30" },
  { key: "bad", label: "❌ BAD", color: "border-red-300 bg-red-50 dark:bg-red-950/30" },
  { key: "reframe", label: "🔄 REFRAME", color: "border-violet-300 bg-violet-50 dark:bg-violet-950/30" },
];

const PAGE_LIMIT = 500;
const SIZE_LIMIT_MB = 4;

export default function Storytelling() {
  const { toast } = useToast();
  const editorRef = useRef<HTMLDivElement>(null);

  const [chapters, setChapters] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [chapterTitle, setChapterTitle] = useState("Untitled Chapter");
  const [chapterNumber, setChapterNumber] = useState(1);
  const [reflectionQuestion, setReflectionQuestion] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [wordCount, setWordCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Perspectives
  const [perspectives, setPerspectives] = useState<Record<string, string>>({
    bible: "", boc: "", good: "", ai: "", bad: "", reframe: "",
  });

  // Size warning
  const [sizeWarning, setSizeWarning] = useState(false);
  const [pageEstimate, setPageEstimate] = useState(0);

  const fetchChapters = useCallback(async () => {
    if (!isAuthenticated()) return;
    try {
      const { data } = await communityApi.getFeed({ take: 100 });
      const items = Array.isArray(data) ? data : (data?.items ?? []);
      setChapters(items);
    } catch {
      setChapters([]);
    }
  }, []);

  useEffect(() => { fetchChapters(); }, [fetchChapters]);

  const exec = (cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
    editorRef.current?.focus();
    updateStats();
  };

  const insertChecklist = () => {
    exec("insertHTML", `<div class="stry-check"><input type="checkbox" /> <span>Item</span></div>`);
  };

  const insertImage = () => {
    const input = document.createElement("input");
    input.type = "file"; input.accept = "image/*";
    input.onchange = (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        exec("insertHTML", `<img src="${ev.target?.result}" style="max-width:100%;border-radius:8px;margin:8px 0;" />`);
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const insertAudio = () => {
    const input = document.createElement("input");
    input.type = "file"; input.accept = "audio/*";
    input.onchange = (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        exec("insertHTML", `<audio controls src="${ev.target?.result}" style="margin:8px 0;width:100%;"></audio>`);
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const insertDoc = () => {
    const input = document.createElement("input");
    input.type = "file"; input.accept = ".pdf,.doc,.docx,.txt,.xlsx,.csv";
    input.onchange = (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;
      exec("insertHTML", `<div class="stry-attach">📎 <strong>${file.name}</strong> (${(file.size / 1024).toFixed(1)} KB)</div>`);
    };
    input.click();
  };

  const updateStats = () => {
    const text = editorRef.current?.innerText || "";
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    setWordCount(words);
    const pages = Math.ceil(words / 250);
    setPageEstimate(pages);
    const sizeBytes = new Blob([editorRef.current?.innerHTML || ""]).size;
    setSizeWarning(pages > PAGE_LIMIT || sizeBytes > SIZE_LIMIT_MB * 1024 * 1024);
  };

  const handleNewChapter = () => {
    if (editorRef.current) editorRef.current.innerHTML = "";
    setChapterTitle("Untitled Chapter");
    setChapterNumber(chapters.length + 1);
    setReflectionQuestion("");
    setIsAnonymous(true);
    setPerspectives({ bible: "", boc: "", good: "", ai: "", bad: "", reframe: "" });
    setEditingId(null);
    setWordCount(0);
    setPageEstimate(0);
    setSizeWarning(false);
  };

  const loadChapter = (ch: any) => {
    if (editorRef.current) editorRef.current.innerHTML = ch.content || "";
    setChapterTitle(ch.title ?? ch.chapter_title ?? "Untitled Chapter");
    setChapterNumber(ch.chapterNumber ?? ch.chapter_number ?? 1);
    setReflectionQuestion(ch.reflectionQuestion ?? ch.reflection_question ?? "");
    setIsAnonymous(ch.isAnonymous ?? ch.is_anonymous ?? true);
    setPerspectives({
      bible: ch.perspectives?.bible ?? ch.perspective_bible ?? "",
      boc: ch.perspectives?.boc ?? ch.perspective_boc ?? "",
      good: ch.perspectives?.good ?? ch.perspective_good ?? "",
      ai: ch.perspectives?.ai ?? ch.perspective_ai ?? "",
      bad: ch.perspectives?.bad ?? ch.perspective_bad ?? "",
      reframe: ch.perspectives?.reframe ?? ch.perspective_reframe ?? "",
    });
    setEditingId(ch.id);
    updateStats();
  };

  const handleSave = async () => {
    const html = editorRef.current?.innerHTML || "";
    if (!chapterTitle.trim()) {
      toast({ title: "Missing title", variant: "destructive" });
      return;
    }
    if (!isAuthenticated()) {
      toast({ title: "Not signed in", variant: "destructive" });
      return;
    }

    setSaving(true);
    const payload = {
      title: chapterTitle,
      content: html,
      chapterNumber,
      reflectionQuestion,
      isAnonymous,
      perspectives,
      wordCount,
    };

    try {
      if (editingId) {
        await communityApi.updateStory(editingId, payload);
      } else {
        await communityApi.createStory(payload);
      }
      toast({ title: "Chapter saved ✅" });
      fetchChapters();
    } catch (error: any) {
      toast({
        title: "Error saving",
        description: error.response?.data?.message ?? error.message,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await communityApi.deleteStory(id);
      toast({ title: "Chapter deleted" });
      if (editingId === id) handleNewChapter();
      setDeleteConfirm(null);
      fetchChapters();
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.response?.data?.message ?? error.message,
        variant: "destructive",
      });
    }
  };

  const TBtn = ({ icon: Icon, title, onClick }: { icon: any; title: string; onClick: () => void }) => (
    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClick} title={title}>
      <Icon className="h-4 w-4" />
    </Button>
  );

  return (
    <PageLayout>
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-sky-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <BookOpen className="h-7 w-7 text-amber-600" />
              <h1 className="text-2xl font-bold text-amber-800 dark:text-amber-300">My Story</h1>
            </div>
            <Button onClick={handleNewChapter} className="gap-2 bg-amber-600 hover:bg-amber-700 text-white">
              <Plus className="h-4 w-4" /> New Chapter
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Editor */}
            <div className="lg:col-span-2 space-y-5">
              {/* Chapter Info */}
              <Card className="border-amber-100 dark:border-gray-800 shadow-sm">
                <CardContent className="pt-5 space-y-4">
                  <div className="flex gap-3 items-end flex-wrap">
                    <div className="flex-1 min-w-[200px]">
                      <label className="text-xs font-medium text-muted-foreground mb-1 block">Chapter Title</label>
                      <Input value={chapterTitle} onChange={(e) => setChapterTitle(e.target.value)} className="border-amber-200 dark:border-gray-700" />
                    </div>
                    <div className="w-24">
                      <label className="text-xs font-medium text-muted-foreground mb-1 block">Ch. #</label>
                      <Input type="number" min={1} value={chapterNumber} onChange={(e) => setChapterNumber(Number(e.target.value))} className="border-amber-200 dark:border-gray-700" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Reflection Question</label>
                    <Input placeholder="What is God teaching you through this chapter?" value={reflectionQuestion} onChange={(e) => setReflectionQuestion(e.target.value)} className="border-amber-200 dark:border-gray-700" />
                  </div>
                  <div className="flex items-center gap-3">
                    {isAnonymous ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-amber-600" />}
                    <span className="text-sm">{isAnonymous ? "Anonymous" : "Unveiled"}</span>
                    <Switch checked={!isAnonymous} onCheckedChange={(v) => setIsAnonymous(!v)} />
                  </div>
                </CardContent>
              </Card>

              {/* Rich Text Editor */}
              <Card className="border-amber-100 dark:border-gray-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex items-center gap-0.5 px-3 py-2 flex-wrap border-b bg-muted/30">
                  <TBtn icon={Bold} title="Bold" onClick={() => exec("bold")} />
                  <TBtn icon={Italic} title="Italic" onClick={() => exec("italic")} />
                  <TBtn icon={Underline} title="Underline" onClick={() => exec("underline")} />
                  <TBtn icon={Strikethrough} title="Strikethrough" onClick={() => exec("strikeThrough")} />
                  <Separator orientation="vertical" className="h-5 mx-1" />
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8" title="Text Color"><Palette className="h-4 w-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {TEXT_COLORS.map((c) => (
                        <DropdownMenuItem key={c.value} onClick={() => exec("foreColor", c.value)}>
                          <span className="w-4 h-4 rounded-full mr-2 border" style={{ backgroundColor: c.value }} /> {c.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                  <Separator orientation="vertical" className="h-5 mx-1" />
                  <TBtn icon={AlignLeft} title="Align Left" onClick={() => exec("justifyLeft")} />
                  <TBtn icon={AlignCenter} title="Center" onClick={() => exec("justifyCenter")} />
                  <TBtn icon={AlignRight} title="Align Right" onClick={() => exec("justifyRight")} />
                  <Separator orientation="vertical" className="h-5 mx-1" />
                  <TBtn icon={List} title="Bullet List" onClick={() => exec("insertUnorderedList")} />
                  <TBtn icon={ListOrdered} title="Numbered List" onClick={() => exec("insertOrderedList")} />
                  <TBtn icon={CheckSquare} title="Checklist" onClick={insertChecklist} />
                  <Separator orientation="vertical" className="h-5 mx-1" />
                  <TBtn icon={Image} title="Insert Image" onClick={insertImage} />
                  <TBtn icon={Mic} title="Insert Audio" onClick={insertAudio} />
                  <TBtn icon={Paperclip} title="Attach Document" onClick={insertDoc} />
                </div>

                <CardContent className="pt-3 space-y-2">
                  <div
                    ref={editorRef}
                    contentEditable
                    suppressContentEditableWarning
                    onInput={updateStats}
                    onKeyDown={(e) => {
                      if (e.ctrlKey && e.shiftKey && e.key === "9") { e.preventDefault(); insertChecklist(); }
                    }}
                    className="min-h-[280px] max-h-[500px] overflow-auto outline-none p-4 rounded-lg bg-white dark:bg-gray-900 border border-amber-200 dark:border-gray-700 text-sm leading-relaxed prose prose-sm max-w-none"
                  />
                  <div className="flex items-center justify-between text-xs text-muted-foreground flex-wrap gap-2">
                    <span>{wordCount} words · ~{pageEstimate} pages</span>
                    {sizeWarning && (
                      <span className="flex items-center gap-1 text-orange-600 font-medium">
                        <AlertTriangle className="h-3.5 w-3.5" /> Approaching {PAGE_LIMIT} page / {SIZE_LIMIT_MB}MB limit
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Perspectives Preview */}
              <Card className="border-amber-100 dark:border-gray-800 shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-amber-800 dark:text-amber-300">Perspectives</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {PERSPECTIVES.map((p) => (
                    <Collapsible key={p.key}>
                      <CollapsibleTrigger className={`w-full flex items-center justify-between p-3 rounded-lg border text-sm font-medium ${p.color}`}>
                        <span>{p.label}</span>
                        <ChevronDown className="h-4 w-4" />
                      </CollapsibleTrigger>
                      <CollapsibleContent className="px-3 pt-2 pb-3">
                        <textarea
                          placeholder={`Write the ${p.label.split(" ")[1]} perspective...`}
                          value={perspectives[p.key]}
                          onChange={(e) => setPerspectives((prev) => ({ ...prev, [p.key]: e.target.value }))}
                          className="w-full min-h-[80px] text-sm p-2 rounded border border-muted bg-background resize-y outline-none focus:ring-1 focus:ring-amber-400"
                        />
                      </CollapsibleContent>
                    </Collapsible>
                  ))}
                </CardContent>
              </Card>

              {/* Save */}
              <Button onClick={handleSave} disabled={saving} className="bg-amber-600 hover:bg-amber-700 text-white gap-2">
                <Save className="h-4 w-4" /> {saving ? "Saving..." : editingId ? "Update Chapter" : "Save Chapter"}
              </Button>
            </div>

            {/* Sidebar: Chapter List */}
            <div>
              <Card className="border-amber-100 dark:border-gray-800 shadow-sm sticky top-24">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base text-amber-800 dark:text-amber-300">Chapters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 max-h-[60vh] overflow-auto">
                  {chapters.length === 0 && (
                    <p className="text-sm text-muted-foreground">No chapters yet. Start writing your story!</p>
                  )}
                  {chapters.map((ch) => (
                    <div
                      key={ch.id}
                      className={`p-3 rounded-lg border transition-colors cursor-pointer ${editingId === ch.id
                        ? "border-amber-500 bg-amber-50 dark:bg-amber-900/20"
                        : "border-muted hover:bg-amber-50 dark:hover:bg-gray-800"
                        }`}
                    >
                      <div className="flex items-center justify-between" onClick={() => loadChapter(ch)}>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">Ch. {ch.chapter_number}: {ch.chapter_title}</p>
                          <p className="text-xs text-muted-foreground">{ch.word_count || 0} words · {ch.is_anonymous ? "Anonymous" : "Unveiled"}</p>
                        </div>
                        <div className="flex gap-1 ml-2">
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={(e) => { e.stopPropagation(); loadChapter(ch); }}>
                            <Edit3 className="h-3.5 w-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={(e) => { e.stopPropagation(); setDeleteConfirm(ch.id); }}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirm */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this chapter?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">This action cannot be undone.</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => deleteConfirm && handleDelete(deleteConfirm)}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <style>{`
        [contenteditable]:empty:before {
          content: "Begin your chapter...";
          color: hsl(var(--muted-foreground));
        }
        .stry-check {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 4px 0;
        }
        .stry-check input[type="checkbox"] {
          width: 16px;
          height: 16px;
          cursor: pointer;
        }
        .stry-attach {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: hsl(var(--muted));
          padding: 6px 12px;
          border-radius: 8px;
          margin: 4px 0;
          font-size: 13px;
        }
      `}</style>
    </PageLayout>
  );
}
