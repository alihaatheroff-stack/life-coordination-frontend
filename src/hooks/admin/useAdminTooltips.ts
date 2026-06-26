import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  type TooltipRow,
  createTooltip,
  deleteTooltip,
  fetchTooltips,
  toggleTooltipActive,
  updateTooltipText,
} from "@/services/admin/tooltipsApi";

export const COMMON_PAGES = [
  "registration",
  "onboarding",
  "dashboard",
  "profile",
  "settings",
  "donations",
  "events",
  "community",
  "bible",
  "devotionals",
  "groups",
  "forums",
  "shop",
  "videos",
] as const;

export function useAdminTooltips() {
  const [tooltips, setTooltips] = useState<TooltipRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterPage, setFilterPage] = useState<string>("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newPageKey, setNewPageKey] = useState("");
  const [newFieldKey, setNewFieldKey] = useState("");
  const [newTooltipText, setNewTooltipText] = useState("");
  const [newFaqLink, setNewFaqLink] = useState("");

  const loadTooltips = useCallback(async () => {
    try {
      const data = await fetchTooltips();
      setTooltips(data);
    } catch {
      toast.error("Failed to load tooltips");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTooltips();
  }, [loadTooltips]);

  const handleAdd = async () => {
    if (!newPageKey || !newFieldKey || !newTooltipText) {
      toast.error("All fields are required");
      return;
    }
    try {
      await createTooltip({
        page_key: newPageKey,
        field_key: newFieldKey,
        tooltip_text: newTooltipText,
        faq_link: newFaqLink || null,
      });
      toast.success("Tooltip added!");
      setDialogOpen(false);
      setNewPageKey("");
      setNewFieldKey("");
      setNewTooltipText("");
      setNewFaqLink("");
      await loadTooltips();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to add tooltip";
      toast.error(message);
    }
  };

  const handleUpdate = async (id: string) => {
    try {
      await updateTooltipText(id, editText);
      toast.success("Updated!");
      setEditingId(null);
      await loadTooltips();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to update";
      toast.error(message);
    }
  };

  const handleToggle = async (id: string, currentActive: boolean) => {
    try {
      await toggleTooltipActive(id, currentActive);
      await loadTooltips();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to toggle";
      toast.error(message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this tooltip?")) return;
    try {
      await deleteTooltip(id);
      toast.success("Deleted");
      await loadTooltips();
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to delete";
      toast.error(message);
    }
  };

  const filtered = useMemo(
    () =>
      filterPage === "all"
        ? tooltips
        : tooltips.filter((t) => t.page_key === filterPage),
    [tooltips, filterPage]
  );

  const uniquePages = useMemo(
    () => [...new Set(tooltips.map((t) => t.page_key))],
    [tooltips]
  );

  return {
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
  };
}
