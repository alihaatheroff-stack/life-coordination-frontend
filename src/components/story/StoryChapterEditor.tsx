import { useState, useEffect, useRef, useCallback, type RefObject } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import {
  buildStoryChapterContent,
  readDocMeta,
  type LCDocMeta,
} from "@/services/lcDocsService";
import { getLCDocument, updateLCDocument, deleteLCDocument } from "@/services/lcOfficeService";
import { createNewStoryChapterDoc, findStoryChapterDocuments } from "@/services/lcStoryChapterService";
import { isLocalDocId } from "@/lib/lcofficeLocal";
import { StoryChapterHeader, MENU_ITEMS } from "@/components/story/StoryChapterHeader";
import { toast } from "sonner";
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";
import {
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
  Link,
  Image,
  Table,
  Undo,
  Redo,
  Printer,
  Download,
  Copy,
  Scissors,
  Clipboard,
  Save,
  Cloud,
  Search,
  Replace,
  Loader2,
} from "lucide-react";
import { useStorySections } from "@/components/story/StorySectionsContext";
import {
  DocumentPageFrame,
  DOC_PAGE_MIN_HEIGHT_INCHES,
} from "@/components/story/DocumentRulers";
import type { ChecklistStyle } from "@/lib/plannerChecklist";
import { insertChecklistAtSelection, wireChecklistEditor } from "@/lib/editorChecklist";

type StoryChapterEditorProps = {
  docId: string;
  chapterNumber?: number;
  title?: string;
  onTitleChange?: (title: string) => void;
};

function StoryChapterCanvas({
  editorRef,
  fontFamily,
  fontSize,
  zoom,
  onContentChange,
}: {
  editorRef: RefObject<HTMLDivElement>;
  fontFamily: string;
  fontSize: string;
  zoom: string;
  onContentChange: () => void;
}) {
  const zoomScale = Number(zoom) / 100;

  return (
    <div
      className="h-full min-h-full w-full"
      style={{
        zoom: zoomScale,
        minHeight: `${DOC_PAGE_MIN_HEIGHT_INCHES}in`,
      }}
    >
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={onContentChange}
        data-placeholder="Begin writing your story here..."
        className="story-chapter-editor h-full min-h-full w-full outline-none leading-[1.15]"
        style={{
          fontFamily,
          fontSize: `${fontSize}pt`,
          minHeight: `${DOC_PAGE_MIN_HEIGHT_INCHES}in`,
          padding: "1in",
        }}
      />
    </div>
  );
}

export function StoryChapterEditor({
  docId,
  chapterNumber = 1,
  title: titleProp,
  onTitleChange: onTitleChangeProp,
}: StoryChapterEditorProps) {
  const navigate = useNavigate();
  const storySections = useStorySections();
  const [title, setTitle] = useState(titleProp ?? "Chapter 1");
  const [saving, setSaving] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);
  const [fontSize, setFontSize] = useState("11");
  const [fontFamily, setFontFamily] = useState("Times New Roman");
  const [zoom, setZoom] = useState("100");
  const [stylePreset, setStylePreset] = useState("normal");
  const [selectedPerspective, setSelectedPerspective] = useState("story");
  const [driveFolderId, setDriveFolderId] = useState<string | null>(null);
  const [storyMeta, setStoryMeta] = useState<LCDocMeta | undefined>();
  const editorRef = useRef<HTMLDivElement>(null);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const loadDocument = useCallback(async () => {
    setLoading(true);
    const data = await getLCDocument(docId);
    if (!data) {
      toast.error("Failed to load story chapter");
      navigate("/lcdocs");
      return;
    }

    setTitle(data.title || "Chapter 1");
    onTitleChangeProp?.(data.title || "Chapter 1");
    const contentData = data.content as { html?: string; text?: string };
    const meta = readDocMeta(data.content);
    setStoryMeta(meta);
    setDriveFolderId(meta?.driveFolderId ?? null);
    if (editorRef.current) {
      editorRef.current.innerHTML = contentData?.html || contentData?.text || "";
    }
    setLastSyncedAt(new Date(data.updated_at));
    setLoading(false);
  }, [docId, navigate, onTitleChangeProp]);

  useEffect(() => {
    if (titleProp === undefined || titleProp === title) return;
    setTitle(titleProp);
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      void saveDocument(titleProp, editorRef.current?.innerHTML || "");
    }, 500);
  }, [titleProp, title]);

  useEffect(() => {
    void loadDocument();
  }, [loadDocument]);

  const handleFindChapter = useCallback(async () => {
    const chapters = await findStoryChapterDocuments();
    const query = prompt("Find chapter", title);
    if (!query?.trim()) return;

    const match = chapters.find((chapter) =>
      (chapter.title || "").toLowerCase().includes(query.trim().toLowerCase())
    );
    if (match) {
      navigate(`/document/${match.id}`);
      toast.success(`Opened ${match.title}`);
      return;
    }
    toast.error("No matching chapter found");
  }, [navigate, title]);

  const handleAddChapter = useCallback(async () => {
    try {
      const chapters = await findStoryChapterDocuments();
      const nextNum =
        chapters.reduce((max, chapter) => {
          const match = (chapter.title || "").match(/chapter\s*(\d+)/i);
          return match ? Math.max(max, Number(match[1])) : max;
        }, 0) + 1;
      const newTitle = `Chapter ${nextNum}`;
      const doc = await createNewStoryChapterDoc(newTitle);
      navigate(`/document/${doc.id}`);
      toast.success(`${newTitle} created`);
    } catch (error) {
      console.error(error);
      toast.error("Could not create chapter");
    }
  }, [navigate]);

  const handleRemoveChapter = useCallback(async () => {
    const chapters = await findStoryChapterDocuments();
    if (chapters.length <= 1) {
      toast.info("Cannot remove the only chapter");
      return;
    }
    if (!window.confirm(`Remove "${title}"? This cannot be undone.`)) return;

    const ok = await deleteLCDocument(docId);
    if (!ok) {
      toast.error("Could not remove chapter");
      return;
    }

    const remaining = chapters.filter((chapter) => chapter.id !== docId);
    navigate(`/document/${remaining[0].id}`);
    toast.success("Chapter removed");
  }, [docId, navigate, title]);

  useEffect(() => {
    if (isLocalDocId(docId)) return;

    const channel = supabase
      .channel(`story-document-${docId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "documents",
          filter: `id=eq.${docId}`,
        },
        (payload) => {
          const updated = payload.new as { title?: string; content?: { html?: string } };
          if (updated.title) setTitle(updated.title);
          if (editorRef.current && updated.content?.html) {
            editorRef.current.innerHTML = updated.content.html;
          }
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [docId]);

  const saveDocument = async (docTitle: string, docContent: string, showToast = false) => {
    setSaving(true);
    const content = buildStoryChapterContent(docContent, {
      kind: "story_chapter",
      ...storyMeta,
      driveFolderId: driveFolderId ?? storyMeta?.driveFolderId,
    });

    const updated = await updateLCDocument(docId, {
      title: docTitle,
      content,
    });

    setSaving(false);
    if (!updated) {
      toast.error("Failed to save");
    } else {
      setLastSyncedAt(new Date(updated.updated_at));
      if (showToast) {
        toast.success("Saved to LC Drive");
      }
    }
  };

  const handleContentChange = () => {
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      void saveDocument(title, editorRef.current?.innerHTML || "");
    }, 1500);
  };

  const handleTitleChange = (value: string) => {
    setTitle(value);
    onTitleChangeProp?.(value);
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      void saveDocument(value, editorRef.current?.innerHTML || "");
    }, 1000);
  };

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    handleContentChange();
  };

  const handleFontSizeChange = (size: string) => {
    setFontSize(size);
    if (editorRef.current) {
      editorRef.current.style.fontSize = `${size}pt`;
      editorRef.current.focus();
    }
  };

  const handleFontFamilyChange = (family: string) => {
    setFontFamily(family);
    if (editorRef.current) {
      editorRef.current.style.fontFamily = family;
      editorRef.current.focus();
    }
  };

  useEffect(() => {
    if (loading || !editorRef.current) return;
    editorRef.current.style.fontFamily = fontFamily;
    editorRef.current.style.fontSize = `${fontSize}pt`;
  }, [loading, fontFamily, fontSize]);

  const applyStylePreset = (preset: string) => {
    setStylePreset(preset);
    const tagMap: Record<string, string> = {
      normal: "p",
      title: "h1",
      subtitle: "h2",
      h1: "h1",
      h2: "h2",
      h3: "h3",
    };
    execCommand("formatBlock", tagMap[preset] ?? "p");
  };

  const insertChecklist = (style: ChecklistStyle) => {
    if (!editorRef.current) return;
    insertChecklistAtSelection(editorRef.current, style);
    handleContentChange();
  };

  useEffect(() => {
    if (!editorRef.current) return;
    return wireChecklistEditor(editorRef.current);
  }, [loading]);

  useEffect(() => {
    storySections.registerWriteHandler((section) => {
      setSelectedPerspective(section.id);
      storySections.setActiveSectionId(section.id);
      if (editorRef.current) {
        editorRef.current.focus();
        const block = `<h2 style="color:${section.color}">${section.title}</h2><p><br></p>`;
        document.execCommand("insertHTML", false, block);
        handleContentChange();
      }
    });
    return () => storySections.registerWriteHandler(null);
  }, [storySections]);

  const renderMenuContent = (menu: (typeof MENU_ITEMS)[number]) => {
    switch (menu) {
      case "File":
        return (
          <>
            <DropdownMenuItem onClick={() => void saveDocument(title, editorRef.current?.innerHTML || "", true)}>
              <Save className="mr-2 h-4 w-4" /> Save
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate(driveFolderId ? `/drive?folder=${driveFolderId}` : "/drive")}>
              <Cloud className="mr-2 h-4 w-4" /> Open in LC Drive
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem><Download className="mr-2 h-4 w-4" /> Download</DropdownMenuItem>
            <DropdownMenuItem onClick={() => window.print()}>
              <Printer className="mr-2 h-4 w-4" /> Print
            </DropdownMenuItem>
          </>
        );
      case "Edit":
        return (
          <>
            <DropdownMenuItem onClick={() => execCommand("undo")}><Undo className="mr-2 h-4 w-4" /> Undo</DropdownMenuItem>
            <DropdownMenuItem onClick={() => execCommand("redo")}><Redo className="mr-2 h-4 w-4" /> Redo</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => execCommand("cut")}><Scissors className="mr-2 h-4 w-4" /> Cut</DropdownMenuItem>
            <DropdownMenuItem onClick={() => execCommand("copy")}><Copy className="mr-2 h-4 w-4" /> Copy</DropdownMenuItem>
            <DropdownMenuItem onClick={() => execCommand("paste")}><Clipboard className="mr-2 h-4 w-4" /> Paste</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem><Search className="mr-2 h-4 w-4" /> Find</DropdownMenuItem>
            <DropdownMenuItem><Replace className="mr-2 h-4 w-4" /> Find & Replace</DropdownMenuItem>
          </>
        );
      case "Insert":
        return (
          <>
            <DropdownMenuItem onClick={() => {
              const url = prompt("Image URL:");
              if (url) execCommand("insertImage", url);
            }}><Image className="mr-2 h-4 w-4" /> Image</DropdownMenuItem>
            <DropdownMenuItem><Table className="mr-2 h-4 w-4" /> Table</DropdownMenuItem>
            <DropdownMenuItem onClick={() => {
              const url = prompt("Link URL:");
              if (url) execCommand("createLink", url);
            }}><Link className="mr-2 h-4 w-4" /> Link</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => insertChecklist("strike")}><CheckSquare className="mr-2 h-4 w-4" /> Checklist</DropdownMenuItem>
          </>
        );
      case "Format":
        return (
          <>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Text</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem onClick={() => execCommand("bold")}><Bold className="mr-2 h-4 w-4" /> Bold</DropdownMenuItem>
                <DropdownMenuItem onClick={() => execCommand("italic")}><Italic className="mr-2 h-4 w-4" /> Italic</DropdownMenuItem>
                <DropdownMenuItem onClick={() => execCommand("underline")}><Underline className="mr-2 h-4 w-4" /> Underline</DropdownMenuItem>
                <DropdownMenuItem onClick={() => execCommand("strikeThrough")}><Strikethrough className="mr-2 h-4 w-4" /> Strikethrough</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>Paragraph</DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem onClick={() => execCommand("justifyLeft")}><AlignLeft className="mr-2 h-4 w-4" /> Align Left</DropdownMenuItem>
                <DropdownMenuItem onClick={() => execCommand("justifyCenter")}><AlignCenter className="mr-2 h-4 w-4" /> Center</DropdownMenuItem>
                <DropdownMenuItem onClick={() => execCommand("justifyRight")}><AlignRight className="mr-2 h-4 w-4" /> Align Right</DropdownMenuItem>
                <DropdownMenuItem onClick={() => execCommand("justifyFull")}><AlignJustify className="mr-2 h-4 w-4" /> Justify</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </>
        );
      default:
        return (
          <DropdownMenuItem disabled className="text-muted-foreground">
            Coming soon
          </DropdownMenuItem>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#3F3697]" />
      </div>
    );
  }

  return (
    <div className="relative flex h-[calc(100dvh-10rem)] min-h-0 w-full flex-col bg-white text-foreground">
      <StoryChapterHeader
        saving={saving}
        lastSyncedAt={lastSyncedAt}
        zoom={zoom}
        onZoomChange={setZoom}
        stylePreset={stylePreset}
        onStylePresetChange={applyStylePreset}
        fontFamily={fontFamily}
        onFontFamilyChange={handleFontFamilyChange}
        fontSize={fontSize}
        onFontSizeChange={handleFontSizeChange}
        onFindChapter={() => void handleFindChapter()}
        onAddChapter={() => void handleAddChapter()}
        onRemoveChapter={() => void handleRemoveChapter()}
        selectedPerspective={selectedPerspective}
        onPerspectiveChange={(value) => {
          setSelectedPerspective(value);
          storySections.setActiveSectionId(value);
        }}
        onExec={execCommand}
        onInsertChecklist={insertChecklist}
        onSave={() => void saveDocument(title, editorRef.current?.innerHTML || "", true)}
        onNewDocument={async () => {
          const doc = await createNewStoryChapterDoc();
          navigate(`/document/${doc.id}`);
        }}
        onOpenDrive={() => navigate(driveFolderId ? `/drive?folder=${driveFolderId}` : "/drive")}
        onPrint={() => window.print()}
        menuContent={renderMenuContent}
      />

      {/* Editor canvas with rulers — full width */}
      <div className="flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-white">
        <DocumentPageFrame>
          <StoryChapterCanvas
            editorRef={editorRef}
            fontFamily={fontFamily}
            fontSize={fontSize}
            zoom={zoom}
            onContentChange={handleContentChange}
          />
        </DocumentPageFrame>
      </div>
      <style>{`
        .story-chapter-editor:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          font-style: italic;
          font-size: inherit;
          pointer-events: none;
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
          accent-color: #3F3697;
        }
        .checklist-item[data-checklist-style="strike"] .checklist-checkbox:checked + .checklist-text {
          color: #5f6368;
          text-decoration: line-through;
        }
        .checklist-text {
          flex: 1;
          min-width: 0;
          outline: none;
        }
      `}</style>
    </div>
  );
}
