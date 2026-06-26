import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Landmark, CreditCard, Wallet, TrendingUp, Shield, Users, DollarSign, Lock } from "lucide-react";

export default function Banking() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Digital Banking</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Full-service banking designed for faith communities and ethical financial management
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-background rounded-full">
                <Landmark className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Banking Built on Trust</h2>
                <p className="text-lg text-muted-foreground">
                  Modern banking services with traditional values and personal service
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Wallet className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Personal Banking</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Everyday banking made simple with checking and savings accounts
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Free checking accounts</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>High-yield savings</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Money market accounts</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>CDs and time deposits</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <CreditCard className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Cards & Payments</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Convenient payment options for all your transactions
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Debit cards with rewards</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Credit card options</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Mobile wallet support</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Contactless payments</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Loans & Credit</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Competitive lending solutions for your financial needs
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Home mortgages</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Auto financing</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Personal loans</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Lines of credit</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Wealth Management</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Grow your wealth with faith-aligned investment strategies
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Investment accounts</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Retirement planning</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Estate planning</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Financial advisors</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Business Banking</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Comprehensive banking for ministries and organizations
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Business checking</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Merchant services</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Business loans</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Payroll services</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Lock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Online & Mobile</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Bank anytime, anywhere with our digital platforms
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>24/7 online banking</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Mobile app (iOS & Android)</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Mobile check deposit</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                  <span>Bill pay & transfers</span>
                </li>
              </ul>
            </Card>
          </div>

          <Card className="p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6">Why Bank With Us?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Shield className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">FDIC Insured</h4>
                  <p className="text-sm text-muted-foreground">
                    Your deposits are protected up to $250,000 by the FDIC for complete peace of mind
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Lock className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Advanced Security</h4>
                  <p className="text-sm text-muted-foreground">
                    Multi-factor authentication, encryption, and 24/7 fraud monitoring protect your accounts
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Personal Service</h4>
                  <p className="text-sm text-muted-foreground">
                    Local bankers who know your name and understand your financial goals
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <TrendingUp className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Competitive Rates</h4>
                  <p className="text-sm text-muted-foreground">
                    Better rates on savings accounts and loans compared to mega-banks
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Banking for Faith Communities</h3>
            <p className="text-muted-foreground mb-4">
              We understand the unique financial needs of faith-based organizations, ministries, and 
              individuals seeking to manage money according to biblical principles. Our banking services 
              combine modern technology with traditional values, offering the convenience you need with 
              the personal touch you deserve.
            </p>
            <p className="text-muted-foreground mb-6">
              From everyday checking to wealth management, we're committed to helping you be a faithful 
              steward of God's resources. Join a banking partner that sees beyond the transaction to the 
              person, and beyond profit to purpose. Experience banking that aligns with your values.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2">
                <Landmark className="h-5 w-5" />
                Open an Account
              </Button>
              <Button size="lg" variant="outline">
                Schedule Appointment
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
