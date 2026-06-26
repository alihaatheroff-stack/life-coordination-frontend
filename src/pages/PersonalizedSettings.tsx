import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import { profileApi, dataPackApi, readProfileExtras, getProfileApiErrorMessage } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Save, Download, Trash2, Settings, Crown, Shield, Bell, Brain, User,
} from "lucide-react";

const GOAL_CATEGORIES = ["Spiritual", "Career", "Health", "Relationships", "Financial", "Healing"];
const AGE_RANGES = ["18-25", "26-35", "36-50", "50+"];
const GENDERS = ["Male", "Female", "Prefer not to say"];
const MATCH_PREFS = ["Men", "Women", "Both"];

export default function SettingsPage() {
  const { toast } = useToast();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");

  // Profile
  const [displayName, setDisplayName] = useState("");
  const [profession, setProfession] = useState("");
  const [mission, setMission] = useState("");
  const [ageRange, setAgeRange] = useState("26-35");
  const [gender, setGender] = useState("Prefer not to say");
  const [matchPref, setMatchPref] = useState("Both");
  const [goalCategory, setGoalCategory] = useState("Spiritual");

  // Matching consent
  const [matchGoals, setMatchGoals] = useState(true);
  const [matchMission, setMatchMission] = useState(true);
  const [matchProfession, setMatchProfession] = useState(true);
  const [matchStory, setMatchStory] = useState(false);
  const [matchJournal, setMatchJournal] = useState(false);

  // AI consent
  const [aiChat, setAiChat] = useState(false);
  const [aiJournal, setAiJournal] = useState(true);
  const [aiMicro, setAiMicro] = useState(true);

  // Notifications
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifWeekly, setNotifWeekly] = useState(true);
  const [reminderTime, setReminderTime] = useState("08:00");

  // Subscription
  const [plan, setPlan] = useState("free");

  const fetchSettings = useCallback(async () => {
    if (!isAuthenticated) { setLoading(false); return; }

    try {
      const { data } = await profileApi.get();
      const prefs = readProfileExtras(data, "wlbPreferences");
      const demo = readProfileExtras(data, "demographics");
      const demoRoot = (data.demographics ?? {}) as Record<string, unknown>;

      setDisplayName(String(data.displayName ?? data.name ?? ""));
      setProfession(String(data.profession ?? ""));
      setMission(String(data.missionStatement ?? data.mission_statement ?? ""));
      setAgeRange(String(demoRoot.age_band ?? demo.age_range ?? demo.ageGroup ?? "26-35"));
      setGender(String(demo.gender ?? "Prefer not to say"));
      setMatchPref(String(demo.match_preference ?? "Both"));
      setMatchGoals(Boolean(prefs.match_goals ?? true));
      setMatchMission(Boolean(prefs.match_mission ?? true));
      setMatchProfession(Boolean(prefs.match_profession ?? true));
      setMatchStory(Boolean(prefs.match_story ?? false));
      setMatchJournal(Boolean(prefs.match_journal ?? false));
      setAiChat(Boolean(prefs.ai_chat_analysis ?? false));
      setAiJournal(Boolean(prefs.ai_journal_suggestions ?? true));
      setAiMicro(Boolean(prefs.ai_micro_actions ?? true));
      setNotifEmail(Boolean(prefs.notif_email_reminders ?? true));
      setNotifWeekly(Boolean(prefs.notif_weekly_report ?? true));
      setReminderTime(String(prefs.notif_reminder_time ?? "08:00"));
      setPlan(String(prefs.subscription_plan ?? "free"));
    } catch {
      /* use defaults */
    }
    setLoading(false);
  }, [isAuthenticated]);

  useEffect(() => { fetchSettings(); }, [fetchSettings]);

  const handleSave = async () => {
    setSaving(true);
    if (!isAuthenticated) {
      setSaving(false);
      toast({ title: "Not signed in", variant: "destructive" });
      return;
    }

    try {
      await profileApi.update({
        displayName: displayName || undefined,
        profession: profession || undefined,
        missionStatement: mission || undefined,
        demographics: {
          age_band: ageRange,
          extra: {
            gender,
            match_preference: matchPref,
          },
        },
        wlbPreferences: {
          extra: {
            match_goals: matchGoals,
            match_mission: matchMission,
            match_profession: matchProfession,
            match_story: matchStory,
            match_journal: matchJournal,
            ai_chat_analysis: aiChat,
            ai_journal_suggestions: aiJournal,
            ai_micro_actions: aiMicro,
            notif_email_reminders: notifEmail,
            notif_weekly_report: notifWeekly,
            notif_reminder_time: reminderTime,
            subscription_plan: plan,
          },
        },
      });
      toast({ title: "Settings saved ✅" });
    } catch (error: unknown) {
      toast({
        title: "Error saving",
        description: getProfileApiErrorMessage(error, "Save failed"),
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleExport = async () => {
    if (!isAuthenticated) return;
    try {
      const { data } = await dataPackApi.requestExport();
      toast({
        title: "Export requested ✅",
        description: `Job ID: ${data.job_id}. Check back shortly to download.`,
      });
    } catch {
      toast({ title: "Export failed", variant: "destructive" });
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmText !== "DELETE") return;
    toast({ title: "Account deletion requested", description: "This feature will be fully connected soon." });
    setDeleteOpen(false);
    setDeleteConfirmText("");
  };

  const Toggle = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) => (
    <div className="flex items-center justify-between py-2">
      <span className="text-sm">{label}</span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );

  if (loading) return <PageLayout><div className="flex items-center justify-center min-h-screen"><p className="text-muted-foreground">Loading settings...</p></div></PageLayout>;

  return (
    <PageLayout>
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-6">
            <Settings className="h-7 w-7 text-sky-600" />
            <h1 className="text-2xl font-bold text-sky-800 dark:text-sky-300">Settings</h1>
          </div>

          <div className="space-y-6">
            {/* Profile Settings */}
            <Card className="border-sky-100 dark:border-gray-800 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2 text-sky-700 dark:text-sky-400">
                  <User className="h-4 w-4" /> Profile Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">Display Name</label>
                  <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Your display name" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Goals Category</label>
                    <Select value={goalCategory} onValueChange={setGoalCategory}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{GOAL_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Profession</label>
                    <Input value={profession} onChange={(e) => setProfession(e.target.value)} placeholder="Your profession" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1 block">Mission</label>
                  <Textarea value={mission} onChange={(e) => setMission(e.target.value)} placeholder="What is your life mission?" className="min-h-[70px]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Age Range</label>
                    <Select value={ageRange} onValueChange={setAgeRange}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{AGE_RANGES.map((a) => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Gender</label>
                    <Select value={gender} onValueChange={setGender}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{GENDERS.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">Match Preference</label>
                    <Select value={matchPref} onValueChange={setMatchPref}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{MATCH_PREFS.map((m) => <SelectItem key={m} value={m}>{m}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Matching Consent */}
            <Card className="border-emerald-100 dark:border-gray-800 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <Shield className="h-4 w-4" /> Matching Consent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Toggle label="Allow matching based on my goals" checked={matchGoals} onChange={setMatchGoals} />
                <Toggle label="Allow matching based on my mission" checked={matchMission} onChange={setMatchMission} />
                <Toggle label="Allow matching based on my profession" checked={matchProfession} onChange={setMatchProfession} />
                <Separator className="my-1" />
                <Toggle label="Allow matching based on my story (requires explicit consent)" checked={matchStory} onChange={setMatchStory} />
                <Toggle label="Allow matching based on my journal" checked={matchJournal} onChange={setMatchJournal} />
              </CardContent>
            </Card>

            {/* AI Consent */}
            <Card className="border-violet-100 dark:border-gray-800 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2 text-violet-700 dark:text-violet-400">
                  <Brain className="h-4 w-4" /> AI Analysis Consent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Toggle label="Allow AI to analyze my chats to help me grow" checked={aiChat} onChange={setAiChat} />
                <Toggle label="Allow AI to suggest journal reflections" checked={aiJournal} onChange={setAiJournal} />
                <Toggle label="Allow AI to suggest micro-actions" checked={aiMicro} onChange={setAiMicro} />
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card className="border-amber-100 dark:border-gray-800 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2 text-amber-700 dark:text-amber-400">
                  <Bell className="h-4 w-4" /> Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Toggle label="Email reminders for journaling" checked={notifEmail} onChange={setNotifEmail} />
                <Toggle label="Weekly progress report" checked={notifWeekly} onChange={setNotifWeekly} />
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm">Daily reminder time</span>
                  <Input type="time" value={reminderTime} onChange={(e) => setReminderTime(e.target.value)} className="w-32" />
                </div>
              </CardContent>
            </Card>

            {/* Subscription */}
            <Card className="border-sky-100 dark:border-gray-800 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2 text-sky-700 dark:text-sky-400">
                  <Crown className="h-4 w-4" /> Subscription
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium">Current Plan</p>
                    <p className="text-lg font-bold capitalize text-sky-700 dark:text-sky-300">{plan === "free" ? "Free" : "Premium"}</p>
                  </div>
                  {plan === "free" && (
                    <Button className="bg-amber-500 hover:bg-amber-600 text-white gap-2">
                      <Crown className="h-4 w-4" /> Upgrade to Premium
                    </Button>
                  )}
                </div>
                {plan === "premium" && (
                  <Button variant="outline" size="sm">Manage Subscription</Button>
                )}
              </CardContent>
            </Card>

            {/* Data Management */}
            <Card className="border-red-100 dark:border-gray-800 shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base text-muted-foreground">Data Management</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Button variant="outline" className="gap-2" onClick={handleExport}>
                  <Download className="h-4 w-4" /> Export My Data
                </Button>
                <Button variant="destructive" className="gap-2" onClick={() => setDeleteOpen(true)}>
                  <Trash2 className="h-4 w-4" /> Delete My Account
                </Button>
              </CardContent>
            </Card>

            {/* Save */}
            <Button onClick={handleSave} disabled={saving} className="w-full bg-sky-600 hover:bg-sky-700 text-white gap-2 h-12 text-base">
              <Save className="h-5 w-5" /> {saving ? "Saving..." : "Save All Settings"}
            </Button>
          </div>
        </div>
      </div>

      {/* Delete Confirm */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Delete Your Account?</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">This will permanently delete all your data including journals, stories, goals, and settings. Type <strong>DELETE</strong> to confirm.</p>
          <Input value={deleteConfirmText} onChange={(e) => setDeleteConfirmText(e.target.value)} placeholder='Type "DELETE" to confirm' />
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancel</Button>
            <Button variant="destructive" disabled={deleteConfirmText !== "DELETE"} onClick={handleDeleteAccount}>Delete Account</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </PageLayout>
  );
}
