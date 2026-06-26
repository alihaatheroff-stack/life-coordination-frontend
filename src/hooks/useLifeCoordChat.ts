import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import {
  type LifeCoordChatMessage,
  getCurrentUserId,
  invokeLifeCoordChat,
} from "@/services/lifeCoordChatApi";

export function useLifeCoordChat() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [messages, setMessages] = useState<LifeCoordChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState("");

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

  const sendMessage = useCallback(async () => {
    if (!input.trim() || loading) return;

    const userMessage: LifeCoordChatMessage = { role: "user", content: input };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const reply = await invokeLifeCoordChat(nextMessages, userId);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [input, loading, messages, userId, toast]);

  return { messages, input, setInput, loading, sendMessage };
}
