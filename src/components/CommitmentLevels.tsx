import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  DollarSign,
  Sparkles,
  Compass,
  Church,
  Flame,
  Shield,
  Megaphone,
  Users,
  Globe,
  Crown,
  Cross,
  LucideIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

interface CommitmentLevel {
  level: number;
  title: string;
  icon: LucideIcon;
  description: string | null;
  scripture: string | null;
}

interface CommitmentLevelsProps {
  onGetStarted?: () => void;
}

const commitmentLevels: CommitmentLevel[] = [
  {
    level: 1,
    title: "TITHE PLEDGE FOR CLEAN ENVIRONMENT",
    icon: DollarSign,
    description: null,
    scripture: null,
  },
  {
    level: 2,
    title: "THE DETOX",
    icon: Sparkles,
    description:
      "I commit to purifying my digital and physical life, removing all content and influences that dishonor God.",
    scripture: "Matthew 6:22-23, Matthew 13:15",
  },
  {
    level: 3,
    title: "EXPLORE JESUS",
    icon: Compass,
    description: "I will take explore journey of JN.",
    scripture: null,
  },
  {
    level: 4,
    title: "THE FOUNDATION",
    icon: Church,
    description:
      "I declare Jesus Christ as my Lord and Savior. I repent of my sins and am ready to be baptized.",
    scripture: null,
  },
  {
    level: 5,
    title: "THE DELIVERANCE",
    icon: Flame,
    description:
      "I receive and walk in the full freedom of Christ, breaking every chain and stronghold in my life.",
    scripture: null,
  },
  {
    level: 6,
    title: "THE WARRIOR",
    icon: Shield,
    description:
      "My prayer life becomes the engine of this revolution. I am committed to powerful, consistent prayer and intercession.",
    scripture: null,
  },
  {
    level: 7,
    title: "THE EVANGELIST",
    icon: Megaphone,
    description:
      "I will boldly share my testimony and the Gospel of Jesus Christ, leading others to salvation.",
    scripture: null,
  },
  {
    level: 8,
    title: "THE BUILDER",
    icon: Users,
    description:
      "I will actively build and serve in a spiritual community, sharing my life, gifts, and resources with fellow believers.",
    scripture: null,
  },
  {
    level: 9,
    title: "THE INFLUENCER",
    icon: Globe,
    description:
      "I will work to transform culture by creating and supporting God-honoring businesses, media, and art.",
    scripture: null,
  },
  {
    level: 10,
    title: "THE ULTIMATE SURRENDER",
    icon: Cross,
    description:
      "I surrender all. My life, my possessions, and my deepest relationships are secondary to my total devotion to Christ and His Kingdom. I am a full-time soldier in God's army.",
    scripture: null,
  },
];

// Helper function to get image URL for each commitment level
const getCommitmentImage = (title: string): string => {
  const imageMap: { [key: string]: string } = {
    "TITHE PLEDGE FOR CLEAN ENVIRONMENT":
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2000&auto=format&fit=crop",
    "THE DETOX":
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2000&auto=format&fit=crop",
    "EXPLORE JESUS":
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2000&auto=format&fit=crop",
    "THE FOUNDATION":
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2000&auto=format&fit=crop",
    "THE DELIVERANCE":
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2000&auto=format&fit=crop",
    "THE WARRIOR":
      "https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=2000&auto=format&fit=crop",
    "THE EVANGELIST":
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2000&auto=format&fit=crop",
    "THE BUILDER":
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop",
    "THE INFLUENCER":
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop",
    "THE LEADER":
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000&auto=format&fit=crop",
    "THE ULTIMATE SURRENDER":
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2000&auto=format&fit=crop",
  };
  return imageMap[title] || "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2000&auto=format&fit=crop";
};

// Create content component for each card
const CommitmentContent = ({
  commitment,
}: {
  commitment: CommitmentLevel;
}) => {
  const IconComponent = commitment.icon;
  return (
    <div className="space-y-3">
      {/* Icon with Level */}
      <div className="flex items-center justify-start gap-3 mb-3">
        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/30">
          <IconComponent className="w-6 h-6 md:w-7 md:h-7 text-white" />
        </div>
        <div className="flex items-center">
          <span className="text-white/90 text-sm md:text-base font-semibold">
            Level {commitment.level}
          </span>
        </div>
      </div>
      
      {/* Description */}
      {commitment.description && (
        <p className="text-white/90 text-sm md:text-base leading-relaxed">
          {commitment.description}
        </p>
      )}
      
      {/* Scripture */}
      {commitment.scripture && (
        <p className="text-xs md:text-sm italic text-white/70 mt-3 pt-3 border-t border-white/20">
          {commitment.scripture}
        </p>
      )}
    </div>
  );
};

export const CommitmentLevels = ({ onGetStarted }: CommitmentLevelsProps) => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (onGetStarted) {
      onGetStarted();
    } else {
      navigate("/auth");
    }
  };

  // Transform commitment levels into carousel data format
  const carouselData = commitmentLevels.map((commitment) => ({
    category: "Commitment Level",
    title: commitment.title,
    src: getCommitmentImage(commitment.title),
    content: <CommitmentContent commitment={commitment} />,
  }));

  const cards = carouselData.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-0">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              The Journey of Commitment
            </h2>
            <p className="text-muted-foreground text-lg">
              A progressive path of spiritual growth and dedication
            </p>
          </div>

          {/* Apple Cards Carousel */}
          <div className="w-full h-full">
            <Carousel items={cards} />
          </div>

          {/* CTA Button */}
          <div className="mt-12 md:mt-16 text-center">
            <Button
              size="lg"
              onClick={handleGetStarted}
              className="bg-[#30288a] hover:bg-[#4938b8] text-white px-8 py-6 text-lg"
            >
              Begin Your Journey
              <ChevronRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
