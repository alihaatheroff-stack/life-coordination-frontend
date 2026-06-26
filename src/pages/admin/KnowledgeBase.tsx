import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, Trash2, FileText, Upload, Database, Search, RefreshCw, Pencil, FileUp, X, Check, GripVertical, Power, Star } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { KNOWLEDGE_CATEGORIES, useKnowledgeBase } from "@/hooks/admin/useKnowledgeBase";

export default function KnowledgeBase() {
  const {
    chunks,
    loading,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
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
    sortedChunks,
    toggleSelectAll,
    totalWords,
    totalChunks,
  } = useKnowledgeBase();

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Database className="h-8 w-8" />
            RAG Knowledge Base
          </h1>
          <p className="text-muted-foreground mt-1">
            Drag & drop PDF, DOCX, or text files. DeepSeek searches these for answers.
          </p>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary">{totalChunks} chunks</Badge>
          <Badge variant="outline">{totalWords.toLocaleString()} words</Badge>
        </div>
      </div>

      <Card
        className={`mb-6 border-2 border-dashed transition-colors ${isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25"}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <CardContent className="py-8 text-center">
          <FileUp className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-lg font-medium mb-2">
            {isDragging ? "Drop files here..." : "Drag & Drop Files Here"}
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Supports PDF, DOCX, TXT, and MD files
          </p>
          <div className="flex justify-center gap-2">
            <label className="cursor-pointer">
              <input
                type="file"
                multiple
                accept=".pdf,.txt,.md,.docx,.doc,text/plain,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword"
                onChange={handleFileInput}
                className="hidden"
              />
              <Button variant="outline" asChild>
                <span><Upload className="h-4 w-4 mr-2" />Browse Files</span>
              </Button>
            </label>
          </div>

          {uploadedFiles.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-sm font-medium">{uploadedFiles.length} file(s) ready:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {uploadedFiles.map((file, i) => (
                  <Badge key={i} variant="secondary" className="flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    {file.name}
                    <button onClick={() => setUploadedFiles((prev) => prev.filter((_, idx) => idx !== i))}>
                      <X className="h-3 w-3 hover:text-destructive" />
                    </button>
                  </Badge>
                ))}
              </div>
              <Button onClick={processUploadedFiles} disabled={isProcessing} className="mt-2">
                {isProcessing ? "Processing..." : `Process ${uploadedFiles.length} File(s)`}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="manage">Manage Chunks</TabsTrigger>
          <TabsTrigger value="add">Add New</TabsTrigger>
          <TabsTrigger value="bulk">Paste Text</TabsTrigger>
          <TabsTrigger value="stats">Stats</TabsTrigger>
        </TabsList>

        <TabsContent value="manage">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-4">
                  <CardTitle>Knowledge Chunks</CardTitle>
                  {selectedChunks.size > 0 && (
                    <Badge variant="destructive">{selectedChunks.size} selected</Badge>
                  )}
                </div>
                <div className="flex gap-2 flex-wrap">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search chunks..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 w-[200px]"
                    />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {KNOWLEDGE_CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="icon" onClick={loadChunks}>
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex gap-2 mt-4 flex-wrap items-center">
                <Button variant="outline" size="sm" onClick={toggleSelectAll}>
                  {selectedChunks.size === sortedChunks.length && sortedChunks.length > 0 ? "Deselect All" : "Select All"}
                </Button>

                {selectedChunks.size > 0 && (
                  <>
                    <Button variant="outline" size="sm" onClick={() => bulkToggleEnabled(true)}>
                      <Power className="h-4 w-4 mr-1" />
                      Enable
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => bulkToggleEnabled(false)}>
                      <Power className="h-4 w-4 mr-1" />
                      Disable
                    </Button>
                    <Select onValueChange={(v) => bulkSetPriority(parseInt(v))}>
                      <SelectTrigger className="w-[130px] h-8">
                        <SelectValue placeholder="Set Priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">High (10)</SelectItem>
                        <SelectItem value="5">Medium (5)</SelectItem>
                        <SelectItem value="1">Low (1)</SelectItem>
                        <SelectItem value="0">None (0)</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        setDeleteTarget({ type: "selected" });
                        setDeleteDialogOpen(true);
                      }}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete ({selectedChunks.size})
                    </Button>
                  </>
                )}

                <div className="flex-1" />

                <span className="text-sm text-muted-foreground">Sort:</span>
                <Select value={sortMode} onValueChange={setSortMode}>
                  <SelectTrigger className="w-[120px] h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="priority">Priority</SelectItem>
                    <SelectItem value="order">Order</SelectItem>
                    <SelectItem value="category">Category</SelectItem>
                    <SelectItem value="enabled">Enabled</SelectItem>
                  </SelectContent>
                </Select>

                {chunks.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-destructive border-destructive hover:bg-destructive/10"
                    onClick={() => {
                      setDeleteTarget({ type: "all" });
                      setDeleteDialogOpen(true);
                    }}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete All
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <p className="text-center text-muted-foreground py-8">Loading...</p>
              ) : sortedChunks.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No knowledge chunks yet.</p>
                  <p className="text-sm text-muted-foreground">Drag & drop files above or use "Add New".</p>
                </div>
              ) : (
                <ScrollArea className="h-[500px] pr-4">
                  <div className="space-y-3">
                    {sortedChunks.map((chunk) => (
                      <Card
                        key={chunk.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, chunk.id)}
                        onDragEnd={handleDragEnd}
                        onDragOver={handleDragOverChunk}
                        onDrop={(e) => handleDropOnChunk(e, chunk.id)}
                        className={`p-4 transition-all cursor-grab active:cursor-grabbing ${selectedChunks.has(chunk.id) ? "ring-2 ring-primary bg-primary/5" : ""} ${!chunk.is_enabled ? "opacity-50 bg-muted/30" : ""} ${draggedChunk === chunk.id ? "opacity-50 ring-2 ring-dashed ring-primary" : ""}`}
                      >
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex items-start gap-3">
                            <div className="flex items-center text-muted-foreground hover:text-foreground cursor-grab active:cursor-grabbing">
                              <GripVertical className="h-5 w-5" />
                            </div>

                            <Checkbox
                              checked={selectedChunks.has(chunk.id)}
                              onCheckedChange={() => toggleChunkSelection(chunk.id)}
                              className="mt-1"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <h3 className="font-semibold">{chunk.title}</h3>
                                {chunk.category && (
                                  <Badge variant="outline" className="text-xs">{chunk.category}</Badge>
                                )}
                                {(chunk.priority || 0) > 0 && (
                                  <Badge variant="secondary" className="text-xs flex items-center gap-0.5">
                                    <Star className="h-3 w-3" />
                                    {chunk.priority}
                                  </Badge>
                                )}
                                {!chunk.is_enabled && (
                                  <Badge variant="destructive" className="text-xs">Disabled</Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground line-clamp-2">{chunk.content}</p>
                              <p className="text-xs text-muted-foreground mt-1">{chunk.word_count || 0} words</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <Select
                              value={String(chunk.priority || 0)}
                              onValueChange={(v) => updatePriority(chunk.id, parseInt(v))}
                            >
                              <SelectTrigger className="w-[80px] h-8">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="10">10</SelectItem>
                                <SelectItem value="5">5</SelectItem>
                                <SelectItem value="1">1</SelectItem>
                                <SelectItem value="0">0</SelectItem>
                              </SelectContent>
                            </Select>

                            <Switch
                              checked={chunk.is_enabled !== false}
                              onCheckedChange={() => toggleChunkEnabled(chunk.id, chunk.is_enabled !== false)}
                            />

                            <Button variant="outline" size="sm" onClick={() => handleEditChunk(chunk)}>
                              <Pencil className="h-3 w-3 mr-1" />
                              Edit
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:bg-destructive/10"
                              onClick={() => {
                                setDeleteTarget({ type: "single", id: chunk.id, title: chunk.title });
                                setDeleteDialogOpen(true);
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="add">
          <Card>
            <CardHeader>
              <CardTitle>Add New Chunk</CardTitle>
              <CardDescription>
                Add a section of your documentation. Each chunk should focus on one topic.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title *</label>
                <Input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Journey Step 1: Select Current State"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Category</label>
                <Select value={newCategory} onValueChange={setNewCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {KNOWLEDGE_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium">Keywords (comma-separated)</label>
                <Input
                  value={newKeywords}
                  onChange={(e) => setNewKeywords(e.target.value)}
                  placeholder="e.g., state, thriving, persevering, neutral, challenged"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Content *</label>
                <Textarea
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Paste the full content of this section..."
                  className="min-h-[300px] font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {newContent.split(/\s+/).filter(Boolean).length} words
                </p>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSaveChunk} disabled={isSaving}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Saving..." : "Add Chunk"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bulk">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Paste Text Content
              </CardTitle>
              <CardDescription>
                Paste your documentation below. It splits by markdown headers (# or ##) into separate chunks.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertTitle>How to Import</AlertTitle>
                <AlertDescription>
                  <ol className="list-decimal ml-4 mt-2 space-y-1 text-sm">
                    <li>Copy text from your PDF, Word, or document</li>
                    <li>Paste below - use # headers to split into chunks</li>
                    <li>Click "Import" to save all sections</li>
                  </ol>
                </AlertDescription>
              </Alert>
              <Textarea
                value={bulkContent}
                onChange={(e) => setBulkContent(e.target.value)}
                placeholder={`# Mission & Vision
Jesus-Network aims to unite 2.4 billion Christians...

## Journey Step 1
Select your current state: Thriving, Persevering...

## Journey Step 2
Work-Life Balance focuses on...`}
                className="min-h-[400px] font-mono text-sm"
              />
              <p className="text-sm text-muted-foreground">
                {bulkContent.split(/\s+/).filter(Boolean).length.toLocaleString()} words |
                ~{bulkContent.split(/(?=^#{1,2}\s)/m).filter((s) => s.trim()).length} sections
              </p>
              <Button onClick={handleBulkImport} disabled={isSaving || !bulkContent.trim()}>
                <Upload className="h-4 w-4 mr-2" />
                {isSaving ? "Importing..." : "Import Sections"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="stats">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Total Chunks</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold">{totalChunks}</p>
                <p className="text-sm text-muted-foreground">searchable sections</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Total Words</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold">{totalWords.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">across all chunks</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Categories Used</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold">
                  {new Set(chunks.filter((c) => c.category).map((c) => c.category)).size}
                </p>
                <p className="text-sm text-muted-foreground">of {KNOWLEDGE_CATEGORIES.length} available</p>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Category Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {KNOWLEDGE_CATEGORIES.map((cat) => {
                  const count = chunks.filter((c) => c.category === cat).length;
                  const words = chunks.filter((c) => c.category === cat).reduce((sum, c) => sum + (c.word_count || 0), 0);
                  return (
                    <div key={cat} className="flex justify-between items-center py-1 border-b border-border/50">
                      <span className="text-sm">{cat}</span>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>{count} chunks</span>
                        <span>{words.toLocaleString()} words</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {deleteTarget?.type === "all" ? "Delete ALL chunks?" :
               deleteTarget?.type === "selected" ? `Delete ${selectedChunks.size} selected chunks?` :
               `Delete "${deleteTarget?.title}"?`}
            </DialogTitle>
            <DialogDescription>
              This action cannot be undone.
              {deleteTarget?.type === "all" && ` All ${chunks.length} chunks will be permanently removed.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={isSaving}>
              {isSaving ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editDialogOpen} onOpenChange={(open) => {
        setEditDialogOpen(open);
        if (!open) resetForm();
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Chunk</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium">Title *</label>
              <Input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium">Category</label>
              <Select value={newCategory} onValueChange={setNewCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {KNOWLEDGE_CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Keywords</label>
              <Input
                value={newKeywords}
                onChange={(e) => setNewKeywords(e.target.value)}
                placeholder="comma-separated"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Content *</label>
              <Textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="min-h-[250px] font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {newContent.split(/\s+/).filter(Boolean).length} words
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveChunk} disabled={isSaving}>
              <Check className="h-4 w-4 mr-2" />
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
