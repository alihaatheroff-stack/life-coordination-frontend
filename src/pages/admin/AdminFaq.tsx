import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Plus, Pencil, Trash2, Save, X, GripVertical, Star } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAdminFaq } from "@/hooks/admin/useAdminFaq";

const AdminFaq = () => {
  const {
    items,
    loading,
    editingId,
    setEditingId,
    editQuestion,
    setEditQuestion,
    editAnswer,
    setEditAnswer,
    dialogOpen,
    setDialogOpen,
    newSlug,
    setNewSlug,
    newQuestion,
    newAnswer,
    setNewAnswer,
    handleAdd,
    handleUpdate,
    handleToggle,
    handleTogglePriority,
    handleDelete,
    handleNewQuestionChange,
  } = useAdminFaq();

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">❓ Q &amp; A Manager</h1>
            <p className="text-muted-foreground text-sm">
              Add, edit, or remove questions. Toggle the ★ star to mark as priority — it auto-numbers them.
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="w-4 h-4 mr-2" /> Add Question</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New Q &amp; A Entry</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div>
                  <Label>Question</Label>
                  <Input
                    placeholder="e.g. Why do you need my phone number?"
                    value={newQuestion}
                    onChange={(e) => handleNewQuestionChange(e.target.value)}
                  />
                </div>
                <div>
                  <Label>Slug (auto-generated, used for linking)</Label>
                  <Input
                    placeholder="e.g. why-phone-needed"
                    value={newSlug}
                    onChange={(e) => setNewSlug(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Tooltip "Read More" links will point to: /faq#question-{newSlug || "your-slug"}
                  </p>
                </div>
                <div>
                  <Label>Answer</Label>
                  <Textarea
                    placeholder="Write the answer in plain English..."
                    value={newAnswer}
                    onChange={(e) => setNewAnswer(e.target.value)}
                    rows={4}
                  />
                </div>
                <Button onClick={handleAdd} className="w-full">Save Question</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex gap-4 text-sm text-muted-foreground">
          <span>{items.filter((i) => i.is_active).length} active</span>
          <span>{items.filter((i) => !i.is_active).length} hidden</span>
          <span className="text-amber-500">{items.filter((i) => i.priority !== null).length} priority ★</span>
        </div>

        <Card>
          <CardContent className="p-0">
            {loading ? (
              <div className="p-8 text-center text-muted-foreground">Loading...</div>
            ) : items.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground">
                No questions yet. Add one above!
              </div>
            ) : (
              <div className="divide-y">
                {items.map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-4 hover:bg-muted/50 transition-colors">
                    <GripVertical className="w-4 h-4 mt-1 text-muted-foreground shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-mono">
                          {item.slug}
                        </span>
                        {!item.is_active && (
                          <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 rounded">Hidden</span>
                        )}
                        {item.priority !== null && (
                          <span className="text-xs bg-amber-500/15 text-amber-600 px-2 py-0.5 rounded font-semibold">
                            Priority #{item.priority}
                          </span>
                        )}
                      </div>
                      {editingId === item.id ? (
                        <div className="space-y-2 mt-2">
                          <Input value={editQuestion} onChange={(e) => setEditQuestion(e.target.value)} placeholder="Question" />
                          <Textarea value={editAnswer} onChange={(e) => setEditAnswer(e.target.value)} rows={3} />
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleUpdate(item.id)}>
                              <Save className="w-3 h-3 mr-1" /> Save
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                              <X className="w-3 h-3 mr-1" /> Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <p className="text-sm font-medium">{item.question}</p>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{item.answer}</p>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Button
                        size="icon"
                        variant="ghost"
                        title={item.priority !== null ? "Remove from priority" : "Mark as priority"}
                        onClick={() => handleTogglePriority(item)}
                        className={item.priority !== null ? "text-amber-500" : "text-muted-foreground"}
                      >
                        <Star className={`w-4 h-4 ${item.priority !== null ? "fill-amber-500" : ""}`} />
                      </Button>
                      <Switch checked={item.is_active} onCheckedChange={() => handleToggle(item.id, item.is_active)} />
                      <Button size="icon" variant="ghost" onClick={() => {
                        setEditingId(item.id);
                        setEditQuestion(item.question);
                        setEditAnswer(item.answer);
                      }}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="text-destructive" onClick={() => handleDelete(item.id)}>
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

export default AdminFaq;
