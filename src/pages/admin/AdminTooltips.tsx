import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Plus, Pencil, Trash2, Save, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { COMMON_PAGES, useAdminTooltips } from "@/hooks/admin/useAdminTooltips";

const AdminTooltips = () => {
  const {
    tooltips,
    loading,
    filterPage,
    setFilterPage,
    editingId,
    setEditingId,
    editText,
    setEditText,
    dialogOpen,
    setDialogOpen,
    newPageKey,
    setNewPageKey,
    newFieldKey,
    setNewFieldKey,
    newTooltipText,
    setNewTooltipText,
    newFaqLink,
    setNewFaqLink,
    filtered,
    uniquePages,
    handleAdd,
    handleUpdate,
    handleToggle,
    handleDelete,
  } = useAdminTooltips();

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">ⓘ Tooltip Manager</h1>
            <p className="text-muted-foreground text-sm">
              Add, edit, or remove info tooltips across any page — no code changes needed.
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" /> Add Tooltip
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Tooltip</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div>
                  <Label>Page</Label>
                  <Select value={newPageKey} onValueChange={setNewPageKey}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select page" />
                    </SelectTrigger>
                    <SelectContent>
                      {COMMON_PAGES.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p.charAt(0).toUpperCase() + p.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    className="mt-2"
                    placeholder="Or type a custom page key"
                    value={newPageKey}
                    onChange={(e) => setNewPageKey(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Field Key</Label>
                  <Input
                    placeholder="e.g. email, age_group, doctrine"
                    value={newFieldKey}
                    onChange={(e) => setNewFieldKey(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Tooltip Text</Label>
                  <Textarea
                    placeholder="The help text shown on hover..."
                    value={newTooltipText}
                    onChange={(e) => setNewTooltipText(e.target.value)}
                  />
                </div>
                <div>
                  <Label>FAQ Link (optional)</Label>
                  <Input
                    placeholder="e.g. why-email-needed"
                    value={newFaqLink}
                    onChange={(e) => setNewFaqLink(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Links to /faq#question-{newFaqLink || "slug"}
                  </p>
                </div>
                <Button onClick={handleAdd} className="w-full">
                  Save Tooltip
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Button
            size="sm"
            variant={filterPage === "all" ? "default" : "outline"}
            onClick={() => setFilterPage("all")}
          >
            All ({tooltips.length})
          </Button>
          {uniquePages.map((p) => (
            <Button
              key={p}
              size="sm"
              variant={filterPage === p ? "default" : "outline"}
              onClick={() => setFilterPage(p)}
            >
              {p} ({tooltips.filter((t) => t.page_key === p).length})
            </Button>
          ))}
        </div>

        <Card>
          <CardContent className="p-0">
            {loading ? (
              <div className="p-8 text-center text-muted-foreground">Loading...</div>
            ) : filtered.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                No tooltips found. Add one above!
              </div>
            ) : (
              <div className="divide-y">
                {filtered.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-start gap-4 p-4 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-mono">
                          {t.page_key}
                        </span>
                        <span className="text-xs bg-muted px-2 py-0.5 rounded font-mono">
                          {t.field_key}
                        </span>
                      </div>
                      {editingId === t.id ? (
                        <div className="flex gap-2 mt-2">
                          <Textarea
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="text-sm"
                            rows={2}
                          />
                          <div className="flex flex-col gap-1">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => handleUpdate(t.id)}
                            >
                              <Save className="w-4 h-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => setEditingId(null)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          {t.tooltip_text}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Switch
                        checked={t.is_active}
                        onCheckedChange={() => handleToggle(t.id, t.is_active)}
                      />
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                          setEditingId(t.id);
                          setEditText(t.tooltip_text);
                        }}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-destructive"
                        onClick={() => handleDelete(t.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminTooltips;
