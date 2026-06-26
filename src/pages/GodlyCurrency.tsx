import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Coins, TrendingUp, Shield, Users, Heart, Sparkles, ArrowRightLeft, Lock } from "lucide-react";

export default function GodlyCurrency() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Godly Currency</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A faith-based digital currency system built on biblical principles of stewardship, generosity, and community
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-background rounded-full">
                <Coins className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Faith-Aligned Digital Economy</h2>
                <p className="text-lg text-muted-foreground">
                  Participate in a currency system that rewards generosity, service, and spiritual growth
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Earn Through Service</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Accumulate currency by serving others and engaging in faith-based activities
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Volunteer work rewards</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Ministry participation</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Community engagement</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Spiritual growth milestones</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Community Exchange</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Trade currency within the faith community for goods and services
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Marketplace transactions</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Professional services</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Event tickets & registrations</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Educational content access</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Generosity Multiplier</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Your currency grows when you give to others and support ministries
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Giving rewards program</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Ministry support bonuses</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Tithing incentives</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Charitable match programs</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Secure & Transparent</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Built on blockchain technology with complete accountability
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Blockchain verification</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Transparent transactions</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Encrypted wallets</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Fraud protection</span>
                </li>
              </ul>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <ArrowRightLeft className="h-10 w-10 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Convert & Exchange</h3>
              <p className="text-sm text-muted-foreground">
                Exchange Godly Currency for traditional currency or use within the platform ecosystem
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Sparkles className="h-10 w-10 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Premium Benefits</h3>
              <p className="text-sm text-muted-foreground">
                Use currency to unlock premium features, exclusive content, and special community events
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Lock className="h-10 w-10 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Savings & Investment</h3>
              <p className="text-sm text-muted-foreground">
                Save currency in faith-aligned investment vehicles with ethical returns
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Biblical Foundation</h3>
            <p className="text-muted-foreground mb-6">
              Godly Currency is built on timeless biblical principles that encourage generosity, stewardship, 
              and community support. Our system reflects core scriptural values:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-bold mb-2">Generosity (2 Corinthians 9:6-7)</h4>
                <p className="text-sm text-muted-foreground">
                  "Whoever sows sparingly will also reap sparingly, and whoever sows generously will also reap 
                  generously. Each of you should give what you have decided in your heart to give."
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Stewardship (1 Peter 4:10)</h4>
                <p className="text-sm text-muted-foreground">
                  "Each of you should use whatever gift you have received to serve others, as faithful stewards 
                  of God's grace in its various forms."
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Community Support (Acts 2:44-45)</h4>
                <p className="text-sm text-muted-foreground">
                  "All the believers were together and had everything in common. They sold property and possessions 
                  to give to anyone who had need."
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Fair Exchange (Leviticus 19:36)</h4>
                <p className="text-sm text-muted-foreground">
                  "Use honest scales and honest weights, an honest ephah and an honest hin. I am the LORD your God."
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2">
                <Coins className="h-5 w-5" />
                Get Started
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
