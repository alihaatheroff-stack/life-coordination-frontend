import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createLCDocument, getLCDocument, subscribeToDocumentChanges, updateLCDocument } from "@/services/lcOfficeService";
import { isLocalDocId } from "@/lib/lcofficeLocal";
import { StoryChapterPanel } from "@/components/story/StoryChapterPanel";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  ArrowLeft, 
  Save, 
  Users, 
  MessageSquare, 
  History,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  CheckSquare,
  IndentIncrease,
  IndentDecrease,
  Link,
  Image,
  Table,
  Undo,
  Redo,
  Printer,
  Download,
  Upload,
  Copy,
  Scissors,
  Clipboard,
  FileText,
  PenTool,
  StickyNote,
  Calendar,
  Share2,
  Trash2,
  Plus,
  Search,
  Replace,
  Maximize,
  ChevronDown
} from "lucide-react";

export default function Document() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("Untitled Document");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [isDevDoc, setIsDevDoc] = useState(false);
  const [fontSize, setFontSize] = useState("12");
  const [fontFamily, setFontFamily] = useState("Arial");
  const [isStoryChapter, setIsStoryChapter] = useState(false);
  const [driveFolderId, setDriveFolderId] = useState<string | null>(null);
  const [storyMeta, setStoryMeta] = useState<LCDocMeta | undefined>();
  const editorRef = useRef<HTMLDivElement>(null);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (id?.startsWith('dev-doc-')) {
      setIsDevDoc(true);
      setTitle("Dev Mode Document");
      return;
    }
    void loadDocument();
    if (!isLocalDocId(id)) {
      subscribeToChanges();
    }
  }, [id]);

  const loadDocument = async () => {
    if (!id) return;
    const data = await getLCDocument(id);

    if (!data) {
      toast.error("Failed to load document");
      navigate("/lcdocs");
      return;
    }

    setTitle(data.title);
    const contentData = data.content as { html?: string; text?: string };
    setIsStoryChapter(isStoryChapterContent(data.content));
    const meta = readDocMeta(data.content);
    setStoryMeta(meta);
    setDriveFolderId(meta?.driveFolderId ?? null);
    if (editorRef.current) {
      editorRef.current.innerHTML = contentData?.html || contentData?.text || "";
    }
  };

  const subscribeToChanges = () => {
    if (!id) return;
    return subscribeToDocumentChanges(id, (updated) => {
      setTitle(updated.title);
      if (editorRef.current && updated.content?.html) {
        editorRef.current.innerHTML = updated.content.html;
      }
    });
  };

  const handleContentChange = () => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      saveDocument(title, editorRef.current?.innerHTML || "");
    }, 1500);
  };

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      saveDocument(value, editorRef.current?.innerHTML || "");
    }, 1000);
  };

  const saveDocument = async (docTitle: string, docContent: string, showToast = false) => {
    if (isDevDoc || !id) {
      setSaving(true);
      setTimeout(() => {
        setSaving(false);
        toast.success(isDevDoc ? "Document saved (Dev Mode)" : "Document saved");
      }, 300);
      return;
    }

    setSaving(true);
    const content = isStoryChapter
      ? buildStoryChapterContent(docContent, {
          kind: "story_chapter",
          ...storyMeta,
          driveFolderId: driveFolderId ?? storyMeta?.driveFolderId,
        })
      : buildDocContent(docContent);

    const updated = await updateLCDocument(id, {
      title: docTitle,
      content,
    });

    setSaving(false);
    if (!updated) {
      toast.error("Failed to save document");
    } else if (showToast) {
      toast.success("Document saved");
    }
  };

  const createNewDocument = async () => {
    try {
      const doc = await createLCDocument("Untitled Document", buildDocContent(""));
      navigate(`/document/${doc.id}`);
    } catch {
      toast.error("Failed to create document");
    }
  };

  // Text formatting commands
  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    handleContentChange();
  };

  const insertChecklist = () => {
    execCommand("insertHTML", `<div class="checklist-item"><input type="checkbox" /> <span>Checklist item</span></div>`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top Menu Bar */}
      <div className="border-b border-black bg-white">
        <div className="flex items-center gap-1 px-4 py-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate("/drive")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-1 flex-1">
            <Input
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              className="max-w-xs h-8 font-semibold border-0 focus-visible:ring-0 text-sm"
            />
            {saving && <span className="text-xs text-muted-foreground ml-2">Saving...</span>}
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs" onClick={() => navigate("/note-sync")}>
              <StickyNote className="h-3.5 w-3.5" /> Note-Sync
            </Button>
            <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs" onClick={() => navigate("/calendar-sync")}>
              <Calendar className="h-3.5 w-3.5" /> Calendar-Sync
            </Button>
            <Button variant="ghost" size="sm" className="h-8 gap-1 text-xs" onClick={() => navigate("/e-sign")}>
              <PenTool className="h-3.5 w-3.5" /> E-Sign
            </Button>
            <Separator orientation="vertical" className="h-5 mx-1" />
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Share2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Users className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex items-center gap-1 border-b border-black bg-white px-4 py-1 text-sm">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">File</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => void createNewDocument()}>
                <Plus className="h-4 w-4 mr-2" /> New Document
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/lcdocs")}>
                <Upload className="h-4 w-4 mr-2" /> Open
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => void saveDocument(title, editorRef.current?.innerHTML || "", true)}>
                <Save className="h-4 w-4 mr-2" /> Save
              </DropdownMenuItem>
              <DropdownMenuItem><Download className="h-4 w-4 mr-2" /> Download</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem><Printer className="h-4 w-4 mr-2" /> Print</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">Edit</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => execCommand("undo")}><Undo className="h-4 w-4 mr-2" /> Undo</DropdownMenuItem>
              <DropdownMenuItem onClick={() => execCommand("redo")}><Redo className="h-4 w-4 mr-2" /> Redo</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => execCommand("cut")}><Scissors className="h-4 w-4 mr-2" /> Cut</DropdownMenuItem>
              <DropdownMenuItem onClick={() => execCommand("copy")}><Copy className="h-4 w-4 mr-2" /> Copy</DropdownMenuItem>
              <DropdownMenuItem onClick={() => execCommand("paste")}><Clipboard className="h-4 w-4 mr-2" /> Paste</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem><Search className="h-4 w-4 mr-2" /> Find</DropdownMenuItem>
              <DropdownMenuItem><Replace className="h-4 w-4 mr-2" /> Find & Replace</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">View</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem><Maximize className="h-4 w-4 mr-2" /> Full Screen</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Print Layout</DropdownMenuItem>
              <DropdownMenuItem>Page Break Preview</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">Insert</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => execCommand("insertImage", prompt("Image URL:") || "")}><Image className="h-4 w-4 mr-2" /> Image</DropdownMenuItem>
              <DropdownMenuItem><Table className="h-4 w-4 mr-2" /> Table</DropdownMenuItem>
              <DropdownMenuItem onClick={() => execCommand("createLink", prompt("Link URL:") || "")}><Link className="h-4 w-4 mr-2" /> Link</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={insertChecklist}><CheckSquare className="h-4 w-4 mr-2" /> Checklist</DropdownMenuItem>
              <DropdownMenuItem><Calendar className="h-4 w-4 mr-2" /> Date</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">Format</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Text</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem onClick={() => execCommand("bold")}><Bold className="h-4 w-4 mr-2" /> Bold</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => execCommand("italic")}><Italic className="h-4 w-4 mr-2" /> Italic</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => execCommand("underline")}><Underline className="h-4 w-4 mr-2" /> Underline</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => execCommand("strikeThrough")}><Strikethrough className="h-4 w-4 mr-2" /> Strikethrough</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Paragraph</DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem onClick={() => execCommand("justifyLeft")}><AlignLeft className="h-4 w-4 mr-2" /> Align Left</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => execCommand("justifyCenter")}><AlignCenter className="h-4 w-4 mr-2" /> Center</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => execCommand("justifyRight")}><AlignRight className="h-4 w-4 mr-2" /> Align Right</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => execCommand("justifyFull")}><AlignJustify className="h-4 w-4 mr-2" /> Justify</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => execCommand("insertUnorderedList")}><List className="h-4 w-4 mr-2" /> Bullet List</DropdownMenuItem>
              <DropdownMenuItem onClick={() => execCommand("insertOrderedList")}><ListOrdered className="h-4 w-4 mr-2" /> Numbered List</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => execCommand("indent")}><IndentIncrease className="h-4 w-4 mr-2" /> Increase Indent</DropdownMenuItem>
              <DropdownMenuItem onClick={() => execCommand("outdent")}><IndentDecrease className="h-4 w-4 mr-2" /> Decrease Indent</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Formatting Toolbar */}
        <div className="flex flex-wrap items-center gap-1 border-b border-black bg-white px-4 py-2">
          {/* Font Family */}
          <Select value={fontFamily} onValueChange={(v) => { setFontFamily(v); execCommand("fontName", v); }}>
            <SelectTrigger className="h-8 w-32 border-black text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Arial">Arial</SelectItem>
              <SelectItem value="Times New Roman">Times New Roman</SelectItem>
              <SelectItem value="Georgia">Georgia</SelectItem>
              <SelectItem value="Verdana">Verdana</SelectItem>
              <SelectItem value="Courier New">Courier New</SelectItem>
            </SelectContent>
          </Select>

          {/* Font Size */}
          <Select value={fontSize} onValueChange={(v) => { setFontSize(v); execCommand("fontSize", v); }}>
            <SelectTrigger className="h-8 w-16 border-black text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {["1", "2", "3", "4", "5", "6", "7"].map((s) => (
                <SelectItem key={s} value={s}>{s === "1" ? "8" : s === "2" ? "10" : s === "3" ? "12" : s === "4" ? "14" : s === "5" ? "18" : s === "6" ? "24" : "36"}pt</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Separator orientation="vertical" className="h-6 mx-1" />

          {/* Text Formatting */}
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("bold")} title="Bold">
            <Bold className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("italic")} title="Italic">
            <Italic className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("underline")} title="Underline">
            <Underline className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("strikeThrough")} title="Strikethrough">
            <Strikethrough className="h-4 w-4" />
          </Button>

          <Separator orientation="vertical" className="h-6 mx-1" />

          {/* Alignment */}
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("justifyLeft")} title="Align Left">
            <AlignLeft className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("justifyCenter")} title="Center">
            <AlignCenter className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("justifyRight")} title="Align Right">
            <AlignRight className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("justifyFull")} title="Justify">
            <AlignJustify className="h-4 w-4" />
          </Button>

          <Separator orientation="vertical" className="h-6 mx-1" />

          {/* Lists & Indent */}
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("insertUnorderedList")} title="Bullet List">
            <List className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("insertOrderedList")} title="Numbered List">
            <ListOrdered className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={insertChecklist} title="Checklist">
            <CheckSquare className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("outdent")} title="Decrease Indent">
            <IndentDecrease className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("indent")} title="Increase Indent">
            <IndentIncrease className="h-4 w-4" />
          </Button>

          <Separator orientation="vertical" className="h-6 mx-1" />

          {/* Insert */}
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("createLink", prompt("Enter URL:") || "")} title="Insert Link">
            <Link className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("insertImage", prompt("Image URL:") || "")} title="Insert Image">
            <Image className="h-4 w-4" />
          </Button>

          <Separator orientation="vertical" className="h-6 mx-1" />

          {/* Undo/Redo */}
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("undo")} title="Undo">
            <Undo className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => execCommand("redo")} title="Redo">
            <Redo className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 overflow-auto bg-white">
        <div className="max-w-4xl mx-auto my-8">
          <div 
            className="min-h-[800px] rounded-sm border border-black bg-white p-16"
            style={{ fontFamily }}
          >
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={handleContentChange}
              className="outline-none min-h-[700px] text-base leading-relaxed prose prose-sm max-w-none"
              style={{ fontSize: `${fontSize === "1" ? 8 : fontSize === "2" ? 10 : fontSize === "3" ? 12 : fontSize === "4" ? 14 : fontSize === "5" ? 18 : fontSize === "6" ? 24 : 36}px` }}
            />
          </div>
        </div>
      </div>

      {isStoryChapter && id && !isDevDoc ? (
        <StoryChapterPanel
          storyDocId={id}
          chapterTitle={title}
          getStoryHtml={() => editorRef.current?.innerHTML || ""}
          driveFolderId={driveFolderId}
          onFolderCreated={(folderId) => {
            setDriveFolderId(folderId);
            setStoryMeta((prev) => ({ ...prev, driveFolderId: folderId }));
          }}
          onBeforeSubmit={async () => {
            await saveDocument(title, editorRef.current?.innerHTML || "", false);
          }}
        />
      ) : null}

      <style>{`
        [contenteditable]:empty:before {
          content: "Start typing...";
          color: hsl(var(--muted-foreground));
        }
        .checklist-item {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 4px 0;
        }
        .checklist-item input[type="checkbox"] {
          width: 16px;
          height: 16px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
