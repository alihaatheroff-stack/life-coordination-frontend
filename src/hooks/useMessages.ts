import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "@/hooks/use-toast";
import {
  type DirectMessage,
  type MessageThread,
  fetchMessageThreads,
  fetchThreadMessages,
  getCurrentUserId,
  markDirectMessagesRead,
  sendDirectMessage,
  subscribeToDirectMessages,
} from "@/services/messagesApi";

export function useMessages() {
  const [threads, setThreads] = useState<MessageThread[]>([]);
  const [selectedThread, setSelectedThread] = useState<MessageThread | null>(null);
  const [messages, setMessages] = useState<DirectMessage[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [currentUserId, setCurrentUserId] = useState("");
  const selectedThreadRef = useRef<MessageThread | null>(null);

  selectedThreadRef.current = selectedThread;

  const loadThreads = useCallback(async () => {
    try {
      const userId = await getCurrentUserId();
      if (!userId) return;

      setCurrentUserId(userId);
      const data = await fetchMessageThreads(userId);
      setThreads(data);
    } catch (error) {
      console.error("Error loading threads:", error);
    }
  }, []);

  const loadMessages = useCallback(async (threadId: string) => {
    try {
      const thread = selectedThreadRef.current ?? threads.find((t) => t.id === threadId);
      if (!thread) return;

      const data = await fetchThreadMessages(thread);
      setMessages(data);

      const userId = await getCurrentUserId();
      if (userId) {
        await markDirectMessagesRead(userId);
      }
    } catch (error) {
      console.error("Error loading messages:", error);
    }
  }, [threads]);

  useEffect(() => {
    void loadThreads();
  }, [loadThreads]);

  useEffect(() => {
    if (selectedThread) {
      void loadMessages(selectedThread.id);
    }
  }, [selectedThread, loadMessages]);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    void (async () => {
      const userId = await getCurrentUserId();
      if (!userId) return;

      setCurrentUserId(userId);
      cleanup = subscribeToDirectMessages(
        userId,
        selectedThreadRef.current,
        (message) => setMessages((prev) => [...prev, message]),
        () => void loadThreads()
      );
    })();

    return () => cleanup?.();
  }, [loadThreads]);

  const handleSendMessage = useCallback(async () => {
    if (!newMessage.trim() || !selectedThread) return;

    try {
      const userId = await getCurrentUserId();
      if (!userId) return;

      const recipientId = selectedThread.participant1_id === userId
        ? selectedThread.participant2_id
        : selectedThread.participant1_id;

      await sendDirectMessage(userId, recipientId, newMessage, selectedThread.id);
      setNewMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
      toast({ title: "Failed to send message", variant: "destructive" });
    }
  }, [newMessage, selectedThread]);

  return {
    threads,
    selectedThread,
    setSelectedThread,
    messages,
    newMessage,
    setNewMessage,
    currentUserId,
    handleSendMessage,
  };
}
