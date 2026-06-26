import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Target, Shuffle, Loader2, X, Clock, SkipForward,
  MessageSquare, BookOpen, ThumbsUp, Lightbulb, Minus, ThumbsDown,
  Shield,
} from "lucide-react";

type Phase = "lobby" | "waiting" | "matched" | "feedback";

const MOCK_MATCH = {
  name: "Grace M.",
  goals: ["Grow in daily prayer life", "Launch a community outreach program", "Read through the Bible in a year"],
};

const AI_STARTERS = [
  "What inspired you to pursue that goal?",
  "How has your faith shaped your vision for this?",
  "What's been the biggest challenge so far?",
];

export default function JetSi() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("lobby");
  const [matchMode, setMatchMode] = useState<"purpose" | "random">("purpose");
  const [timeLeft, setTimeLeft] = useState(900); // 15 min
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackGiven, setFeedbackGiven] = useState(false);

  // Mock user data for consent display
  const userMatchData = {
    goals: ["Spiritual growth", "Career development"],
    mission: "Serve others through technology",
    profession: "Software Developer",
  };

  // Start matching
  const startMatch = (mode: "purpose" | "random") => {
    setMatchMode(mode);
    setPhase("waiting");
    // Simulate finding a match after 2-3 seconds
    setTimeout(() => {
      setPhase("matched");
      setTimeLeft(900);
    }, 2500);
  };

  // Timer for call
  useEffect(() => {
    if (phase === "matched" && timeLeft > 0) {
      timerRef.current = setInterval(() => setTimeLeft((t) => t - 1), 1000);
      return () => { if (timerRef.current) clearInterval(timerRef.current); };
    }
    if (timeLeft === 0 && phase === "matched") {
      endCall();
    }
  }, [phase, timeLeft]);

  const endCall = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase("feedback");
    setShowFeedback(true);
  };

  const nextMatch = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase("waiting");
    setTimeout(() => {
      setPhase("matched");
      setTimeLeft(900);
    }, 2500);
  };

  const cancelSearch = () => {
    setPhase("lobby");
  };

  const submitFeedback = () => {
    setFeedbackGiven(true);
    setTimeout(() => {
      setShowFeedback(false);
      setFeedbackGiven(false);
      setPhase("lobby");
    }, 1000);
  };

  const fmtTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <PageLayout>
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-4 py-8">

          {/* === LOBBY === */}
          {phase === "lobby" && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-sky-800 dark:text-sky-300 mb-2">JetSi</h1>
                <p className="text-muted-foreground">Connect with someone who shares your purpose</p>
              </div>

              {/* Match Buttons */}
              <div className="flex flex-col items-center gap-4 max-w-md mx-auto">
                <Button
                  onClick={() => startMatch("purpose")}
                  className="w-full h-16 text-lg gap-3 bg-sky-600 hover:bg-sky-700 text-white shadow-lg"
                >
                  <Target className="h-6 w-6" />
                  Find Someone Who Shares My Purpose
                </Button>
                <Button
                  onClick={() => startMatch("random")}
                  variant="outline"
                  className="w-full h-12 gap-2 border-emerald-300 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-700 dark:text-emerald-400"
                >
                  <Shuffle className="h-5 w-5" />
                  Random Chat
                </Button>
              </div>

              {/* Consent Display */}
              <Card className="border-sky-100 dark:border-gray-800 shadow-sm max-w-md mx-auto mt-8">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm flex items-center gap-2 text-sky-700 dark:text-sky-400">
                    <Shield className="h-4 w-4" /> Matching Based On
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <span className="font-medium text-muted-foreground w-20 shrink-0">Goals:</span>
                      <span>{userMatchData.goals.join(", ")}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-medium text-muted-foreground w-20 shrink-0">Mission:</span>
                      <span>{userMatchData.mission}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-medium text-muted-foreground w-20 shrink-0">Profession:</span>
                      <span>{userMatchData.profession}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3 italic">This data helps us find meaningful connections for you.</p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* === WAITING === */}
          {phase === "waiting" && (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
              <Loader2 className="h-16 w-16 text-sky-500 animate-spin" />
              <p className="text-xl font-medium text-sky-800 dark:text-sky-300">
                {matchMode === "purpose"
                  ? "Finding someone who shares your purpose..."
                  : "Finding a random connection..."}
              </p>
              <p className="text-sm text-muted-foreground">This usually takes a few seconds</p>
              <Button variant="outline" onClick={cancelSearch} className="gap-2 mt-4">
                <X className="h-4 w-4" /> Cancel
              </Button>
            </div>
          )}

          {/* === MATCHED === */}
          {phase === "matched" && (
            <div className="space-y-5">
              {/* Top bar */}
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h2 className="text-xl font-bold text-sky-800 dark:text-sky-300">
                    Connected with {MOCK_MATCH.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">Purpose Match</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 bg-sky-100 dark:bg-sky-900/30 px-3 py-1.5 rounded-full">
                    <Clock className="h-4 w-4 text-sky-600" />
                    <span className={`font-mono font-bold text-sm ${timeLeft < 60 ? "text-red-500" : "text-sky-700 dark:text-sky-300"}`}>
                      {fmtTime(timeLeft)}
                    </span>
                  </div>
                  <Button variant="outline" size="sm" className="gap-1.5" onClick={nextMatch}>
                    <SkipForward className="h-4 w-4" /> Next
                  </Button>
                  <Button variant="destructive" size="sm" onClick={endCall}>
                    End Call
                  </Button>
                </div>
              </div>

              {/* Match Info */}
              <Card className="border-emerald-100 dark:border-gray-800 shadow-sm">
                <CardContent className="pt-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">{MOCK_MATCH.name}'s Goals</h3>
                      <ul className="space-y-1">
                        {MOCK_MATCH.goals.map((g, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <Target className="h-3.5 w-3.5 mt-0.5 text-emerald-500 shrink-0" />
                            {g}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-sky-700 dark:text-sky-400 mb-2 flex items-center gap-1.5">
                        <MessageSquare className="h-4 w-4" /> Conversation Starters
                      </h3>
                      <ul className="space-y-2">
                        {AI_STARTERS.map((s, i) => (
                          <li key={i} className="text-sm p-2 rounded-lg bg-sky-50 dark:bg-sky-900/20 border border-sky-100 dark:border-gray-700 italic">
                            "{s}"
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Jitsi Container */}
              <Card className="border-sky-100 dark:border-gray-800 shadow-sm overflow-hidden">
                <div
                  id="jitsi-container"
                  className="w-full bg-gray-900 flex items-center justify-center"
                  style={{ height: 500 }}
                >
                  <div className="text-center text-white/60">
                    <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-40" />
                    <p className="text-sm">Jitsi video will load here</p>
                    <p className="text-xs mt-1 opacity-60">Integration pending</p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* === FEEDBACK === */}
          {phase === "feedback" && !showFeedback && (
            <div className="flex flex-col items-center justify-center min-h-[50vh]">
              <p className="text-muted-foreground">Returning to lobby...</p>
            </div>
          )}
        </div>
      </div>

      {/* Feedback Dialog */}
      <Dialog open={showFeedback} onOpenChange={(open) => { if (!open) { setShowFeedback(false); setPhase("lobby"); } }}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-center">Did this conversation help you?</DialogTitle>
          </DialogHeader>
          {!feedbackGiven ? (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Encouraged me", icon: ThumbsUp, color: "text-emerald-600" },
                  { label: "Learned something", icon: Lightbulb, color: "text-sky-600" },
                  { label: "Neutral", icon: Minus, color: "text-gray-500" },
                  { label: "Negative", icon: ThumbsDown, color: "text-red-500" },
                ].map((opt) => (
                  <Button
                    key={opt.label}
                    variant="outline"
                    className="h-auto py-3 flex flex-col items-center gap-1.5"
                    onClick={submitFeedback}
                  >
                    <opt.icon className={`h-5 w-5 ${opt.color}`} />
                    <span className="text-xs">{opt.label}</span>
                  </Button>
                ))}
              </div>
              <Button variant="outline" className="w-full gap-2 mt-2" onClick={() => { setShowFeedback(false); setPhase("lobby"); navigate("/journal"); }}>
                <BookOpen className="h-4 w-4" /> Journal about this conversation
              </Button>
            </div>
          ) : (
            <p className="text-center text-emerald-600 font-medium py-4">Thank you for your feedback! ✅</p>
          )}
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
