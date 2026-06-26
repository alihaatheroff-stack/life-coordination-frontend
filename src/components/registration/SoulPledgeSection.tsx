import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { FieldTooltip } from "@/components/ui/field-tooltip";

interface SoulPledgeSectionProps {
  sectionNumber: string;
}

const SOUL_LEVELS = [
  {
    level: 1,
    emoji: "🧹",
    title: "THE DETOX",
    subtitle: "TITHE PLEDGE FOR CLEAN ENVIRONMENT",
    desc: "When the alternative feature or platform, any environment, at www.LifeCoordination.com, become's available I will join the environment toward purifying my digital and physical life, removing content and influences that don't honor God.",
    verse: "Matthew 6:22-23, Matthew 13:15",
  },
  {
    level: 2,
    emoji: "🔍",
    title: "EXPLORE JESUS",
    subtitle: "",
    desc: "I will take explore journey of JN.",
    verse: "",
  },
  {
    level: 3,
    emoji: "✝️",
    title: "THE FOUNDATION",
    subtitle: "",
    desc: "I declare Jesus Christ as my Lord and Savior. I repent of my sins and am ready to be baptized.",
    verse: "",
  },
  {
    level: 4,
    emoji: "🔥",
    title: "THE DELIVERANCE",
    subtitle: "",
    desc: "I receive and walk in the full freedom of Christ, breaking every chain and stronghold in my life.",
    verse: "",
  },
  {
    level: 5,
    emoji: "🙏",
    title: "THE WARRIOR",
    subtitle: "",
    desc: "My prayer life becomes the engine of this revolution. I am committed to powerful, consistent prayer and intercession.",
    verse: "",
  },
  {
    level: 6,
    emoji: "📢",
    title: "THE EVANGELIST",
    subtitle: "",
    desc: "I will boldly share my testimony and the Gospel of Jesus Christ, leading others to salvation.",
    verse: "",
  },
  {
    level: 7,
    emoji: "🤝",
    title: "THE BUILDER",
    subtitle: "",
    desc: "I will actively build and serve in a spiritual community, sharing my life, gifts, and resources with fellow believers.",
    verse: "",
  },
  {
    level: 8,
    emoji: "🌎",
    title: "THE INFLUENCER",
    subtitle: "",
    desc: "I will work to transform culture by creating and supporting God-honoring businesses, media, and art.",
    verse: "",
  },
  {
    level: 9,
    emoji: "👑",
    title: "THE LEADER",
    subtitle: "",
    desc: "I accept the call to disciple others and provide godly leadership within the body of Christ.",
    verse: "",
  },
  {
    level: 10,
    emoji: "⚔️",
    title: "THE ULTIMATE SURRENDER",
    subtitle: "",
    desc: "I surrender all. My life, my possessions, and my deepest relationships are secondary to my total devotion to Christ and His Kingdom. I am a full-time soldier in God's army.",
    verse: "",
  },
];

const SoulPledgeSection = ({ sectionNumber }: SoulPledgeSectionProps) => {
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);

  const handleSelect = (level: number) => {
    setSelectedLevel(level === selectedLevel ? null : level);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between w-full">
          <span className="flex items-center gap-2">✅ {sectionNumber}. Soul Pledge</span>
          <FieldTooltip text="Your soul pledge represents your spiritual commitment level — from purifying your environment to full surrender." faqLink="soul-pledge" />
        </CardTitle>
        <CardDescription>
          Select your soul pledge level — choose one
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {SOUL_LEVELS.map((sl) => {
          const isSelected = selectedLevel === sl.level;
          return (
            <div
              key={sl.level}
              className={`rounded-lg border p-3 transition-all cursor-pointer ${
                isSelected
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:border-muted-foreground/40"
              }`}
              onClick={() => handleSelect(sl.level)}
            >
              <div className="flex items-start gap-2.5">
                <Checkbox
                  id={`soul-${sl.level}`}
                  className="mt-0.5 rounded-none border-2 border-foreground bg-background data-[state=checked]:bg-background data-[state=checked]:text-foreground"
                  checked={isSelected}
                  onCheckedChange={() => handleSelect(sl.level)}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-base">{sl.emoji}</span>
                    <span className="font-bold text-sm">
                      Level {sl.level}. {sl.title}
                    </span>
                    {sl.subtitle && (
                      <span className="text-[10px] uppercase text-muted-foreground font-medium tracking-wide">
                        ; {sl.subtitle}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    {sl.desc}
                  </p>
                  {sl.verse && (
                    <p className="text-[10px] text-primary/70 mt-0.5 italic">
                      {sl.verse}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        <p className="text-xs text-muted-foreground italic pt-2 border-t">
          ... More Level's: + Who knows what God will accomplish through a life fully surrendered to Him?
        </p>
      </CardContent>
    </Card>
  );
};

export default SoulPledgeSection;
