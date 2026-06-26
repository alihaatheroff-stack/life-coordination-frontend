import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, Shield, Zap, Globe, DollarSign, CheckCircle, Lock, Users } from "lucide-react";

export default function PaymentGateway() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Payment Gateway</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Secure, fast, and reliable payment processing for your ministry and business
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-background rounded-full">
                <CreditCard className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Enterprise Payment Solutions</h2>
                <p className="text-lg text-muted-foreground">
                  Accept payments from anyone, anywhere, with complete security
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-6">Payment Methods</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <CreditCard className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">Credit & Debit Cards</p>
                    <p className="text-xs text-muted-foreground">Visa, Mastercard, Amex, Discover</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <DollarSign className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">ACH / Bank Transfers</p>
                    <p className="text-xs text-muted-foreground">Direct bank account payments</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <Globe className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">Digital Wallets</p>
                    <p className="text-xs text-muted-foreground">Apple Pay, Google Pay, PayPal</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <CreditCard className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">Cryptocurrency</p>
                    <p className="text-xs text-muted-foreground">Bitcoin, Ethereum, and more</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-6">Key Features</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">Instant Settlement</p>
                    <p className="text-sm text-muted-foreground">Receive funds in 1-2 business days</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">Fraud Detection</p>
                    <p className="text-sm text-muted-foreground">AI-powered security monitoring</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">Recurring Billing</p>
                    <p className="text-sm text-muted-foreground">Automated subscription management</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold">Multi-Currency</p>
                    <p className="text-sm text-muted-foreground">Accept payments in 135+ currencies</p>
                  </div>
                </li>
              </ul>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">PCI Compliant</h3>
              <p className="text-sm text-muted-foreground">
                Level 1 PCI DSS certified for maximum security
              </p>
            </Card>

            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Zap className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">99.99% Uptime</h3>
              <p className="text-sm text-muted-foreground">
                Reliable payment processing you can count on
              </p>
            </Card>

            <Card className="p-6 text-center border-2 border-primary/20">
              <div className="flex justify-center mb-4">
                <Users className="h-12 w-12 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">
                Expert support whenever you need assistance
              </p>
            </Card>
          </div>

          <Card className="p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6">Integration Options</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-3 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Hosted Payment Page
                </h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Quick setup with our secure, customizable checkout page
                </p>
                <ul className="space-y-1 text-sm">
                  <li>• No coding required</li>
                  <li>• Mobile-optimized</li>
                  <li>• Custom branding</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-3 flex items-center gap-2">
                  <Lock className="h-5 w-5 text-primary" />
                  API Integration
                </h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Full control with our developer-friendly REST API
                </p>
                <ul className="space-y-1 text-sm">
                  <li>• Complete customization</li>
                  <li>• SDKs available</li>
                  <li>• Comprehensive docs</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-3 flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  Payment Links
                </h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Share payment links via email, text, or social media
                </p>
                <ul className="space-y-1 text-sm">
                  <li>• No website needed</li>
                  <li>• Track performance</li>
                  <li>• One-time or recurring</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-3 flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Platform Plugins
                </h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Easy integration with popular platforms
                </p>
                <ul className="space-y-1 text-sm">
                  <li>• WordPress, Shopify</li>
                  <li>• WooCommerce, Magento</li>
                  <li>• And many more</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">Enterprise-Grade Payment Processing</h3>
            <p className="text-muted-foreground mb-4">
              Our payment gateway is built for organizations that need reliable, secure, and fast 
              payment processing. Whether you're accepting donations, selling products, or managing 
              subscriptions, we provide the tools and support you need to succeed.
            </p>
            <p className="text-muted-foreground mb-6">
              With competitive rates, transparent pricing, and no hidden fees, you can focus on 
              growing your ministry or business while we handle the complexity of payment processing. 
              Join thousands of organizations that trust our platform for their payment needs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2">
                <CreditCard className="h-5 w-5" />
                Get Started
              </Button>
              <Button size="lg" variant="outline">
                View Pricing
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
