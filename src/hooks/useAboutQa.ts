import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  type QaItem,
  checkIsAdmin,
  fetchFaqItems,
  getCurrentUserId,
  renumberFaqPriorities,
  setFaqItemPriority,
} from "@/services/faqApi";

export function useAboutQa() {
  const [qaItems, setQaItems] = useState<QaItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);

  const fetchItems = useCallback(async () => {
    const data = await fetchFaqItems();
    setQaItems(data);
    setLoaded(true);
  }, []);

  useEffect(() => {
    void fetchItems();

    void (async () => {
      const userId = await getCurrentUserId();
      if (userId) {
        const admin = await checkIsAdmin(userId);
        setIsAdmin(admin);
      }
    })();
  }, [fetchItems]);

  const handleAddToPriority = useCallback(
    async (item: QaItem) => {
      const currentPriority = qaItems.filter((i) => i.priority !== null);
      const nextNum = currentPriority.length + 1;
      await setFaqItemPriority(item.id, nextNum);
      toast.success(`Added as priority #${nextNum}`);
      await fetchItems();
    },
    [qaItems, fetchItems]
  );

  const handleRemoveFromPriority = useCallback(
    async (item: QaItem) => {
      await setFaqItemPriority(item.id, null);
      const remaining = qaItems
        .filter((i) => i.priority !== null && i.id !== item.id)
        .sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));
      if (remaining.length > 0) {
        await renumberFaqPriorities(remaining.map((r) => r.slug));
      }
      toast.success("Removed from priority list");
      await fetchItems();
    },
    [qaItems, fetchItems]
  );

  const priorityItems = qaItems
    .filter((i) => i.priority !== null)
    .sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));

  const handleDragStart = (idx: number) => setDraggedIdx(idx);

  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    if (draggedIdx === null || draggedIdx === idx) return;
    const newOrder = [...priorityItems];
    const [moved] = newOrder.splice(draggedIdx, 1);
    newOrder.splice(idx, 0, moved);
    const updatedItems = qaItems.map((item) => {
      const newIdx = newOrder.findIndex((o) => o.id === item.id);
      if (newIdx !== -1) return { ...item, priority: newIdx + 1 };
      return item;
    });
    setQaItems(updatedItems);
    setDraggedIdx(idx);
  };

  const handleDragEnd = useCallback(async () => {
    setDraggedIdx(null);
    const currentPriority = qaItems
      .filter((i) => i.priority !== null)
      .sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));
    await renumberFaqPriorities(currentPriority.map((i) => i.slug));
  }, [qaItems]);

  return {
    qaItems,
    loaded,
    isAdmin,
    draggedIdx,
    priorityItems,
    handleAddToPriority,
    handleRemoveFromPriority,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
  };
}
