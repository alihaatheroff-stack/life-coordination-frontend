import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  type FaqRow,
  createFaqItem,
  deleteFaqItem,
  fetchFaqItems,
  renumberFaqPriorities,
  setFaqPriority,
  toggleFaqActive,
  updateFaqItem,
} from "@/services/admin/faqApi";

export function autoSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

export function useAdminFaq() {
  const [items, setItems] = useState<FaqRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editQuestion, setEditQuestion] = useState("");
  const [editAnswer, setEditAnswer] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newSlug, setNewSlug] = useState("");
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");

  const loadItems = useCallback(async () => {
    try {
      const data = await fetchFaqItems();
      setItems(data);
    } catch {
      toast.error("Failed to load Q&A items");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadItems();
  }, [loadItems]);

  const handleAdd = async () => {
    if (!newSlug || !newQuestion || !newAnswer) {
      toast.error("All fields are required");
      return;
    }
    const maxOrder =
      items.length > 0 ? Math.max(...items.map((i) => i.sort_order)) + 1 : 1;
    try {
      await createFaqItem({
        slug: newSlug,
        question: newQuestion,
        answer: newAnswer,
        sort_order: maxOrder,
      });
      toast.success("Question added!");
      setDialogOpen(false);
      setNewSlug("");
      setNewQuestion("");
      setNewAnswer("");
      await loadItems();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to add";
      toast.error(message);
    }
  };

  const handleUpdate = async (id: string) => {
    try {
      await updateFaqItem(id, editQuestion, editAnswer);
      toast.success("Updated!");
      setEditingId(null);
      await loadItems();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to update";
      toast.error(message);
    }
  };

  const handleToggle = async (id: string, current: boolean) => {
    try {
      await toggleFaqActive(id, current);
      await loadItems();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to toggle";
      toast.error(message);
    }
  };

  const handleTogglePriority = async (item: FaqRow) => {
    if (item.priority !== null) {
      try {
        await setFaqPriority(item.id, null);
        await renumberFaqPriorities(items, item.id);
        toast.success("Removed from priority — renumbered automatically");
        await loadItems();
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed";
        toast.error(message);
      }
    } else {
      const prioritized = items.filter((i) => i.priority !== null);
      const nextPriority = prioritized.length + 1;
      try {
        await setFaqPriority(item.id, nextPriority);
        toast.success(`Set as priority #${nextPriority}`);
        await loadItems();
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Failed";
        toast.error(message);
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this question?")) return;
    try {
      await deleteFaqItem(id);
      toast.success("Deleted");
      await loadItems();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to delete";
      toast.error(message);
    }
  };

  const handleNewQuestionChange = (value: string) => {
    setNewQuestion(value);
    if (!newSlug || newSlug === autoSlug(newQuestion)) {
      setNewSlug(autoSlug(value));
    }
  };

  return {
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
  };
}
