import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Star, Zap } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { useGamification } from "@/hooks/useGamification";

export default function Gamification() {
  const {
    userLevel,
    badges,
    earnedBadges,
    loading,
    xpToNextLevel,
    xpProgress,
  } = useGamification();

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common": return "bg-gray-500";
      case "rare": return "bg-blue-500";
      case "epic": return "bg-purple-500";
      case "legendary": return "bg-yellow-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <PageLayout>
      <div className="container max-w-6xl mx-auto px-4 py-8 space-y-6">
        <h1 className="text-3xl font-bold">Your Progress</h1>

        {loading ? (
          <div className="text-center py-12">Loading your achievements...</div>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                    <Star className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-2xl">Level {userLevel?.level || 1}</h3>
                    <Progress value={xpProgress} className="mt-2" />
                    <p className="text-sm text-muted-foreground mt-1">
                      {userLevel?.experience_points || 0} / {xpToNextLevel(userLevel?.level || 1)} XP
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <Trophy className="w-8 h-8 text-yellow-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-2xl">{earnedBadges.length}</h3>
                    <p className="text-sm text-muted-foreground">Badges Earned</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-2xl">{userLevel?.streak_days || 0}</h3>
                    <p className="text-sm text-muted-foreground">Day Streak</p>
                  </div>
                </div>
              </Card>
            </div>

            <Tabs defaultValue="earned">
              <TabsList>
                <TabsTrigger value="earned">Earned Badges</TabsTrigger>
                <TabsTrigger value="available">Available Badges</TabsTrigger>
              </TabsList>

              <TabsContent value="earned" className="mt-6">
                {earnedBadges.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    No badges earned yet. Keep engaging to earn your first badge!
                  </div>
                ) : (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {earnedBadges.map(badge => (
                      <Card key={badge.id} className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="text-4xl">{badge.icon}</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{badge.name}</h3>
                              <Badge className={getRarityColor(badge.rarity)}>
                                {badge.rarity}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              {badge.description}
                            </p>
                            {badge.earned_at && (
                              <p className="text-xs text-muted-foreground mt-2">
                                Earned {new Date(badge.earned_at).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="available" className="mt-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {badges
                    .filter(badge => !earnedBadges.some(eb => eb.id === badge.id))
                    .map(badge => (
                      <Card key={badge.id} className="p-4 opacity-60">
                        <div className="flex items-start gap-4">
                          <div className="text-4xl grayscale">{badge.icon}</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold">{badge.name}</h3>
                              <Badge className={getRarityColor(badge.rarity)}>
                                {badge.rarity}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              {badge.description}
                            </p>
                          </div>
                        </div>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </PageLayout>
  );
}
