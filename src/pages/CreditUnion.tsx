import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building, Heart, Users, TrendingUp, Shield, DollarSign, Percent, Landmark } from "lucide-react";

export default function CreditUnion() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Faith-Based Credit Union</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Member-owned financial services built on biblical principles and community values
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-background rounded-full">
                <Landmark className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Banking with Purpose</h2>
                <p className="text-lg text-muted-foreground">
                  Where members come first and profits serve the community
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <Building className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Checking & Savings</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Accounts designed to help you manage money wisely and grow your savings
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>No monthly fees for members</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Competitive interest rates on savings</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Free online and mobile banking</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>ATM fee reimbursement nationwide</span>
                </li>
              </ul>
            </Card>

            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <DollarSign className="h-8 w-8 text-primary" />
                <h3 className="text-2xl font-bold">Loans & Credit</h3>
              </div>
              <p className="text-muted-foreground mb-6">
                Fair lending with competitive rates to help you achieve your goals
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Home mortgages and refinancing</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Auto loans with low rates</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Personal loans for any need</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full mt-2" />
                  <span>Credit cards with rewards</span>
                </li>
              </ul>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Heart className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Member-Owned</h3>
              <p className="text-sm text-muted-foreground">
                Not-for-profit structure means profits go back to members
              </p>
            </Card>

            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">NCUA Insured</h3>
              <p className="text-sm text-muted-foreground">
                Federally insured up to $250,000 for your peace of mind
              </p>
            </Card>

            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Users className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Community Focus</h3>
              <p className="text-sm text-muted-foreground">
                Supporting local ministries and faith-based initiatives
              </p>
            </Card>
          </div>

          <Card className="p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6">Additional Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <TrendingUp className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Investment Services</h4>
                  <p className="text-sm text-muted-foreground">
                    Faith-aligned investment options including IRAs, mutual funds, and retirement planning
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Insurance Products</h4>
                  <p className="text-sm text-muted-foreground">
                    Life, health, auto, and home insurance through trusted partners
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Percent className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Business Banking</h4>
                  <p className="text-sm text-muted-foreground">
                    Commercial accounts, merchant services, and business loans for ministries
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Financial Counseling</h4>
                  <p className="text-sm text-muted-foreground">
                    Free financial education and one-on-one guidance based on biblical principles
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Why Choose a Faith-Based Credit Union?</h3>
            <p className="text-muted-foreground mb-4">
              Unlike traditional banks that prioritize profits for shareholders, our credit union is 
              owned by members—people like you. This means better rates, lower fees, and a genuine 
              commitment to your financial wellbeing. Every decision we make is guided by biblical 
              principles of stewardship, integrity, and service.
            </p>
            <p className="text-muted-foreground mb-6">
              We believe money is a tool for kingdom work, not an end in itself. When you bank with 
              us, you're supporting a financial institution that invests in faith-based initiatives, 
              supports local ministries, and helps members achieve financial freedom through wise 
              stewardship. Join a community where your financial success is our mission.
            </p>
            <Button size="lg" className="gap-2">
              <Users className="h-5 w-5" />
              Become a Member
            </Button>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
