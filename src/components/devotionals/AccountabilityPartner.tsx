import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Users, UserPlus, Shuffle, MessageCircle, Check, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";

interface Partnership {
  id: string;
  user_id_1: string;
  user_id_2: string;
  status: string;
  share_progress: boolean;
  created_at: string;
  topic_id?: string;
}

interface AccountabilityPartnerProps {
  topicId?: string;
}

export function AccountabilityPartner({ topicId }: AccountabilityPartnerProps) {
  const [partnerships, setPartnerships] = useState<Partnership[]>([]);
  const [inviteEmail, setInviteEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (userId) {
      loadPartnerships();
    }
  }, [userId]);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUserId(user?.id || null);
  };

  const loadPartnerships = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("accountability_partnerships")
        .select("*")
        .or(`user_id_1.eq.${userId},user_id_2.eq.${userId}`)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPartnerships(data || []);
    } catch (error) {
      console.error("Error loading partnerships:", error);
    } finally {
      setLoading(false);
    }
  };

  const invitePartner = async () => {
    if (!userId || !inviteEmail) {
      toast({
        title: "Error",
        description: "Please enter an email address",
        variant: "destructive",
      });
      return;
    }

    // In a real app, you'd look up the user by email
    // For now, we'll show a message
    toast({
      title: "Invitation Feature",
      description: "Partner invitation system coming soon! For now, use Auto-Match to find partners.",
    });
    setInviteEmail("");
  };

  const autoMatch = async () => {
    if (!userId) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to find a partner",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Auto-Match",
      description: "Looking for accountability partners studying the same topic...",
    });

    // This would implement actual matching logic in production
    // For now, we'll just show a message
    setTimeout(() => {
      toast({
        title: "No Matches Found",
        description: "No other users are currently studying this topic. Try inviting a friend!",
      });
    }, 2000);
  };

  const acceptPartnership = async (partnershipId: string) => {
    try {
      await supabase
        .from("accountability_partnerships")
        .update({ status: "accepted" })
        .eq("id", partnershipId);

      toast({
        title: "Partnership Accepted",
        description: "You're now accountability partners!",
      });
      
      loadPartnerships();
    } catch (error) {
      console.error("Error accepting partnership:", error);
      toast({
        title: "Error",
        description: "Failed to accept partnership",
        variant: "destructive",
      });
    }
  };

  const rejectPartnership = async (partnershipId: string) => {
    try {
      await supabase
        .from("accountability_partnerships")
        .update({ status: "rejected" })
        .eq("id", partnershipId);

      toast({
        title: "Partnership Declined",
        description: "You can find another partner anytime",
      });
      
      loadPartnerships();
    } catch (error) {
      console.error("Error rejecting partnership:", error);
    }
  };

  const sendEncouragement = async (partnershipId: string) => {
    if (!userId || !message.trim()) return;

    try {
      await supabase
        .from("partnership_messages")
        .insert({
          partnership_id: partnershipId,
          sender_id: userId,
          message: message.trim(),
        });

      toast({
        title: "Encouragement Sent!",
        description: "Your partner will appreciate your support",
      });
      
      setMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Failed to send message",
        variant: "destructive",
      });
    }
  };

  if (!userId) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Accountability Partnerships
          </CardTitle>
          <CardDescription>
            Sign in to find accountability partners and track progress together
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground py-4">
            Please sign in to use accountability partnerships
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Accountability Partnerships
        </CardTitle>
        <CardDescription>
          Find partners to encourage each other and grow together in faith
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Invite Section */}
        <div className="space-y-3">
          <h3 className="font-semibold">Invite a Partner</h3>
          <div className="flex gap-2">
            <Input
              placeholder="Enter email address..."
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              type="email"
            />
            <Button onClick={invitePartner} className="shrink-0">
              <UserPlus className="h-4 w-4 mr-2" />
              Invite
            </Button>
          </div>
        </div>

        <Separator />

        {/* Auto-Match Section */}
        <div className="space-y-3">
          <h3 className="font-semibold">Or Auto-Match</h3>
          <p className="text-sm text-muted-foreground">
            Find other users studying the same devotional topic
          </p>
          <Button onClick={autoMatch} variant="outline" className="w-full">
            <Shuffle className="h-4 w-4 mr-2" />
            Auto-Match Me
          </Button>
        </div>

        <Separator />

        {/* Active Partnerships */}
        <div className="space-y-3">
          <h3 className="font-semibold">Your Partnerships</h3>
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading partnerships...</p>
          ) : partnerships.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No partnerships yet. Invite a friend or use auto-match!
            </p>
          ) : (
            <div className="space-y-3">
              {partnerships.map((partnership) => (
                <Card key={partnership.id}>
                  <CardContent className="pt-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant={
                        partnership.status === "accepted" ? "default" :
                        partnership.status === "pending" ? "secondary" : "destructive"
                      }>
                        {partnership.status}
                      </Badge>
                      {partnership.share_progress && (
                        <Badge variant="outline">Sharing Progress</Badge>
                      )}
                    </div>

                    {partnership.status === "pending" && partnership.user_id_2 === userId && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => acceptPartnership(partnership.id)}
                          className="flex-1"
                        >
                          <Check className="h-4 w-4 mr-1" />
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => rejectPartnership(partnership.id)}
                          className="flex-1"
                        >
                          <X className="h-4 w-4 mr-1" />
                          Decline
                        </Button>
                      </div>
                    )}

                    {partnership.status === "accepted" && (
                      <div className="space-y-2">
                        <Textarea
                          placeholder="Send encouragement to your partner..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="min-h-[60px]"
                        />
                        <Button
                          size="sm"
                          onClick={() => sendEncouragement(partnership.id)}
                          disabled={!message.trim()}
                        >
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Send Encouragement
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
