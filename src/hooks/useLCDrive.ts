import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AUTH_SESSION_CHANGED } from "@/lib/api";
import {
  type DriveFolderPath,
  type DriveItem,
  type DriveView,
  fetchDriveItems,
  fetchFolderPath,
  requireUser,
} from "@/services/lcDriveService";

export function useLCDrive(folderId: string | null, view: DriveView) {
  const [items, setItems] = useState<DriveItem[]>([]);
  const [folderPath, setFolderPath] = useState<DriveFolderPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const user = await requireUser();
      setSignedIn(true);
      setUserId(user.id);

      const [driveItems, path] = await Promise.all([
        fetchDriveItems(user.id, folderId, view),
        view === "my-drive" ? fetchFolderPath(folderId) : Promise.resolve([]),
      ]);

      setItems(driveItems);
      setFolderPath(path);
    } catch {
      setSignedIn(false);
      setUserId(null);
      setItems([]);
      setFolderPath([]);
    } finally {
      setLoading(false);
    }
  }, [folderId, view]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    const onSessionChanged = () => void refresh();
    window.addEventListener(AUTH_SESSION_CHANGED, onSessionChanged);
    return () => window.removeEventListener(AUTH_SESSION_CHANGED, onSessionChanged);
  }, [refresh]);

  useEffect(() => {
    if (!userId) return;

    const channel = supabase
      .channel(`lc-drive-${userId}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "documents" }, () => void refresh())
      .on("postgres_changes", { event: "*", schema: "public", table: "spreadsheets" }, () => void refresh())
      .on("postgres_changes", { event: "*", schema: "public", table: "presentations" }, () => void refresh())
      .on("postgres_changes", { event: "*", schema: "public", table: "drive_files" }, () => void refresh())
      .on("postgres_changes", { event: "*", schema: "public", table: "folders" }, () => void refresh())
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [userId, refresh]);

  return { items, folderPath, loading, signedIn, userId, refresh };
}
