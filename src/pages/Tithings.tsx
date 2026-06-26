import { PageLayout } from "@/components/layout/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, DollarSign, Calendar, TrendingUp, Users, Shield } from "lucide-react";
import { useState } from "react";

export default function Tithings() {
  const [amount, setAmount] = useState("");
  const [frequency, setFrequency] = useState("monthly");

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Tithings</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Honor God with your first fruits through faithful and consistent giving
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-background rounded-full">
                <Heart className="h-12 w-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Faithful Stewardship</h2>
                <p className="text-lg text-muted-foreground">
                  "Bring the whole tithe into the storehouse" - Malachi 3:10
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-6">Set Up Your Tithe</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Tithe Amount</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="number"
                      placeholder="100.00"
                      className="pl-10"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Traditional tithe is 10% of income</p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Frequency</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["weekly", "monthly", "yearly"].map((freq) => (
                      <Button
                        key={freq}
                        variant={frequency === freq ? "default" : "outline"}
                        onClick={() => setFrequency(freq)}
                        className="capitalize"
                      >
                        {freq}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Ministry Designation</label>
                  <select className="w-full p-2 border rounded-md bg-background">
                    <option>General Fund</option>
                    <option>Missions</option>
                    <option>Building Fund</option>
                    <option>Benevolence</option>
                    <option>Youth Ministry</option>
                  </select>
                </div>

                <Button size="lg" className="w-full gap-2">
                  <Calendar className="h-5 w-5" />
                  Schedule Recurring Tithe
                </Button>
              </div>
            </Card>

            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-6">Giving History</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-semibold">Total This Year</p>
                    <p className="text-2xl font-bold text-primary">$1,200.00</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">Recent Tithes</h4>
                  {[
                    { date: "Dec 1, 2024", amount: "$100.00" },
                    { date: "Nov 1, 2024", amount: "$100.00" },
                    { date: "Oct 1, 2024", amount: "$100.00" },
                  ].map((tithe, i) => (
                    <div key={i} className="flex justify-between p-3 bg-muted/30 rounded">
                      <span className="text-sm">{tithe.date}</span>
                      <span className="font-semibold">{tithe.amount}</span>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full">View Full History</Button>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <Shield className="h-10 w-10 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Secure Giving</h3>
              <p className="text-sm text-muted-foreground">
                Bank-level encryption protects your donations
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Community Impact</h3>
              <p className="text-sm text-muted-foreground">
                See how your tithes support ministry and missions
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <Calendar className="h-10 w-10 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Automatic Giving</h3>
              <p className="text-sm text-muted-foreground">
                Set it and forget it with scheduled donations
              </p>
            </Card>
          </div>

          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-2xl font-bold mb-4">The Biblical Foundation of Tithing</h3>
            <p className="text-muted-foreground mb-4">
              Tithing is a biblical practice of giving the first 10% of your income to God's work. 
              It's an act of worship, faith, and obedience that acknowledges God as the source of 
              all blessings. When we tithe faithfully, we participate in God's work of building 
              His kingdom and caring for His people.
            </p>
            <p className="text-muted-foreground">
              "Each of you should give what you have decided in your heart to give, not reluctantly 
              or under compulsion, for God loves a cheerful giver." - 2 Corinthians 9:7
            </p>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
