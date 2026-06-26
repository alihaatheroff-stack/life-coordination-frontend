import { useCallback, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  type AIChatMessage,
  invokeDeepseekChat,
} from "@/services/aiAssistantApi";

export function useAIAssistant() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<AIChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async () => {
    if (!input.trim()) return;

    const userMessage: AIChatMessage = { role: "user", content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);

    try {
      const reply = await invokeDeepseekChat(input, messages);
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (error) {
      console.error("DeepSeek error:", error);
      toast({
        title: "Error",
        description: "Failed to get response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [input, messages, toast]);

  const clearConversation = useCallback(() => {
    setMessages([]);
    toast({
      title: "Conversation cleared",
      description: "Started a new conversation with Jesus-Network AI",
    });
  }, [toast]);

  return { messages, input, setInput, isLoading, sendMessage, clearConversation };
}
