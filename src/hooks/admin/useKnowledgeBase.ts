import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  type KnowledgeChunk,
  bulkInsertKnowledgeChunks,
  bulkUpdateKnowledgeChunksEnabled,
  bulkUpdateKnowledgeChunksPriority,
  createKnowledgeChunk,
  deleteAllKnowledgeChunks,
  deleteKnowledgeChunk,
  deleteKnowledgeChunks,
  fetchKnowledgeChunks,
  processKnowledgeFile,
  swapKnowledgeChunkOrder,
  toggleKnowledgeChunkEnabled,
  updateKnowledgeChunk,
  updateKnowledgeChunkPriority,
} from "@/services/admin/knowledgeBaseApi";

export const KNOWLEDGE_CATEGORIES = [
  "Mission & Vision",
  "Journey Steps",
  "Demographics",
  "Platforms",
  "Pledge Levels",
  "Funding",
  "Organization",
  "Values & Principles",
  "Scripture",
  "Other",
] as const;

export type SortMode = "order" | "priority" | "category" | "enabled";

export type DeleteTarget = {
  type: "single" | "selected" | "all";
  id?: string;
  title?: string;
};

export function useKnowledgeBase() {
  const [chunks, setChunks] = useState<KnowledgeChunk[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [editingChunk, setEditingChunk] = useState<KnowledgeChunk | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newKeywords, setNewKeywords] = useState("");
  const [bulkContent, setBulkContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [selectedChunks, setSelectedChunks] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState("manage");
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [draggedChunk, setDraggedChunk] = useState<string | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>("priority");

  const loadChunks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchKnowledgeChunks();
      setChunks(data);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unknown error";
      toast.error("Failed to load knowledge base: " + message);
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadChunks();
  }, [loadChunks]);

  const resetForm = useCallback(() => {
    setNewTitle("");
    setNewContent("");
    setNewCategory("");
    setNewKeywords("");
    setEditingChunk(null);
  }, []);

  const handleSaveChunk = async () => {
    if (!newTitle.trim() || !newContent.trim()) {
      toast.error("Title and content are required");
      return;
    }

    setIsSaving(true);
    const keywords = newKeywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);
    const input = {
      title: newTitle,
      content: newContent,
      category: newCategory || null,
      keywords: keywords.length > 0 ? keywords : null,
    };

    try {
      if (editingChunk) {
        await updateKnowledgeChunk(editingChunk.id, input);
        toast.success("Chunk updated!");
        setEditDialogOpen(false);
        resetForm();
        await loadChunks();
      } else {
        await createKnowledgeChunk(input, chunks.length);
        toast.success("Chunk added!");
        resetForm();
        await loadChunks();
      }
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to save";
      toast.error(message);
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    setIsSaving(true);
    try {
      if (deleteTarget.type === "single" && deleteTarget.id) {
        await deleteKnowledgeChunk(deleteTarget.id);
      } else if (deleteTarget.type === "selected") {
        await deleteKnowledgeChunks(Array.from(selectedChunks));
      } else if (deleteTarget.type === "all") {
        await deleteAllKnowledgeChunks();
      }

      toast.success(
        deleteTarget.type === "all"
          ? "All chunks deleted!"
          : deleteTarget.type === "selected"
            ? `Deleted ${selectedChunks.size} chunks!`
            : "Chunk deleted!"
      );
      setSelectedChunks(new Set());
      await loadChunks();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Delete failed";
      toast.error("Delete failed: " + message);
    } finally {
      setDeleteDialogOpen(false);
      setDeleteTarget(null);
      setIsSaving(false);
    }
  };

  const handleEditChunk = (chunk: KnowledgeChunk) => {
    setEditingChunk(chunk);
    setNewTitle(chunk.title);
    setNewContent(chunk.content);
    setNewCategory(chunk.category || "");
    setNewKeywords(chunk.keywords?.join(", ") || "");
    setEditDialogOpen(true);
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const validFiles = files.filter(
      (f) =>
        f.type === "application/pdf" ||
        f.type === "text/plain" ||
        f.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        f.type === "application/msword" ||
        f.name.endsWith(".txt") ||
        f.name.endsWith(".md") ||
        f.name.endsWith(".docx") ||
        f.name.endsWith(".doc")
    );

    if (validFiles.length === 0) {
      toast.error("Please drop PDF, DOCX, or text files");
      return;
    }

    setUploadedFiles((prev) => [...prev, ...validFiles]);
    toast.success(`Added ${validFiles.length} file(s)`);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles((prev) => [...prev, ...files]);
  };

  const processUploadedFiles = async () => {
    if (uploadedFiles.length === 0) {
      toast.error("No files to process");
      return;
    }

    setIsProcessing(true);
    let totalImported = 0;

    for (const file of uploadedFiles) {
      try {
        toast.info(`Processing ${file.name}...`);
        const result = await processKnowledgeFile(file);

        if (result.success) {
          totalImported += result.chunks ?? 0;
          toast.success(`${file.name}: ${result.chunks} chunks imported`);
        } else if (result.error) {
          toast.error(`${file.name}: ${result.error}`);
        }
      } catch (err) {
        console.error(`Error processing ${file.name}:`, err);
        toast.error(`Failed to process ${file.name}`);
      }
    }

    toast.success(
      `Total: ${totalImported} chunks imported from ${uploadedFiles.length} file(s)`
    );
    setUploadedFiles([]);
    await loadChunks();
    setIsProcessing(false);
  };

  const handleBulkImport = async () => {
    if (!bulkContent.trim()) {
      toast.error("Please paste content to import");
      return;
    }

    setIsSaving(true);
    const sections = bulkContent
      .split(/(?=^#{1,2}\s)/m)
      .filter((s) => s.trim());

    const toInsert: { title: string; content: string; section_order: number }[] =
      [];
    let imported = 0;

    for (const section of sections) {
      const lines = section.trim().split("\n");
      const titleLine = lines[0].replace(/^#+\s*/, "").trim();
      const content = lines.slice(1).join("\n").trim();

      if (titleLine && content) {
        toInsert.push({
          title: titleLine,
          content,
          section_order: chunks.length + imported,
        });
        imported++;
      }
    }

    try {
      const count = await bulkInsertKnowledgeChunks(toInsert);
      toast.success(`Imported ${count} sections`);
      setBulkContent("");
      await loadChunks();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Import failed";
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  const toggleChunkSelection = (id: string) => {
    setSelectedChunks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleChunkEnabled = async (id: string, currentState: boolean) => {
    try {
      await toggleKnowledgeChunkEnabled(id, currentState);
      setChunks((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, is_enabled: !currentState } : c
        )
      );
      toast.success(!currentState ? "Chunk enabled" : "Chunk disabled");
    } catch {
      toast.error("Failed to update status");
    }
  };

  const updatePriority = async (id: string, newPriority: number) => {
    try {
      await updateKnowledgeChunkPriority(id, newPriority);
      setChunks((prev) =>
        prev.map((c) => (c.id === id ? { ...c, priority: newPriority } : c))
      );
    } catch {
      toast.error("Failed to update priority");
    }
  };

  const handleDragStart = (e: React.DragEvent, chunkId: string) => {
    setDraggedChunk(chunkId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = () => {
    setDraggedChunk(null);
  };

  const handleDragOverChunk = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDropOnChunk = async (
    e: React.DragEvent,
    targetChunkId: string
  ) => {
    e.preventDefault();
    if (!draggedChunk || draggedChunk === targetChunkId) return;

    const draggedIndex = sortedChunks.findIndex((c) => c.id === draggedChunk);
    const targetIndex = sortedChunks.findIndex((c) => c.id === targetChunkId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    const draggedItem = sortedChunks[draggedIndex];
    const targetItem = sortedChunks[targetIndex];

    try {
      await swapKnowledgeChunkOrder(
        draggedItem.id,
        draggedItem.section_order,
        targetItem.id,
        targetItem.section_order
      );
      setDraggedChunk(null);
      await loadChunks();
      toast.success("Reordered");
    } catch {
      toast.error("Failed to reorder");
    }
  };

  const bulkToggleEnabled = async (enabled: boolean) => {
    try {
      await bulkUpdateKnowledgeChunksEnabled(
        Array.from(selectedChunks),
        enabled
      );
      setChunks((prev) =>
        prev.map((c) =>
          selectedChunks.has(c.id) ? { ...c, is_enabled: enabled } : c
        )
      );
      toast.success(
        `${selectedChunks.size} chunks ${enabled ? "enabled" : "disabled"}`
      );
      setSelectedChunks(new Set());
    } catch {
      toast.error("Failed to update");
    }
  };

  const bulkSetPriority = async (priority: number) => {
    try {
      await bulkUpdateKnowledgeChunksPriority(
        Array.from(selectedChunks),
        priority
      );
      setChunks((prev) =>
        prev.map((c) =>
          selectedChunks.has(c.id) ? { ...c, priority } : c
        )
      );
      toast.success(
        `Set priority to ${priority} for ${selectedChunks.size} chunks`
      );
      setSelectedChunks(new Set());
    } catch {
      toast.error("Failed to update priority");
    }
  };

  const filteredChunks = useMemo(
    () =>
      chunks.filter((chunk) => {
        const matchesSearch =
          !searchQuery ||
          chunk.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          chunk.content.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory =
          selectedCategory === "all" || chunk.category === selectedCategory;
        return matchesSearch && matchesCategory;
      }),
    [chunks, searchQuery, selectedCategory]
  );

  const sortedChunks = useMemo(() => {
    return [...filteredChunks].sort((a, b) => {
      switch (sortMode) {
        case "priority":
          return (b.priority || 0) - (a.priority || 0);
        case "category":
          return (a.category || "zzz").localeCompare(b.category || "zzz");
        case "enabled":
          return (b.is_enabled ? 1 : 0) - (a.is_enabled ? 1 : 0);
        default:
          return a.section_order - b.section_order;
      }
    });
  }, [filteredChunks, sortMode]);

  const toggleSelectAll = () => {
    if (selectedChunks.size === sortedChunks.length) {
      setSelectedChunks(new Set());
    } else {
      setSelectedChunks(new Set(sortedChunks.map((c) => c.id)));
    }
  };

  const totalWords = useMemo(
    () => chunks.reduce((sum, c) => sum + (c.word_count || 0), 0),
    [chunks]
  );

  const totalChunks = chunks.length;

  return {
    chunks,
    loading,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    editingChunk,
    newTitle,
    setNewTitle,
    newContent,
    setNewContent,
    newCategory,
    setNewCategory,
    newKeywords,
    setNewKeywords,
    bulkContent,
    setBulkContent,
    isSaving,
    selectedChunks,
    activeTab,
    setActiveTab,
    isDragging,
    uploadedFiles,
    setUploadedFiles,
    isProcessing,
    deleteDialogOpen,
    setDeleteDialogOpen,
    deleteTarget,
    setDeleteTarget,
    editDialogOpen,
    setEditDialogOpen,
    draggedChunk,
    sortMode,
    setSortMode,
    loadChunks,
    handleSaveChunk,
    confirmDelete,
    handleEditChunk,
    resetForm,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileInput,
    processUploadedFiles,
    handleBulkImport,
    toggleChunkSelection,
    toggleChunkEnabled,
    updatePriority,
    handleDragStart,
    handleDragEnd,
    handleDragOverChunk,
    handleDropOnChunk,
    bulkToggleEnabled,
    bulkSetPriority,
    filteredChunks,
    sortedChunks,
    toggleSelectAll,
    totalWords,
    totalChunks,
  };
}

export type { KnowledgeChunk };
