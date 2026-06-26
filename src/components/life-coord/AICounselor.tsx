import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { 
  Send, 
  Loader2, 
  MessageCircle, 
  X,
  Heart,
  Briefcase,
  DollarSign,
  Users,
  UserPlus,
  HandHeart,
  Leaf,
  Sparkles,
  User
} from "lucide-react";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface CounselorInfo {
  name: string;
  specialty: string;
}

const WLB_CATEGORIES = [
  { id: 'faith', label: 'Faith', icon: Sparkles, color: 'bg-purple-500' },
  { id: 'self', label: 'Self', icon: User, color: 'bg-blue-500' },
  { id: 'career', label: 'Career', icon: Briefcase, color: 'bg-amber-500' },
  { id: 'finance', label: 'Finance', icon: DollarSign, color: 'bg-green-500' },
  { id: 'family', label: 'Family', icon: Heart, color: 'bg-red-500' },
  { id: 'relatives', label: 'Relatives', icon: Users, color: 'bg-orange-500' },
  { id: 'acquaintances', label: 'Community', icon: UserPlus, color: 'bg-cyan-500' },
  { id: 'advocate', label: 'Advocate', icon: HandHeart, color: 'bg-pink-500' },
  { id: 'environment', label: 'Environment', icon: Leaf, color: 'bg-emerald-500' },
];

interface AICounselorProps {
  isOpen: boolean;
  onClose: () => void;
  currentStep?: number;
  initialCategory?: string;
}

const AICounselor = ({ isOpen, onClose, currentStep, initialCategory }: AICounselorProps) => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'faith');
  const [counselor, setCounselor] = useState<CounselorInfo | null>(null);
  const [checkInMessage, setCheckInMessage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !messages.length) {
      fetchCheckIn();
    }
  }, [isOpen, selectedCategory]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const fetchCheckIn = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { data, error } = await supabase.functions.invoke('ai-counselor', {
        body: {
          type: 'check-in',
          category: selectedCategory,
          journeyStep: currentStep
        }
      });

      if (error) throw error;

      setCounselor({ name: data.counselor, specialty: data.specialty });
      setCheckInMessage(data.message);
    } catch (error) {
      console.error('Error fetching check-in:', error);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('ai-counselor', {
        body: {
          messages: newMessages,
          category: selectedCategory,
          journeyStep: currentStep,
          type: 'chat'
        }
      });

      if (error) throw error;

      setCounselor({ name: data.counselor, specialty: data.specialty });
      setMessages([...newMessages, { role: 'assistant', content: data.message }]);
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Error",
        description: "Failed to get counselor response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const switchCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setMessages([]);
    setCheckInMessage(null);
    setCounselor(null);
  };

  if (!isOpen) return null;

  const selectedCat = WLB_CATEGORIES.find(c => c.id === selectedCategory);
  const IconComponent = selectedCat?.icon || Sparkles;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-2xl h-[80vh] flex flex-col bg-background">
        <CardHeader className="border-b pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className={`h-10 w-10 ${selectedCat?.color}`}>
                <AvatarFallback className="bg-transparent text-white">
                  <IconComponent className="h-5 w-5" />
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg">
                  {counselor?.name || 'AI Counselor'}
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  {counselor?.specialty || 'Select a topic to begin'}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          {/* Category selector */}
          <div className="flex flex-wrap gap-2 mt-4">
            {WLB_CATEGORIES.map((cat) => {
              const CatIcon = cat.icon;
              return (
                <Badge
                  key={cat.id}
                  variant={selectedCategory === cat.id ? "default" : "outline"}
                  className={`cursor-pointer transition-all ${
                    selectedCategory === cat.id ? cat.color + ' text-white' : 'hover:bg-accent'
                  }`}
                  onClick={() => switchCategory(cat.id)}
                >
                  <CatIcon className="h-3 w-3 mr-1" />
                  {cat.label}
                </Badge>
              );
            })}
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            {/* Check-in message */}
            {checkInMessage && messages.length === 0 && (
              <div className="flex justify-start mb-4">
                <div className="max-w-[80%] rounded-lg p-4 bg-accent/50">
                  <p className="text-sm font-medium text-muted-foreground mb-1">
                    {counselor?.name} says:
                  </p>
                  <p className="whitespace-pre-wrap">{checkInMessage}</p>
                </div>
              </div>
            )}

            {messages.length === 0 && !checkInMessage && (
              <div className="text-center text-muted-foreground py-12">
                <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg mb-2">Welcome to AI Counseling</p>
                <p className="text-sm">
                  Select a life area above and share what's on your heart.
                </p>
              </div>
            )}

            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-4 ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-accent/50'
                    }`}
                  >
                    {message.role === 'assistant' && (
                      <p className="text-xs font-medium text-muted-foreground mb-1">
                        {counselor?.name}
                      </p>
                    )}
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-accent/50 rounded-lg p-4 flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{counselor?.name} is thinking...</span>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Share what's on your heart..."
                disabled={loading}
                className="flex-1"
              />
              <Button onClick={sendMessage} disabled={loading || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AICounselor;
