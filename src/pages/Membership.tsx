import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Crown, Users, Sparkles, Check, Zap, Shield } from "lucide-react";

export default function Membership() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Membership Tiers</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the membership level that best supports your spiritual journey and community engagement
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="p-8 hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Basic</h3>
                  <p className="text-sm text-muted-foreground">Essential Access</p>
                </div>
              </div>
              <div className="mb-6">
                <p className="text-4xl font-bold">Free</p>
                <p className="text-sm text-muted-foreground">Forever</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Access to daily devotionals</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Community forums</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Basic Bible study tools</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Monthly newsletter</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Profile creation</span>
                </li>
              </ul>
              <Button className="w-full" variant="outline">
                Get Started
              </Button>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-all border-primary border-2 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Plus</h3>
                  <p className="text-sm text-muted-foreground">Enhanced Features</p>
                </div>
              </div>
              <div className="mb-6">
                <p className="text-4xl font-bold">$9.99</p>
                <p className="text-sm text-muted-foreground">Per month</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Everything in Basic</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Advanced Bible study resources</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Priority event registration</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">AI-powered life coaching</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Accountability partner matching</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Ad-free experience</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Exclusive content library</span>
                </li>
              </ul>
              <Button className="w-full">
                Upgrade to Plus
              </Button>
            </Card>

            <Card className="p-8 hover:shadow-lg transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Crown className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Premium</h3>
                  <p className="text-sm text-muted-foreground">Complete Access</p>
                </div>
              </div>
              <div className="mb-6">
                <p className="text-4xl font-bold">$19.99</p>
                <p className="text-sm text-muted-foreground">Per month</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Everything in Plus</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">1-on-1 spiritual coaching sessions</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Private mastermind groups</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Unlimited video conferencing</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Early access to new features</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Premium badge & recognition</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Direct support channel</span>
                </li>
              </ul>
              <Button className="w-full">
                Upgrade to Premium
              </Button>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">Instant Activation</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Start enjoying your membership benefits immediately after sign-up with no waiting period
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">Cancel Anytime</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                No long-term commitment required. Cancel your membership anytime with no fees or penalties
              </p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Users className="h-8 w-8 text-primary" />
                <h3 className="text-xl font-bold">Community Access</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Join thousands of believers on their journey, connecting through faith-based community features
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Frequently Asked Questions</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-bold mb-2">Can I switch membership tiers?</h4>
                <p className="text-sm text-muted-foreground">
                  Yes! You can upgrade or downgrade your membership at any time. Changes take effect immediately 
                  when upgrading, or at the end of your billing cycle when downgrading.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">What payment methods do you accept?</h4>
                <p className="text-sm text-muted-foreground">
                  We accept all major credit cards, PayPal, and ACH bank transfers for monthly memberships.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Is there a discount for annual memberships?</h4>
                <p className="text-sm text-muted-foreground">
                  Yes! Save 20% when you choose annual billing. Contact our support team for information about 
                  annual membership pricing.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Do you offer group or family plans?</h4>
                <p className="text-sm text-muted-foreground">
                  Absolutely! We have special pricing for families, church groups, and organizations. Contact 
                  us for custom group membership options.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
