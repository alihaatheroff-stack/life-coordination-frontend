import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  type GlobalMessage,
  fetchGlobalMessages,
  getCurrentUserId,
  sendGlobalMessage,
  subscribeToGlobalMessages,
} from "@/services/messengerApi";

export function useMessenger() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<GlobalMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      const id = await getCurrentUserId();
      if (!id) {
        navigate("/auth");
        return;
      }
      setUserId(id);
    })();
  }, [navigate]);

  const loadMessages = useCallback(async () => {
    try {
      const data = await fetchGlobalMessages();
      setMessages(data);
    } catch {
      toast.error("Failed to load messages");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!userId) return;
    void loadMessages();
    return subscribeToGlobalMessages((message) =>
      setMessages((prev) => [...prev, message])
    );
  }, [userId, loadMessages]);

  const sendMessage = useCallback(
    async (content: string, onSent?: (message: GlobalMessage) => void) => {
      if (!content.trim() || !userId) return null;

      try {
        const data = await sendGlobalMessage(userId, content.trim());
        onSent?.(data);
        return data;
      } catch {
        toast.error("Failed to send message");
        return null;
      }
    },
    [userId]
  );

  return {
    messages,
    newMessage,
    setNewMessage,
    loading,
    userId,
    sendMessage,
  };
}
