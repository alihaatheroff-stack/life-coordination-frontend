import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import {
  FileText,
  Plus,
  Clock,
  Search,
  Grid,
  List,
  Star,
  MoreVertical,
  Trash2,
  Copy,
  Share2,
  Cloud,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  buildDocContent,
  buildStoryChapterContent,
  getDocPreviewText,
  LC_DOC_TEMPLATES,
  type LCDocTemplateId,
} from "@/services/lcDocsService";
import { getPlatformUser } from "@/services/supabaseAuthSync";
import { createLCDocument, deleteLCDocument, listLCDocuments } from "@/services/lcOfficeService";

type LCDocument = {
  id: string;
  title: string;
  content: { html?: string; text?: string } | null;
  updated_at: string;
};

export default function LCDocs() {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState<LCDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [signedIn, setSignedIn] = useState(false);

  const loadDocuments = useCallback(async () => {
    try {
      await getPlatformUser();
      setSignedIn(true);
      const data = await listLCDocuments();
      setDocuments(data as LCDocument[]);
    } catch (error) {
      console.error("Error loading documents:", error);
      toast.error("Failed to load documents");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDocuments();
  }, [loadDocuments]);

  const createDocument = async (templateId: LCDocTemplateId = "blank") => {
    setCreating(true);

    try {
      const template = LC_DOC_TEMPLATES.find((item) => item.id === templateId) ?? LC_DOC_TEMPLATES[0];
      const content =
        templateId === "story"
          ? buildStoryChapterContent(template.html)
          : buildDocContent(template.html);
      const doc = await createLCDocument(template.title, content);
      navigate(`/document/${doc.id}`);
    } catch (error) {
      console.error("Error creating document:", error);
      toast.error("Failed to create document");
    } finally {
      setCreating(false);
    }
  };

  const deleteDocument = async (id: string) => {
    const ok = await deleteLCDocument(id);
    if (!ok) {
      toast.error("Failed to delete document");
    } else {
      toast.success("Document deleted");
      void loadDocuments();
    }
  };

  const duplicateDocument = async (doc: LCDocument) => {
    try {
      await createLCDocument(`${doc.title} (Copy)`, doc.content ?? buildDocContent(""));
      toast.success("Document duplicated");
      void loadDocuments();
    } catch {
      toast.error("Failed to duplicate document");
    }
  };

  const filteredDocs = documents.filter((doc) =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const lcDocCardClass =
    "overflow-hidden rounded-lg border border-black bg-white shadow-none";

  return (
    <PageLayout showFooter={false}>
      <div className="min-h-[calc(100dvh-8rem)] bg-white">
        <div className="bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">LC Docs</h1>
                <p className="text-xs text-muted-foreground">Synced with LC Drive</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => navigate("/drive")} className="gap-2 border-black">
                <Cloud className="h-4 w-4" />
                LC Drive
              </Button>
              <Button onClick={() => void createDocument("blank")} disabled={creating} className="gap-2">
                <Plus className="h-4 w-4" />
                {creating ? "Creating..." : "Blank"}
              </Button>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-black bg-white pl-10"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={view === "grid" ? "secondary" : "ghost"}
                size="icon"
                onClick={() => setView("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={view === "list" ? "secondary" : "ghost"}
                size="icon"
                onClick={() => setView("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="mb-4 text-lg font-semibold text-foreground">Start a new document</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
              {LC_DOC_TEMPLATES.map((template) => (
                <Card
                  key={template.id}
                  className={`${lcDocCardClass} cursor-pointer transition-transform hover:-translate-y-0.5`}
                  onClick={() => void createDocument(template.id)}
                >
                  <CardContent className="flex min-h-[140px] flex-col items-center justify-center p-6 text-center">
                    {template.id === "blank" ? (
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <Plus className="h-6 w-6 text-primary" />
                      </div>
                    ) : (
                      <span className="mb-3 text-3xl">{template.icon}</span>
                    )}
                    <span className="text-sm font-medium">{template.name}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-semibold text-foreground">Recent documents</h2>

            {!signedIn && !loading ? (
              <Card className={`${lcDocCardClass} p-12 text-center`}>
                <FileText className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
                <h3 className="mb-2 font-semibold">Sign in to use LC Docs</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Create blank documents, use templates, and access your recent files.
                </p>
                <Button onClick={() => navigate("/auth")}>Sign in</Button>
              </Card>
            ) : loading ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className={`${lcDocCardClass} animate-pulse`}>
                    <div className="h-36 border-b border-black p-4">
                      <div className="h-full rounded bg-neutral-100" />
                    </div>
                    <div className="space-y-2 p-4">
                      <div className="h-4 w-3/4 rounded bg-neutral-100" />
                      <div className="h-3 w-1/2 rounded bg-neutral-100" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : filteredDocs.length === 0 ? (
              <Card className={`${lcDocCardClass} p-12 text-center`}>
                <FileText className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
                <h3 className="mb-2 font-semibold">No documents yet</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Create your first document to get started
                </p>
                <Button onClick={() => void createDocument("blank")}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Document
                </Button>
              </Card>
            ) : view === "grid" ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {filteredDocs.map((doc) => (
                  <Card
                    key={doc.id}
                    className={`${lcDocCardClass} group cursor-pointer transition-transform hover:-translate-y-0.5`}
                    onClick={() => navigate(`/document/${doc.id}`)}
                  >
                    <div className="relative h-36 p-4">
                      <div className="line-clamp-5 text-xs text-muted-foreground">
                        {getDocPreviewText(doc.content)}
                      </div>
                      <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="icon" className="h-8 w-8 bg-white/80">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={(e) => {
                                e.stopPropagation();
                                void duplicateDocument(doc);
                              }}
                            >
                              <Copy className="mr-2 h-4 w-4" /> Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                              <Share2 className="mr-2 h-4 w-4" /> Share
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={(e) => {
                                e.stopPropagation();
                                void deleteDocument(doc.id);
                              }}
                            >
                              <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                    <div className="border-t border-black p-4">
                      <div className="flex items-start justify-between">
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate font-medium">{doc.title}</h3>
                          <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {formatDate(doc.updated_at)}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Star className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className={lcDocCardClass}>
                <div className="divide-y divide-black">
                  {filteredDocs.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex cursor-pointer items-center gap-4 bg-white p-4 transition-colors hover:bg-neutral-50"
                      onClick={() => navigate(`/document/${doc.id}`)}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10">
                        <FileText className="h-5 w-5 text-blue-500" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-medium">{doc.title}</h3>
                        <p className="truncate text-xs text-muted-foreground">
                          {getDocPreviewText(doc.content).substring(0, 100)}
                        </p>
                      </div>
                      <div className="whitespace-nowrap text-xs text-muted-foreground">
                        {formatDate(doc.updated_at)}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={(e) => {
                              e.stopPropagation();
                              void duplicateDocument(doc);
                            }}
                          >
                            <Copy className="mr-2 h-4 w-4" /> Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                            <Share2 className="mr-2 h-4 w-4" /> Share
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              void deleteDocument(doc.id);
                            }}
                          >
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
