import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ArrowRight, Gift, CalendarHeart } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { useDonation } from "@/hooks/useDonation";

const Donation = () => {
  const { selectedOption, setSelectedOption, isLoading, handleContinue } = useDonation();

  return (
    <MainLayout>
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-lg text-center">
          <CardHeader className="pb-4">
            <Badge variant="outline" className="mx-auto mb-4 text-amber-600 border-amber-600 bg-amber-50">
              🚧 UNDER CONSTRUCTION 🚧
            </Badge>
            <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Support the Life Coordination Network</CardTitle>
            <CardDescription className="text-base mt-2">
              Your contribution makes a difference.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground">
              Your support enables us to build these tools for 2.4 Billion Christians. 
              Help us achieve economic sovereignty and complete the development of this platform.
            </p>
            
            {/* Donation Options */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setSelectedOption("one-time")}
                className={`p-4 rounded-lg border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                  selectedOption === "one-time"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <Gift className={`h-6 w-6 ${selectedOption === "one-time" ? "text-primary" : "text-muted-foreground"}`} />
                <span className={`font-medium ${selectedOption === "one-time" ? "text-primary" : "text-foreground"}`}>
                  One-Time Gift
                </span>
              </button>
              
              <button
                onClick={() => setSelectedOption("monthly")}
                className={`p-4 rounded-lg border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                  selectedOption === "monthly"
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <CalendarHeart className={`h-6 w-6 ${selectedOption === "monthly" ? "text-primary" : "text-muted-foreground"}`} />
                <span className={`font-medium ${selectedOption === "monthly" ? "text-primary" : "text-foreground"}`}>
                  Monthly Support
                </span>
              </button>
            </div>
            
            <Button 
              onClick={handleContinue} 
              size="lg" 
              className="w-full gap-2"
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Continue to Dashboard"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Donation;
