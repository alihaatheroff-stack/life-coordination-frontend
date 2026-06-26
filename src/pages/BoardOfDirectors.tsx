import { motion } from "framer-motion";
import { Users, Shield, Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

const BoardOfDirectors = () => {
  const transitionConfig = {
    type: "spring" as const,
    stiffness: 100,
    damping: 15
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitionConfig}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-primary/10 rounded-full">
              <Users className="w-12 h-12 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Board of Directors
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Leadership and Governance of the Jesus Network
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...transitionConfig, delay: 0.1 }}
          className="space-y-8"
        >
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-start gap-4 mb-6">
              <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-semibold mb-4">Our Governance Structure</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Jesus Network is guided by a Board of Directors committed to stewarding this platform with wisdom, integrity, and faith-centered leadership.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our board ensures that every decision aligns with our mission to create a God-centered digital sanctuary where believers can grow spiritually, connect meaningfully, and coordinate their lives with divine purpose.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50">
            <div className="flex items-start gap-4 mb-6">
              <Heart className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-semibold mb-4">Our Commitment</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-foreground">Faith-First Leadership:</strong> Every decision is filtered through biblical principles and prayer, ensuring God's guidance in our platform's evolution.
                  </p>
                  <p>
                    <strong className="text-foreground">Transparent Stewardship:</strong> We manage resources with accountability and transparency, recognizing our role as stewards of this ministry.
                  </p>
                  <p>
                    <strong className="text-foreground">Community Focus:</strong> The board prioritizes the needs and spiritual growth of our community members above all else.
                  </p>
                  <p>
                    <strong className="text-foreground">Innovation with Purpose:</strong> We embrace technology and innovation while keeping Christ at the center of everything we build.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50">
            <h2 className="text-2xl font-semibold mb-4">Board Responsibilities</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Setting strategic direction aligned with our faith-centered mission</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Ensuring financial sustainability and responsible resource management</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Protecting user privacy and maintaining platform security</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Fostering partnerships with churches, ministries, and faith-based organizations</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Upholding biblical values in all platform policies and features</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary mt-1">•</span>
                <span>Supporting the founder's vision of maintaining discreet, humble leadership</span>
              </li>
            </ul>
          </Card>

          <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50 text-center">
            <p className="text-muted-foreground italic leading-relaxed">
              "For where two or three gather in my name, there am I with them." - Matthew 18:20
            </p>
            <p className="text-muted-foreground mt-6">
              Our board gathers in His name, seeking His wisdom in all things.
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default BoardOfDirectors;
