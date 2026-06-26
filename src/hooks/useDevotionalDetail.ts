import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { type Devotional, fetchDevotional } from "@/services/devotionalsApi";

export function useDevotionalDetail(id: string | undefined) {
  const navigate = useNavigate();
  const [devotional, setDevotional] = useState<Devotional | null>(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!id) return;

    void (async () => {
      try {
        const data = await fetchDevotional(id);
        setDevotional(data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load devotional");
        navigate("/step-devotionals");
      } finally {
        setLoading(false);
      }
    })();
  }, [id, navigate]);

  useEffect(() => {
    if (!id) return;
    const savedNotes = localStorage.getItem(`devotional-notes-${id}`);
    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, [id]);

  const saveNotes = () => {
    if (!id) return;
    localStorage.setItem(`devotional-notes-${id}`, notes);
    toast.success("Notes saved successfully");
  };

  return { devotional, loading, notes, setNotes, saveNotes };
}
