import { useState, useEffect, useRef } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, Paperclip, Search } from "lucide-react";
import { useEmotionalAnalysis } from "@/hooks/useEmotionalAnalysis";
import { useMessenger } from "@/hooks/useMessenger";
import { ProactiveCheckIn } from "@/components/ProactiveCheckIn";

export default function Messenger() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { analyzeText, checkInData, closeCheckIn } = useEmotionalAnalysis();
  const { messages, newMessage, setNewMessage, userId, sendMessage } = useMessenger();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages]);

  const handleSend = async () => {
    if (!newMessage.trim() || !userId) return;
    const messageContent = newMessage.trim();
    setNewMessage("");

    const data = await sendMessage(messageContent, (msg) => {
      analyzeText(messageContent, "message", msg.id);
    });
    if (!data) setNewMessage(messageContent);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  return (
    <PageLayout>
      <ProactiveCheckIn
        isOpen={checkInData.shouldShow}
        onClose={closeCheckIn}
        eventId={checkInData.eventId}
        suggestedMessage={checkInData.suggestedMessage}
        emotion={checkInData.emotion}
        severity={checkInData.severity}
      />
      <div className="h-[calc(100vh-4rem)] flex">
        {/* Contacts Sidebar */}
        <div className="w-80 border-r bg-muted/30">
          <div className="p-4 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search messages..." className="pl-10" />
            </div>
          </div>
          <ScrollArea className="h-[calc(100%-5rem)]">
            <div className="p-4 space-y-2">
              <Card className="p-3 cursor-pointer hover:bg-accent">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>GC</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">Global Chat</p>
                    <p className="text-sm text-muted-foreground">Click to join</p>
                  </div>
                </div>
              </Card>
            </div>
          </ScrollArea>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b bg-card">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>GC</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold">Global Chat</h2>
                <p className="text-sm text-muted-foreground">Verified users only</p>
              </div>
            </div>
          </div>

          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender_id === userId ? "justify-end" : "justify-start"}`}
                >
                  <Card
                    className={`max-w-[70%] p-3 ${
                      message.sender_id === userId
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">{message.content}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {new Date(message.created_at).toLocaleTimeString()}
                    </p>
                  </Card>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 border-t bg-card">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Paperclip className="h-5 w-5" />
              </Button>
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1"
              />
              <Button onClick={() => void handleSend()} size="icon">
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
