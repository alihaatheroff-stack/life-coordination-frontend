import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Heart, MessageCircle, Sparkles, X } from "lucide-react";

interface ProactiveCheckInProps {
  isOpen: boolean;
  onClose: () => void;
  eventId: string;
  suggestedMessage: string;
  emotion: string;
  severity: string;
}

export const ProactiveCheckIn = ({ 
  isOpen, 
  onClose, 
  eventId, 
  suggestedMessage,
  emotion,
  severity 
}: ProactiveCheckInProps) => {
  const { toast } = useToast();
  const [response, setResponse] = useState('');
  const [responding, setResponding] = useState(false);

  const handleRespond = async () => {
    setResponding(true);
    try {
      const { error } = await supabase
        .from('emotional_events')
        .update({
          intervention_sent: true,
          intervention_response: response
        })
        .eq('id', eventId);

      if (error) throw error;

      toast({
        title: "Thank you for sharing",
        description: "Your response helps us support you better",
      });
      
      onClose();
    } catch (error) {
      console.error('Error saving response:', error);
      toast({
        title: "Error",
        description: "Failed to save your response",
        variant: "destructive",
      });
    } finally {
      setResponding(false);
    }
  };

  const handleDismiss = async () => {
    try {
      await supabase
        .from('emotional_events')
        .update({ intervention_sent: true })
        .eq('id', eventId);
      
      onClose();
    } catch (error) {
      console.error('Error dismissing:', error);
      onClose();
    }
  };

  const getEmotionIcon = () => {
    if (severity === 'crisis' || severity === 'high') return <Heart className="w-8 h-8 text-destructive" />;
    if (emotion === 'joy' || emotion === 'hope') return <Sparkles className="w-8 h-8 text-primary" />;
    return <Heart className="w-8 h-8 text-primary" />;
  };

  const getTitle = () => {
    if (severity === 'crisis') return "We're Here for You";
    if (severity === 'high') return "Checking In On You";
    if (emotion === 'joy' || emotion === 'hope') return "Celebrating With You! 🎉";
    return "We Care About You";
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleDismiss()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {getEmotionIcon()}
              <DialogTitle>{getTitle()}</DialogTitle>
            </div>
            <Button variant="ghost" size="icon" onClick={handleDismiss}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <DialogDescription className="pt-4">
            {suggestedMessage}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-4">
          {severity === 'crisis' && (
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="font-semibold text-destructive mb-2">Crisis Resources Available 24/7:</p>
              <ul className="text-sm space-y-1">
                <li>• National Suicide Prevention: 988</li>
                <li>• Crisis Text Line: Text HOME to 741741</li>
                <li>• Emergency Services: 911</li>
              </ul>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Would you like to share what's on your heart? (Optional)
            </label>
            <Textarea
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              placeholder="I appreciate you checking in. Here's what's going on..."
              rows={4}
            />
          </div>
        </div>

        <DialogFooter className="sm:justify-between">
          <div className="flex gap-2 w-full">
            <Button
              variant="outline"
              onClick={() => window.open('/life-coord/chat', '_blank')}
              className="flex-1"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Talk to AI
            </Button>
            {response && (
              <Button onClick={handleRespond} disabled={responding} className="flex-1">
                {responding ? 'Saving...' : 'Share Response'}
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};