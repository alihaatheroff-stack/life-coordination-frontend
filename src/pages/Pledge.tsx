import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  HandHeart,
  ArrowLeft,
  Plus,
  User,
  Clock,
  CalendarDays,
  MapPin,
  Phone,
  BarChart3,
  Eye,
  EyeOff,
  TrendingUp,
  Users,
  Heart,
  Target,
  Sparkles,
  Globe,
  CreditCard,
  Check,
  Lock,
  Mail,
  Code,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { DonorTestimonials } from "@/components/testimonials/DonorTestimonials";

// ── Data ──

interface PledgeEntry {
  id: string;
  name: string;
  isAnonymous: boolean;
  time: string;
  date: string;
  address: string;
  phone: string;
  pledgeType: string;
  soulLevel: string;
  amount: string;
  frequency: string;
}

const soulPledgeOptions = [
  { id: "soul-1", emoji: "🧹", name: "Level 1 — THE DETOX; TITHE PLEDGE FOR CLEAN ENVIRONMENT", description: "When the alternative feature or platform, any environment, at www.LifeCoordination.com, becomes available I will join the environment toward purifying my digital and physical life, removing content and influences that don't honor God. Matthew 6:22-23, Matthew 13:15." },
  { id: "soul-2", emoji: "🔍", name: "Level 2 — EXPLORE JESUS", description: "I will take the explore journey of JN." },
  { id: "soul-3", emoji: "✝️", name: "Level 3 — THE FOUNDATION", description: "I declare Jesus Christ as my Lord and Savior. I repent of my sins and am ready to be baptized." },
  { id: "soul-4", emoji: "🔥", name: "Level 4 — THE DELIVERANCE", description: "I receive and walk in the full freedom of Christ, breaking every chain and stronghold in my life." },
  { id: "soul-5", emoji: "🙏", name: "Level 5 — THE WARRIOR", description: "My prayer life becomes the engine of this revolution. I am committed to powerful, consistent prayer and intercession." },
  { id: "soul-6", emoji: "📢", name: "Level 6 — THE EVANGELIST", description: "I will boldly share my testimony and the Gospel of Jesus Christ, leading others to salvation." },
  { id: "soul-7", emoji: "🤝", name: "Level 7 — THE BUILDER", description: "I will actively build and serve in a spiritual community, sharing my life, gifts, and resources with fellow believers." },
  { id: "soul-8", emoji: "🌎", name: "Level 8 — THE INFLUENCER", description: "I will work to transform culture by creating and supporting God-honoring businesses, media, and art." },
  { id: "soul-9", emoji: "👑", name: "Level 9 — THE LEADER", description: "I accept the call to disciple others and provide godly leadership within the body of Christ." },
  { id: "soul-10", emoji: "⚔️", name: "Level 10 — THE ULTIMATE SURRENDER", description: "I surrender all. My life, my possessions, and my deepest relationships are secondary to my total devotion to Christ and His Kingdom. I am a full-time soldier in God's army." },
  { id: "soul-more", emoji: "✨", name: "More Levels...", description: "Who knows what God will accomplish through a life fully surrendered to Him?" },
];

interface TithePledgeOption {
  id: string;
  name: string;
  description: string;
  amount: string;
  afterSubmitStat?: string;
  hasInput?: boolean;
  inputLabel?: string;
  inputPlaceholder?: string;
  hasTextarea?: boolean;
  textareaLabel?: string;
  textareaPlaceholder?: string;
  hasExtraInputs?: boolean;
}

const tithePledgeOptions: TithePledgeOption[] = [
  { id: "tithe-10-personal", name: "10% Personal Earnings", description: "10% of my last year's earnings", amount: "Monthly / Yearly", afterSubmitStat: "As of 10-06-2025 Your tither 2,399,999,999.99 of 2,400,000,000" },
  { id: "tithe-10-business", name: "10% Business Earnings", description: "10% of my business's last year's earnings", amount: "Monthly / Yearly" },
  { id: "tithe-10-company", name: "10% Company Earnings", description: "10% of my company's last year's earnings", amount: "Monthly / Yearly" },
  { id: "tithe-1-day", name: "$1/Day Pledge", description: "$1/day ($30/month)", amount: "$30/mo", afterSubmitStat: "As of 10-06-2025 Your Pledger 2,399,999,999.99 of 2,400,000,000" },
  { id: "tithe-mvp", name: "Fund an MVP Platform", description: "$2,000 — Fund an MVP platform", amount: "$2,000", afterSubmitStat: "As of 10-06-2025 You have funded: MVP platform alternative, 38 of 40." },
  { id: "tithe-fullscale", name: "Fund a Full-Scale Platform", description: "$25,000 — Fund a full-scale platform", amount: "$25,000", afterSubmitStat: "As of 10-06-2025 You have funded: Full-Scale platform alternative, 38 of 40." },
  { id: "tithe-all-mvp", name: "Fund All 47 MVP Platforms", description: "$94,000 — Fund all 47 MVP platforms", amount: "$94,000" },
  { id: "tithe-all-fullscale", name: "Fund All 47 Full-Scale Platforms", description: "$1,175,000 — Fund all 47 full-scale platforms", amount: "$1,175,000" },
  { id: "tithe-other-amount", name: "Other Amount", description: "Enter a custom dollar amount", amount: "Custom", hasInput: true, inputLabel: "Amount ($)", inputPlaceholder: "Enter amount" },
  { id: "tithe-coding", name: "Coding / Programming", description: "I pledge my coding/programming skills", amount: "Hours", hasInput: true, inputLabel: "Hours Pledged", inputPlaceholder: "e.g. 100", hasExtraInputs: true },
  { id: "tithe-other-asset", name: "Other Assets", description: "I pledge other assets (e.g., car, house)", amount: "Other", hasTextarea: true, textareaLabel: "Details", textareaPlaceholder: "Describe your pledge (e.g. car, house, equipment...)" },
];

const demoPledgers: PledgeEntry[] = [];

const totalPledgers = 0;
const goalPledgers = 2400000000;
const progressPercent = 0;
const launchDate = "02-26-2026";
const launchTime = "5:08 PM";

const stats = [
  { label: "Total Pledgers", value: "0", icon: Users, color: "text-primary" },
  { label: "Goal", value: "2.4B", icon: Target, color: "text-primary" },
  { label: "Launch Date", value: launchDate, icon: TrendingUp, color: "text-primary" },
  { label: "Launch Time", value: launchTime, icon: Globe, color: "text-primary" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4 } }),
};

// ── Component ──

export default function Pledge() {
  const navigate = useNavigate();
  const [showDialog, setShowDialog] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [selectedSoul, setSelectedSoul] = useState<string | null>(null);
  const [selectedTithe, setSelectedTithe] = useState<string | null>(null);

  const [contact, setContact] = useState({ name: "", email: "", phone: "", address: "" });
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "", zip: "" });
  const [titheCustom, setTitheCustom] = useState("");
  const [codingHours, setCodingHours] = useState("");
  const [codingPlatforms, setCodingPlatforms] = useState("");
  const [codingBackend, setCodingBackend] = useState("");
  const [codingOther, setCodingOther] = useState("");
  const [otherAssetDetails, setOtherAssetDetails] = useState("");

  // Auto pop-up after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDialog(true);
    }, 10000);
    return () => clearTimeout(timer);
  }, []);

  const bothSelected = !!selectedSoul && !!selectedTithe;

  const handleSubmit = () => {
    if (!selectedSoul || !selectedTithe) {
      toast({ title: "Please select both a Soul Pledge and a Tithe Pledge", variant: "destructive" });
      return;
    }
    if (!contact.name && !isAnonymous) {
      toast({ title: "Please enter your name or pledge anonymously", variant: "destructive" });
      return;
    }
    toast({ title: "Pledge Submitted!", description: "Thank you for your commitment." });
    setShowDialog(false);
    setSelectedSoul(null);
    setSelectedTithe(null);
    setContact({ name: "", email: "", phone: "", address: "" });
    setCard({ number: "", expiry: "", cvc: "", zip: "" });
  };

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 gap-2">
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>

        {/* ── Hero Bento ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="md:col-span-2">
            <Card className="relative overflow-hidden h-full bg-gradient-to-br from-primary/10 via-primary/5 to-background border-primary/20">
              <CardContent className="p-8 flex flex-col justify-center h-full min-h-[280px]">
                <Badge className="w-fit mb-4 bg-primary/10 text-primary border-primary/30">
                  <Sparkles className="h-3 w-3 mr-1" /> Community Pledge
                </Badge>
                <h1 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight">Pledge &amp; Sponsor</h1>
                <p className="text-muted-foreground max-w-lg mb-6 leading-relaxed">
                  Support Life Coordination through sponsorship and pledges. Join our global community of faithful supporters.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button size="lg" onClick={() => setShowDialog(true)} className="gap-2 shadow-lg">
                    <Plus className="h-5 w-5" /> Make a Pledge
                  </Button>
                  <Button size="lg" variant="outline" className="gap-2">
                    <BarChart3 className="h-5 w-5" /> View Impact
                  </Button>
                </div>
              </CardContent>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="h-full border-primary/20">
              <CardContent className="p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">Global Progress</h3>
                  <p className="text-sm text-muted-foreground mb-2">Be the first one's!</p>
                  <p className="text-xs text-muted-foreground mb-4">Launched: {launchDate} at {launchTime}</p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-primary">0</span>
                    <span className="text-muted-foreground">of 2.4B</span>
                  </div>
                  <Progress value={0} className="h-2.5" />
                  <p className="text-xs text-muted-foreground text-center">Be the first to pledge!</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
              <Card className="hover:shadow-md transition-shadow border-border/50">
                <CardContent className="p-5 text-center">
                  <stat.icon className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* ── Latest Pledgers ── */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold uppercase tracking-wide">Latest Pledger's</h2>
          <Badge variant="outline" className="gap-1"><TrendingUp className="h-3 w-3" /> Live</Badge>
        </div>
        {demoPledgers.length === 0 ? (
          <Card className="mb-8 border-dashed border-2 border-primary/20">
            <CardContent className="p-12 text-center">
              <HandHeart className="h-12 w-12 text-primary/30 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Be the First One's!</h3>
              <p className="text-muted-foreground mb-4">No pledges yet. Be among the first to make a commitment.</p>
              <Button onClick={() => setShowDialog(true)} className="gap-2"><Plus className="h-4 w-4" /> Make the First Pledge</Button>
            </CardContent>
          </Card>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {demoPledgers.map((pledger, i) => (
            <motion.div key={pledger.id} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
              <Card className="overflow-hidden hover:shadow-lg transition-all border-border/50 group">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 sm:grid-cols-2">
                    <div className="bg-accent/40 p-5 space-y-2.5 text-sm border-r border-border/30">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Name</p>
                          <p className={`font-medium ${pledger.isAnonymous ? "italic text-muted-foreground" : ""}`}>{pledger.isAnonymous ? "Anonymous" : pledger.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-2">
                        <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                        <span className="text-muted-foreground">{pledger.time}</span>
                        <span className="text-muted-foreground">·</span>
                        <CalendarDays className="h-4 w-4 text-muted-foreground shrink-0" />
                        <span className="text-muted-foreground">{pledger.date}</span>
                      </div>
                      <div className="flex items-center gap-2 ml-2">
                        <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                        <span className={pledger.isAnonymous ? "italic text-muted-foreground text-xs" : "text-muted-foreground"}>{pledger.isAnonymous ? "Section hidden" : pledger.address}</span>
                      </div>
                      <div className="flex items-center gap-2 ml-2">
                        <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                        <span className={pledger.isAnonymous ? "italic text-muted-foreground text-xs" : "text-muted-foreground"}>{pledger.isAnonymous ? "Section hidden" : pledger.phone}</span>
                      </div>
                    </div>
                    <div className="p-5 space-y-3 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Pledge Type</p>
                        <div className="flex flex-wrap gap-1.5">
                          {pledger.pledgeType.includes("Soul") && <Badge variant="default" className="text-xs">Soul Pledge</Badge>}
                          {pledger.pledgeType.includes("Tithe") && <Badge variant="secondary" className="text-xs">Tithe Pledge</Badge>}
                        </div>
                      </div>
                      <div><p className="text-xs text-muted-foreground mb-0.5">Soul Level</p><p className="font-medium">{pledger.soulLevel}</p></div>
                      <div><p className="text-xs text-muted-foreground mb-0.5">Amount</p><p className="font-semibold text-primary text-base">{pledger.amount}</p><p className="text-xs text-muted-foreground">{pledger.frequency}</p></div>
                      <p className="text-xs text-muted-foreground">Pledger {totalPledgers.toLocaleString()} of {(goalPledgers / 1e9).toFixed(1)}B+</p>
                    </div>
                  </div>
                  <div className="border-t border-border/50 px-5 py-2.5 flex justify-center bg-muted/30 group-hover:bg-muted/50 transition-colors">
                    <Button variant="ghost" size="sm" className="gap-2 font-semibold uppercase tracking-wide text-xs text-primary">
                      <BarChart3 className="h-3.5 w-3.5" /> View Stats
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        )}

        {/* ── CTA ── */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-background border-primary/20">
            <CardContent className="p-8 text-center">
              <HandHeart className="h-10 w-10 text-primary mx-auto mb-3" />
              <h3 className="text-xl font-bold mb-2">Ready to Make Your Pledge?</h3>
              <p className="text-muted-foreground mb-4 max-w-md mx-auto text-sm">Every pledge counts. Join the movement.</p>
              <Button size="lg" onClick={() => setShowDialog(true)} className="gap-2 shadow-lg"><Plus className="h-5 w-5" /> Pledge Now</Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* ══════════════════════════════════════════════
            PLEDGE LIGHTBOX — Left: selections, Right: payment
           ══════════════════════════════════════════════ */}
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
          <DialogContent className="max-w-4xl w-[95vw] max-h-[90vh] p-0 gap-0 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 h-full max-h-[90vh]">

              {/* ── LEFT: Pledge selections (scrollable) ── */}
              <ScrollArea className="h-[90vh] md:h-auto md:max-h-[90vh] border-r border-border/50">
                <div className="p-6 space-y-6">
                  <div>
                    <h2 className="text-xl font-bold flex items-center gap-2 mb-1">
                      <HandHeart className="h-5 w-5 text-primary" /> Choose Your Pledges
                    </h2>
                    <p className="text-sm text-muted-foreground">Select one from each category below.</p>
                  </div>

                  {/* Soul Pledge */}
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
                      <Heart className="h-4 w-4" /> Soul Pledge
                      {selectedSoul && <Check className="h-4 w-4 text-primary" />}
                    </h3>
                    <div className="space-y-2">
                      {soulPledgeOptions.map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => setSelectedSoul(opt.id)}
                          className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                            selectedSoul === opt.id
                              ? "border-primary bg-primary/5 shadow-sm"
                              : "border-border/50 hover:border-primary/30 hover:bg-accent/30"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg">{opt.emoji}</span>
                            <span className="font-semibold text-sm flex-1">{opt.name}</span>
                            {selectedSoul === opt.id && <Check className="h-4 w-4 text-primary shrink-0" />}
                          </div>
                          <p className="text-xs text-muted-foreground leading-relaxed pl-8">{opt.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Tithe Pledge */}
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-3 flex items-center gap-2">
                      <Target className="h-4 w-4" /> Tithe Pledge
                      {selectedTithe && <Check className="h-4 w-4 text-primary" />}
                    </h3>
                    <div className="space-y-2">
                      {tithePledgeOptions.map((opt) => (
                        <div key={opt.id}>
                          <button
                            onClick={() => setSelectedTithe(opt.id)}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                              selectedTithe === opt.id
                                ? "border-primary bg-primary/5 shadow-sm"
                                : "border-border/50 hover:border-primary/30 hover:bg-accent/30"
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-sm">{opt.name}</span>
                              <Badge variant={selectedTithe === opt.id ? "default" : "outline"} className="text-xs">
                                {opt.amount}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">{opt.description}</p>
                            {opt.afterSubmitStat && selectedTithe === opt.id && (
                              <p className="text-xs text-primary mt-2 font-medium">{opt.afterSubmitStat}</p>
                            )}
                          </button>
                          {/* Conditional inputs for selected tithe */}
                          {selectedTithe === opt.id && opt.hasInput && !opt.hasExtraInputs && (
                            <div className="mt-2 pl-4">
                              <Label className="text-xs">{opt.inputLabel}</Label>
                              <Input placeholder={opt.inputPlaceholder} value={titheCustom} onChange={(e) => setTitheCustom(e.target.value)} className="mt-1" />
                            </div>
                          )}
                          {selectedTithe === opt.id && opt.hasExtraInputs && (
                            <div className="mt-2 pl-4 space-y-2">
                              <div>
                                <Label className="text-xs">Hours Pledged</Label>
                                <Input placeholder="e.g. 100" value={codingHours} onChange={(e) => setCodingHours(e.target.value)} className="mt-1" />
                              </div>
                              <div>
                                <Label className="text-xs">Platform(s)</Label>
                                <Input placeholder="e.g. React, Node.js" value={codingPlatforms} onChange={(e) => setCodingPlatforms(e.target.value)} className="mt-1" />
                              </div>
                              <div>
                                <Label className="text-xs">Back-End</Label>
                                <Input placeholder="e.g. Supabase, Firebase" value={codingBackend} onChange={(e) => setCodingBackend(e.target.value)} className="mt-1" />
                              </div>
                              <div>
                                <Label className="text-xs">Other (Ex. Innovative for BOC)</Label>
                                <Input placeholder="Describe..." value={codingOther} onChange={(e) => setCodingOther(e.target.value)} className="mt-1" />
                              </div>
                            </div>
                          )}
                          {selectedTithe === opt.id && opt.hasTextarea && (
                            <div className="mt-2 pl-4">
                              <Label className="text-xs">{opt.textareaLabel}</Label>
                              <Textarea placeholder={opt.textareaPlaceholder} value={otherAssetDetails} onChange={(e) => setOtherAssetDetails(e.target.value)} className="mt-1" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pb-4" />
                </div>
              </ScrollArea>

              {/* ── RIGHT: Contact + Card info ── */}
              <ScrollArea className="h-[90vh] md:h-auto md:max-h-[90vh]">
                <div className="p-6 space-y-6">
                  {/* Selection summary */}
                  <div>
                    <h2 className="text-xl font-bold flex items-center gap-2 mb-3">
                      <CreditCard className="h-5 w-5 text-primary" /> Your Details
                    </h2>
                    {bothSelected ? (
                      <div className="flex gap-2 flex-wrap">
                        <Badge className="bg-primary/10 text-primary border-primary/30">
                          ✓ {soulPledgeOptions.find((o) => o.id === selectedSoul)?.name}
                        </Badge>
                        <Badge className="bg-primary/10 text-primary border-primary/30">
                          ✓ {tithePledgeOptions.find((o) => o.id === selectedTithe)?.name}
                        </Badge>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground italic">
                        ← Select one Soul Pledge and one Tithe Pledge first
                      </p>
                    )}
                  </div>

                  <Separator />

                  {/* Anonymous toggle */}
                  <div className="flex items-center justify-between p-3 rounded-lg border bg-accent/30">
                    <div className="flex items-center gap-2">
                      {isAnonymous ? <EyeOff className="h-4 w-4 text-muted-foreground" /> : <Eye className="h-4 w-4 text-muted-foreground" />}
                      <Label htmlFor="anon-toggle" className="text-sm">Pledge Anonymously</Label>
                    </div>
                    <Switch id="anon-toggle" checked={isAnonymous} onCheckedChange={setIsAnonymous} />
                  </div>

                  {/* Contact details */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <User className="h-4 w-4" /> Contact Information
                    </h3>
                    {!isAnonymous && (
                      <>
                        <div className="space-y-1.5">
                          <Label htmlFor="c-name" className="text-xs">Full Name</Label>
                          <Input id="c-name" placeholder="John Doe" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="c-email" className="text-xs">Email</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input id="c-email" placeholder="john@example.com" className="pl-9" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <Label htmlFor="c-phone" className="text-xs">Phone</Label>
                            <Input id="c-phone" placeholder="(555) 000-0000" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="c-addr" className="text-xs">City, State</Label>
                            <Input id="c-addr" placeholder="Atlanta, GA" value={contact.address} onChange={(e) => setContact({ ...contact, address: e.target.value })} />
                          </div>
                        </div>
                      </>
                    )}
                    {isAnonymous && (
                      <p className="text-sm text-muted-foreground italic p-3 bg-accent/30 rounded-lg">
                        Your identity will be hidden from the public pledger list.
                      </p>
                    )}
                  </div>

                  <Separator />

                  {/* Card information */}
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <CreditCard className="h-4 w-4" /> Payment Information
                    </h3>
                    <div className="space-y-1.5">
                      <Label htmlFor="card-num" className="text-xs">Card Number</Label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input id="card-num" placeholder="4242 4242 4242 4242" className="pl-9" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })} />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="card-exp" className="text-xs">Expiry</Label>
                        <Input id="card-exp" placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="card-cvc" className="text-xs">CVC</Label>
                        <Input id="card-cvc" placeholder="123" value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value })} />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="card-zip" className="text-xs">ZIP</Label>
                        <Input id="card-zip" placeholder="30301" value={card.zip} onChange={(e) => setCard({ ...card, zip: e.target.value })} />
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                      <Lock className="h-3 w-3" /> Secured with 256-bit encryption
                    </div>
                  </div>

                  <Separator />

                  {/* Submit */}
                  <div className="space-y-3 pb-4">
                    <Button
                      className="w-full gap-2 shadow-lg h-12 text-base"
                      size="lg"
                      disabled={!bothSelected}
                      onClick={handleSubmit}
                    >
                      <HandHeart className="h-5 w-5" />
                      {bothSelected ? "Submit Pledge" : "Select Both Pledges First"}
                    </Button>
                    <Button variant="ghost" className="w-full" onClick={() => setShowDialog(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </ScrollArea>

            </div>
          </DialogContent>
        </Dialog>
      </div>
      <DonorTestimonials
        testimonials={[
          {
            id: "1",
            name: "Sabrina Martinez",
            location: "Miami, FL",
            amount: 50,
            message: "Glad I pledged! This movement is exactly what the world needs. Being part of something this big feels incredible.",
            avatarUrl: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&q=80",
            profileUrl: "/social/sabrina-martinez",
            isAnonymous: false
          },
          {
            id: "2",
            name: "Anonymous Pledger",
            location: "Dallas, TX",
            amount: 100,
            message: "I pledged my soul and my tithe. This isn't just a platform — it's a covenant with God's people.",
            profileUrl: "#",
            isAnonymous: true
          },
          {
            id: "3",
            name: "Marcus Thompson",
            location: "Charlotte, NC",
            amount: 200,
            message: "Glad I pledged early! Being one of the first to stand for a God-centered network is an honor.",
            avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
            profileUrl: "/social/marcus-thompson",
            isAnonymous: false
          },
          {
            id: "4",
            name: "Anonymous Pledger",
            location: "Atlanta, GA",
            amount: 500,
            message: "No more Big Tech exploiting our faith. I'm all in. Pledged and proud.",
            profileUrl: "#",
            isAnonymous: true
          },
          {
            id: "5",
            name: "Grace Okafor",
            location: "Houston, TX",
            amount: 75,
            message: "Glad I pledged! My family is joining too. This is generational change.",
            avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
            profileUrl: "/social/grace-okafor",
            isAnonymous: false
          }
        ]}
        donationPageUrl="/pledge"
        interval={5000}
      />
    </PageLayout>
  );
}
