import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Smartphone, CreditCard, Shield, Zap, TrendingUp, Lock, Wallet, BarChart } from "lucide-react";

export default function FinTech() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">FinTech Solutions</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Modern financial technology for faith-based organizations and communities
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-background rounded-full">
                <Smartphone className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Faith-Centered Financial Technology</h2>
                <p className="text-lg text-muted-foreground">
                  Advanced financial tools built on biblical principles of stewardship
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <CreditCard className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Digital Payments</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Accept payments seamlessly with modern payment processing
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Instant transfers</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Low transaction fees</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Multiple payment methods</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Wallet className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Digital Wallet</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Secure digital wallet for managing finances on the go
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Contactless payments</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Budget tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Spending insights</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Fraud Protection</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Advanced security to protect your financial data
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Real-time monitoring</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Biometric authentication</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Instant alerts</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Investment Tools</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Faith-aligned investment options and portfolio management
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Ethical investments</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Automated portfolios</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Goal-based savings</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <BarChart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Financial Analytics</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Insights and reporting for informed financial decisions
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Spending analysis</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Custom reports</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Tax preparation</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Instant Transfers</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Send and receive money instantly within the community
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Peer-to-peer transfers</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Split bills</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Request payments</span>
                </li>
              </ul>
            </Card>
          </div>

          <Card className="p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6">Why Our FinTech Platform?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Lock className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Bank-Level Security</h4>
                  <p className="text-sm text-muted-foreground">
                    Military-grade encryption and security protocols protect your financial data
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Faith-Based Ethics</h4>
                  <p className="text-sm text-muted-foreground">
                    Financial tools designed around biblical stewardship principles
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Zap className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Lightning Fast</h4>
                  <p className="text-sm text-muted-foreground">
                    Instant transactions and real-time updates for all your financial activities
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <BarChart className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Smart Insights</h4>
                  <p className="text-sm text-muted-foreground">
                    AI-powered financial insights help you make wise stewardship decisions
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Technology for Kingdom Work</h3>
            <p className="text-muted-foreground mb-4">
              Our FinTech platform brings modern financial technology together with biblical principles 
              of faithful stewardship. We believe technology should make it easier to manage God's 
              resources wisely, give generously, and support kingdom work.
            </p>
            <p className="text-muted-foreground mb-6">
              From digital giving and automated tithes to faith-aligned investments and community 
              lending, every feature is designed to honor God and serve His people. Experience the 
              future of Christian financial technology—secure, ethical, and purpose-driven.
            </p>
            <Button size="lg" className="gap-2">
              <Smartphone className="h-5 w-5" />
              Get Started with FinTech
            </Button>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
