import {
  Archive,
  ArrowRight,
  Cloud,
  FileText,
  Folder,
  Grid,
  Image,
  List,
  Lock,
  MoreVertical,
  Pencil,
  Presentation,
  Search,
  Share2,
  Sparkles,
  Table2,
  Trash2,
  Upload,
  Download,
  Plus,
  Clock,
  Users,
  ChevronRight,
  Video,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";
import { useLCDrive } from "@/hooks/useLCDrive";
import {
  type DriveItem,
  type DriveItemType,
  createDocument,
  createFolder,
  createPresentation,
  createSpreadsheet,
  deleteDriveItem,
  downloadDriveFile,
  formatDriveDate,
  getItemRoute,
  renameDriveItem,
  uploadDriveFiles,
} from "@/services/lcDriveService";

const heroImages = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80",
  "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1920&q=80",
  "https://images.unsplash.com/photo-1517842645767-c639042777db?w=1920&q=80",
];

const fileCategories = [
  { icon: FileText, label: "Documents", color: "from-blue-500 to-blue-600", count: "Create & Edit", action: "document" as const },
  { icon: Table2, label: "Spreadsheets", color: "from-emerald-500 to-emerald-600", count: "Data & Analysis", action: "spreadsheet" as const },
  { icon: Presentation, label: "Presentations", color: "from-orange-500 to-orange-600", count: "Slides & Decks", action: "presentation" as const },
  { icon: Image, label: "Images", color: "from-pink-500 to-pink-600", count: "Photos & Graphics", action: "upload" as const, accept: "image/*" },
  { icon: Video, label: "Videos", color: "from-purple-500 to-purple-600", count: "Media Files", action: "upload" as const, accept: "video/*" },
  { icon: Archive, label: "Archives", color: "from-slate-500 to-slate-600", count: "Compressed Files", action: "upload" as const, accept: ".zip,.rar,.7z,.tar,.gz" },
];

const features = [
  { icon: Cloud, title: "Cloud Storage", description: "Access your files from anywhere, on any device" },
  { icon: Share2, title: "Easy Sharing", description: "Share files and folders with your community" },
  { icon: Lock, title: "Secure & Private", description: "Your files are encrypted and protected" },
  { icon: Clock, title: "Version History", description: "Track changes and restore previous versions" },
  { icon: Users, title: "Real-time Collaboration", description: "Work together on documents simultaneously" },
  { icon: Sparkles, title: "AI-Powered", description: "Smart organization and search capabilities" },
];

function DriveItemIcon({ type, className }: { type: DriveItemType; className?: string }) {
  const iconClass = cn("h-5 w-5", className);
  switch (type) {
    case "folder":
      return <Folder className={cn(iconClass, "text-amber-500 fill-amber-100")} />;
    case "document":
      return <FileText className={cn(iconClass, "text-blue-500")} />;
    case "spreadsheet":
      return <Table2 className={cn(iconClass, "text-emerald-500")} />;
    case "presentation":
      return <Presentation className={cn(iconClass, "text-orange-500")} />;
    case "file":
      return <Archive className={cn(iconClass, "text-slate-500")} />;
  }
}

export default function Drive() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { email } = useAuth();
  const folderId = searchParams.get("folder");

  const { items, folderPath, loading, userId, refresh } = useLCDrive(folderId, folderId ? "my-drive" : "recent");

  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [displayMode, setDisplayMode] = useState<"grid" | "list">("grid");
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [renameTarget, setRenameTarget] = useState<DriveItem | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [newFolderOpen, setNewFolderOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState("New folder");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadAcceptRef = useRef<string | undefined>(undefined);
  const filesSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const goToFolder = (id: string | null) => {
    const params = new URLSearchParams();
    if (id) params.set("folder", id);
    setSearchParams(params);
    filesSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const requireUserId = (): string | null => {
    if (!userId) {
      toast.error("Loading your account…");
      return null;
    }
    return userId;
  };

  const handleOpen = (item: DriveItem) => {
    if (item.type === "folder") {
      goToFolder(item.id);
      return;
    }
    const route = getItemRoute(item);
    if (route) {
      navigate(route);
      return;
    }
    if (item.type === "file") {
      void downloadDriveFile(item).catch(() => toast.error("Failed to download file"));
    }
  };

  const handleCreateDocument = async () => {
    const uid = requireUserId();
    if (!uid) return;
    setBusy(true);
    try {
      const data = await createDocument(uid, folderId);
      navigate(`/document/${data.id}`);
    } catch {
      toast.error("Failed to create document");
    } finally {
      setBusy(false);
    }
  };

  const handleCreateSpreadsheet = async () => {
    const uid = requireUserId();
    if (!uid) return;
    setBusy(true);
    try {
      const data = await createSpreadsheet(uid, folderId);
      navigate(`/spreadsheet/${data.id}`);
    } catch {
      toast.error("Failed to create spreadsheet");
    } finally {
      setBusy(false);
    }
  };

  const handleCreatePresentation = async () => {
    const uid = requireUserId();
    if (!uid) return;
    setBusy(true);
    try {
      const data = await createPresentation(uid, folderId);
      navigate(`/presentation/${data.id}`);
    } catch {
      toast.error("Failed to create presentation");
    } finally {
      setBusy(false);
    }
  };

  const handleCreateFolder = async () => {
    const uid = requireUserId();
    if (!uid || !newFolderName.trim()) return;
    setBusy(true);
    try {
      await createFolder(uid, newFolderName.trim(), folderId);
      toast.success("Folder created");
      setNewFolderOpen(false);
      setNewFolderName("New folder");
      void refresh();
    } catch {
      toast.error("Failed to create folder");
    } finally {
      setBusy(false);
    }
  };

  const handleUpload = async (fileList: FileList | null) => {
    if (!fileList?.length) return;
    const uid = requireUserId();
    if (!uid) return;
    setBusy(true);
    try {
      await uploadDriveFiles(uid, Array.from(fileList), folderId);
      toast.success(`Uploaded ${fileList.length} file${fileList.length > 1 ? "s" : ""}`);
      void refresh();
    } catch {
      toast.error("Upload failed");
    } finally {
      setBusy(false);
    }
  };

  const triggerUpload = (accept?: string) => {
    uploadAcceptRef.current = accept;
    if (fileInputRef.current) {
      fileInputRef.current.accept = accept ?? "";
      fileInputRef.current.click();
    }
  };

  const handleCategoryClick = (action: string, accept?: string) => {
    if (action === "document") void handleCreateDocument();
    else if (action === "spreadsheet") void handleCreateSpreadsheet();
    else if (action === "presentation") void handleCreatePresentation();
    else if (action === "upload") triggerUpload(accept);
  };

  const handleRename = async () => {
    if (!renameTarget || !renameValue.trim()) return;
    setBusy(true);
    try {
      const { error } = await renameDriveItem(renameTarget, renameValue.trim());
      if (error) throw error;
      toast.success("Renamed");
      setRenameTarget(null);
      void refresh();
    } catch {
      toast.error("Failed to rename");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (item: DriveItem) => {
    setBusy(true);
    try {
      const { error } = await deleteDriveItem(item);
      if (error) throw error;
      toast.success(`Deleted "${item.name}"`);
      void refresh();
    } catch {
      toast.error("Failed to delete");
    } finally {
      setBusy(false);
    }
  };

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      void handleUpload(e.dataTransfer.files);
    },
    [userId, folderId]
  );

  return (
    <PageLayout showFooter={false}>
      <div
        className={cn("min-h-screen bg-background", dragOver && "ring-2 ring-inset ring-primary/30")}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
      >
        {/* Hero */}
        <section className="relative h-[500px] overflow-hidden">
          {heroImages.map((img, index) => (
            <div
              key={index}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000",
                index === currentSlide ? "opacity-100" : "opacity-0"
              )}
            >
              <img src={img} alt={`Drive hero ${index + 1}`} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent" />
            </div>
          ))}

          <div className="relative z-10 container mx-auto flex h-full items-center px-4">
            <div className="max-w-2xl text-black">
              <h1 className="mb-2 text-6xl font-bold md:text-7xl">
                LC Drive
              </h1>
              {email && (
                <p className="mb-3 text-sm">
                  Signed in as {email}
                </p>
              )}
              <h2 className="mb-4 text-4xl font-bold md:text-5xl">
                Your Files, Everywhere
              </h2>
              <p className="mb-8 text-xl">
                Store, create, and collaborate on documents, spreadsheets, and presentations.
                Access your work from anywhere with secure cloud storage.
              </p>
              <div className="relative max-w-xl">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search your files..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="rounded-full border-2 bg-background/80 py-6 pl-12 pr-4 text-lg backdrop-blur-sm"
                />
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {heroImages.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentSlide(index)}
                className={cn(
                  "h-2 rounded-full transition-all",
                  index === currentSlide ? "w-8 bg-primary" : "w-2 bg-muted-foreground/50"
                )}
              />
            ))}
          </div>
        </section>

        {/* Category cards */}
        <section className="container relative z-20 mx-auto -mt-16 px-4">
          <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
            {fileCategories.map((category, index) => (
              <Card
                key={index}
                className="group cursor-pointer overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                onClick={() => handleCategoryClick(category.action, category.accept)}
              >
                <CardContent className="p-4 text-center">
                  <div
                    className={cn(
                      "mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br transition-transform group-hover:scale-110",
                      category.color
                    )}
                  >
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-sm font-semibold">{category.label}</h3>
                  <p className="text-xs text-muted-foreground">{category.count}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Recent / My Files */}
        <section ref={filesSectionRef} className="container mx-auto px-4 py-4">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              {folderPath.length > 0 ? (
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink className="cursor-pointer" onClick={() => goToFolder(null)}>
                        My Drive
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    {folderPath.map((crumb, i) => (
                      <span key={crumb.id} className="flex items-center gap-1.5">
                        <BreadcrumbSeparator>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </BreadcrumbSeparator>
                        <BreadcrumbItem>
                          {i === folderPath.length - 1 ? (
                            <BreadcrumbPage>{crumb.name}</BreadcrumbPage>
                          ) : (
                            <BreadcrumbLink className="cursor-pointer" onClick={() => goToFolder(crumb.id)}>
                              {crumb.name}
                            </BreadcrumbLink>
                          )}
                        </BreadcrumbItem>
                      </span>
                    ))}
                  </BreadcrumbList>
                </Breadcrumb>
              ) : (
                <h2 className="text-2xl font-bold">Recent Files</h2>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-1" onClick={() => setNewFolderOpen(true)}>
                <Folder className="h-4 w-4" />
                New folder
              </Button>
              <Button variant={displayMode === "grid" ? "default" : "outline"} size="icon" onClick={() => setDisplayMode("grid")}>
                <Grid className="h-4 w-4" />
              </Button>
              <Button variant={displayMode === "list" ? "default" : "outline"} size="icon" onClick={() => setDisplayMode("list")}>
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-24 animate-pulse rounded-xl bg-muted" />
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="py-12 text-center text-muted-foreground">
                <Cloud className="mx-auto mb-3 h-10 w-10 opacity-40" />
                <p>No files yet — create a document or upload files to get started.</p>
                <p className="mt-1 text-sm">Documents from LC Docs sync here automatically.</p>
              </CardContent>
            </Card>
          ) : displayMode === "grid" ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {filteredItems.map((item) => (
                <DriveFileCard
                  key={`${item.type}-${item.id}`}
                  item={item}
                  onOpen={() => handleOpen(item)}
                  onRename={() => {
                    setRenameTarget(item);
                    setRenameValue(item.name);
                  }}
                  onDelete={() => void handleDelete(item)}
                  onDownload={item.type === "file" ? () => void downloadDriveFile(item) : undefined}
                />
              ))}
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border bg-card">
              {filteredItems.map((item) => (
                <DriveFileRow
                  key={`${item.type}-${item.id}`}
                  item={item}
                  onOpen={() => handleOpen(item)}
                  onRename={() => {
                    setRenameTarget(item);
                    setRenameValue(item.name);
                  }}
                  onDelete={() => void handleDelete(item)}
                  onDownload={item.type === "file" ? () => void downloadDriveFile(item) : undefined}
                />
              ))}
            </div>
          )}
        </section>

        {/* Features */}
        <section className="container mx-auto bg-muted/30 px-4 py-16">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold">Everything You Need</h2>
            <p className="text-muted-foreground">Powerful features for your productivity</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Upload */}
        <section className="container mx-auto px-4 py-16">
          <Card
            className={cn(
              "border-2 border-dashed border-primary/30 bg-gradient-to-br from-primary/10 via-background to-primary/5 transition-colors hover:border-primary/50",
              dragOver && "border-primary bg-primary/5"
            )}
            onClick={() => triggerUpload()}
          >
            <CardContent className="cursor-pointer p-12 text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/20">
                <Upload className="h-10 w-10 text-primary" />
              </div>
              <h3 className="mb-3 text-2xl font-bold">Upload Your Files</h3>
              <p className="mx-auto mb-6 max-w-md text-muted-foreground">
                Drag and drop files here or click to browse.
              </p>
              <Button size="lg" className="gap-2" onClick={(e) => { e.stopPropagation(); triggerUpload(); }}>
                <Upload className="h-5 w-5" />
                Browse Files
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 pb-16">
          <Card className="relative overflow-hidden bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=80')] bg-cover bg-center opacity-10" />
            <CardContent className="relative z-10 p-12 text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Start Organizing Today</h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
                Join thousands of users who trust our platform for their document management needs.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button size="lg" variant="secondary" className="gap-2" onClick={() => void handleCreateDocument()}>
                  <FileText className="h-5 w-5" />
                  Create Your First Document
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-primary-foreground/30 bg-transparent hover:bg-primary-foreground/10"
                  onClick={() => filesSectionRef.current?.scrollIntoView({ behavior: "smooth" })}
                >
                  View My Files
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          void handleUpload(e.target.files);
          e.target.value = "";
        }}
      />

      <Dialog open={newFolderOpen} onOpenChange={setNewFolderOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New folder</DialogTitle>
          </DialogHeader>
          <Input
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && void handleCreateFolder()}
            autoFocus
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewFolderOpen(false)}>Cancel</Button>
            <Button onClick={() => void handleCreateFolder()} disabled={busy}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!renameTarget} onOpenChange={(open) => !open && setRenameTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename</DialogTitle>
          </DialogHeader>
          <Input
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && void handleRename()}
            autoFocus
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRenameTarget(null)}>Cancel</Button>
            <Button onClick={() => void handleRename()} disabled={busy}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}

function ItemActions({
  onRename,
  onDelete,
  onDownload,
}: {
  onRename: () => void;
  onDelete: () => void;
  onDownload?: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 opacity-0 group-hover:opacity-100 data-[state=open]:opacity-100"
          onClick={(e) => e.stopPropagation()}
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {onDownload && (
          <DropdownMenuItem onClick={onDownload}>
            <Download className="mr-2 h-4 w-4" />
            Download
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={onRename}>
          <Pencil className="mr-2 h-4 w-4" />
          Rename
        </DropdownMenuItem>
        <DropdownMenuItem className="text-destructive" onClick={onDelete}>
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function DriveFileCard({
  item,
  onOpen,
  onRename,
  onDelete,
  onDownload,
}: {
  item: DriveItem;
  onOpen: () => void;
  onRename: () => void;
  onDelete: () => void;
  onDownload?: () => void;
}) {
  return (
    <Card className="group relative cursor-pointer p-4 transition-all hover:-translate-y-1 hover:shadow-lg" onClick={onOpen}>
      <div className="absolute right-2 top-2">
        <ItemActions onRename={onRename} onDelete={onDelete} onDownload={onDownload} />
      </div>
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-muted p-2">
          <DriveItemIcon type={item.type} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{item.name}</p>
          <p className="text-xs text-muted-foreground">{formatDriveDate(item.updated_at)}</p>
        </div>
      </div>
    </Card>
  );
}

function DriveFileRow({
  item,
  onOpen,
  onRename,
  onDelete,
  onDownload,
}: {
  item: DriveItem;
  onOpen: () => void;
  onRename: () => void;
  onDelete: () => void;
  onDownload?: () => void;
}) {
  return (
    <div
      className="group flex cursor-pointer items-center justify-between border-b px-4 py-3 last:border-0 hover:bg-muted/30"
      onClick={onOpen}
    >
      <div className="flex min-w-0 items-center gap-3">
        <DriveItemIcon type={item.type} />
        <span className="truncate text-sm font-medium">{item.name}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-xs text-muted-foreground">{formatDriveDate(item.updated_at)}</span>
        <ItemActions onRename={onRename} onDelete={onDelete} onDownload={onDownload} />
      </div>
    </div>
  );
}
