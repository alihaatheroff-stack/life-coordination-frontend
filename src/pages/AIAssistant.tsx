import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Send, Sparkles, Trash2 } from "lucide-react";
import { useAIAssistant } from "@/hooks/useAIAssistant";

const AIAssistant = () => {
  const navigate = useNavigate();
  const { messages, input, setInput, isLoading, sendMessage, clearConversation } = useAIAssistant();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <Button
            onClick={() => navigate("/dashboard")}
            variant="ghost"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
          {messages.length > 0 && (
            <Button
              onClick={clearConversation}
              variant="outline"
              size="sm"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Clear Chat
            </Button>
          )}
        </div>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-2">Jesus-Network AI Assistant</h1>
          <p className="text-muted-foreground">
            Your faith-centered guide for Life Coordination and spiritual growth
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Powered by DeepSeek with full Jesus-Network knowledge
          </p>
        </div>

        <Card className="mb-6 max-h-[500px] overflow-y-auto">
          <CardContent className="p-6 space-y-4">
            {messages.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p className="font-medium">Welcome to Jesus-Network AI!</p>
                <p className="text-sm mt-2">I have complete knowledge of:</p>
                <ul className="text-sm mt-2 space-y-1">
                  <li>• Life Coordination's 16 Journey Steps</li>
                  <li>• All 40+ LC Platforms</li>
                  <li>• Demographic-based spiritual guidance</li>
                  <li>• Biblical foundations & devotionals</li>
                </ul>
                <p className="text-sm mt-4">Ask me anything about your spiritual journey!</p>
              </div>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-4 rounded-lg ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && void sendMessage()}
            placeholder="Ask about Life Coordination, Journey Steps, platforms..."
            disabled={isLoading}
          />
          <Button onClick={() => void sendMessage()} disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
