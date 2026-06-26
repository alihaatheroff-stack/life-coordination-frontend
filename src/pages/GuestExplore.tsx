import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/hooks/useAuth";
import {
  communityApi,
  getGuestTrialsRemaining,
  normalizeCommunityPost,
} from "@/lib/api";
import { MessageSquarePlus, UserPlus } from "lucide-react";

const WLB_KEYS = [
  "spirit",
  "soul",
  "body",
  "career",
  "finance",
  "family",
  "relatives",
  "acquaintances",
  "advocate",
  "environment",
] as const;

const DOCTRINES = [
  "Non-Denominational",
  "Apostolic",
  "Baptist",
  "Catholic",
  "Methodist",
  "Other",
];

export default function GuestExplore() {
  const navigate = useNavigate();
  const { isGuest } = useAuth();
  const trialsRemaining = getGuestTrialsRemaining();

  const [wlb, setWlb] = useState<Record<string, boolean>>(
    Object.fromEntries(WLB_KEYS.map((k) => [k, false]))
  );
  const [doctrine, setDoctrine] = useState("all");
  const [maturity, setMaturity] = useState("all");
  const [stories, setStories] = useState<
    ReturnType<typeof normalizeCommunityPost>[]
  >([]);
  const [loading, setLoading] = useState(true);

  const loadStories = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await communityApi.getFeed({ take: 50 });
      let items = (data?.items ?? data ?? []) as Record<string, unknown>[];

      if (doctrine !== "all") {
        items = items.filter((item) => item.doctrine === doctrine);
      }

      if (maturity !== "all") {
        items = items.filter((item) => {
          const level = item.maturityLevel ?? item.maturity_level;
          return level != null && String(level) === maturity;
        });
      }

      setStories(items.map(normalizeCommunityPost));
    } catch {
      setStories([]);
    } finally {
      setLoading(false);
    }
  }, [doctrine, maturity]);

  useEffect(() => {
    void loadStories();
  }, [loadStories]);

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Guest Explore</h1>
            <p className="text-muted-foreground text-sm">
              Anonymous browsing — preferences are not saved.
            </p>
          </div>
          <Button onClick={() => navigate("/register")}>
            <UserPlus className="w-4 h-4 mr-2" />
            Register free
          </Button>
        </div>

        {trialsRemaining === 0 && (
          <Alert>
            <AlertDescription>
              This is your 2nd free session this week. Ready to make it
              permanent?
            </AlertDescription>
          </Alert>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              Work-Life Balance priorities
            </CardTitle>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-4">
            {WLB_KEYS.map((key) => (
              <div key={key} className="flex items-center justify-between">
                <Label className="capitalize">{key}</Label>
                <Switch
                  checked={wlb[key]}
                  onCheckedChange={(v) =>
                    setWlb((prev) => ({ ...prev, [key]: v }))
                  }
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-4">
          <Select value={doctrine} onValueChange={setDoctrine}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Doctrine" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All doctrines</SelectItem>
              {DOCTRINES.map((d) => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={maturity} onValueChange={setMaturity}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Maturity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All levels</SelectItem>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                <SelectItem key={n} value={String(n)}>
                  Level {n}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Anonymous testimonies</CardTitle>
            <Tooltip>
              <TooltipTrigger asChild>
                <span>
                  <Button variant="outline" size="sm" disabled>
                    <MessageSquarePlus className="w-4 h-4 mr-2" />
                    Respond
                  </Button>
                </span>
              </TooltipTrigger>
              <TooltipContent>Register to respond</TooltipContent>
            </Tooltip>
          </CardHeader>
          <CardContent className="space-y-3">
            {loading && (
              <p className="text-muted-foreground">Loading...</p>
            )}
            {!loading && stories.length === 0 && (
              <p className="text-muted-foreground">No stories found.</p>
            )}
            {stories.map((story) => (
              <div key={story.id} className="rounded-lg border p-4 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium">{story.title || "Untitled"}</p>
                  {story.is_anonymous && (
                    <Badge variant="secondary">Anonymous</Badge>
                  )}
                  {story.doctrine && (
                    <Badge variant="outline">{story.doctrine}</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {story.content}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>

        {isGuest && trialsRemaining !== null && (
          <p className="text-center text-sm text-muted-foreground">
            {trialsRemaining} free session(s) remaining this week
          </p>
        )}
      </div>
    </PageLayout>
  );
}
