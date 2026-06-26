import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  type SpreadsheetCell,
  fetchSpreadsheet,
  updateSpreadsheet,
} from "@/services/spreadsheetApi";

export function useSpreadsheet(id: string | undefined) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("Untitled Spreadsheet");
  const [cells, setCells] = useState<Record<string, SpreadsheetCell>>({});
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout>>();

  const persistSpreadsheet = useCallback(
    async (showToast = false) => {
      if (!id) return;
      setSaving(true);

      try {
        await updateSpreadsheet(id, title, cells);
        if (showToast) toast.success("Spreadsheet saved");
      } catch {
        if (showToast) toast.error("Failed to save spreadsheet");
      } finally {
        setSaving(false);
      }
    },
    [id, title, cells]
  );

  useEffect(() => {
    if (!id || !loaded) return;
    clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      void persistSpreadsheet(false);
    }, 1500);
    return () => clearTimeout(saveTimerRef.current);
  }, [title, cells, id, loaded, persistSpreadsheet]);

  useEffect(() => {
    if (!id) return;
    setLoaded(false);

    void (async () => {
      try {
        const data = await fetchSpreadsheet(id);
        setTitle(data.title);
        setCells(data.cells);
        setLoaded(true);
      } catch {
        toast.error("Failed to load spreadsheet");
        navigate("/drive");
      }
    })();
  }, [id, navigate]);

  const updateCell = (row: number, col: number, value: string) => {
    const key = `${row}-${col}`;
    setCells((prev) => ({
      ...prev,
      [key]: { value },
    }));
  };

  return { title, setTitle, cells, saving, loaded, persistSpreadsheet, updateCell };
}
