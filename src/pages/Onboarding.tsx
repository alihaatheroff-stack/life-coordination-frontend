import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated, profileApi } from "@/lib/api";
import { invalidateProfile } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";

const CATEGORIES = [
  "Counseling", "Education", "Employment", "Family", "Finance", "Health",
  "Housing", "Legal", "Recreation", "Relationships", "Spirituality", "Transportation"
];

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Demographics
  const [ageGroup, setAgeGroup] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [doctrine, setDoctrine] = useState("");
  const [maturityLevel, setMaturityLevel] = useState("");
  const [economicClass, setEconomicClass] = useState("");

  // Current State
  const [currentState, setCurrentState] = useState("");

  // Work-Life Balance
  const [bodyRating, setBodyRating] = useState([5]);
  const [soulRating, setSoulRating] = useState([5]);
  const [spiritRating, setSpiritRating] = useState([5]);

  // Categories
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (!isAuthenticated()) {
        toast.error("Please sign in first");
        navigate("/auth");
        return;
      }

      await profileApi.update({
        demographics: {
          age_band: ageGroup,
          extra: {
            maritalStatus,
            doctrine,
            maturityLevel,
            economicClass,
            currentState,
          },
        },
        wlbPreferences: {
          extra: {
            bodyRating: bodyRating[0],
            soulRating: soulRating[0],
            spiritRating: spiritRating[0],
            categories: selectedCategories,
          },
        },
      });

      await invalidateProfile();
      toast.success("Profile completed!");
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.response?.data?.message ?? error.message ?? "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary p-4">
      <div className="container mx-auto max-w-2xl py-8">
        <Card>
          <CardHeader>
            <CardTitle>Welcome! Let's set up your profile</CardTitle>
            <CardDescription>Step {step} of 4</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Tell us about yourself</h3>
                
                <div className="space-y-2">
                  <Label>Age Group</Label>
                  <RadioGroup value={ageGroup} onValueChange={setAgeGroup}>
                    {["18-25", "26-35", "36-45", "46-55", "56-65", "66+"].map((age) => (
                      <div key={age} className="flex items-center space-x-2">
                        <RadioGroupItem value={age} id={age} />
                        <Label htmlFor={age}>{age}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label>Marital Status</Label>
                  <RadioGroup value={maritalStatus} onValueChange={setMaritalStatus}>
                    {["Single", "Married", "Divorced", "Widowed"].map((status) => (
                      <div key={status} className="flex items-center space-x-2">
                        <RadioGroupItem value={status} id={status} />
                        <Label htmlFor={status}>{status}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label>Doctrine</Label>
                  <RadioGroup value={doctrine} onValueChange={setDoctrine}>
                    {["Christian", "Non-Denominational", "Catholic", "Other"].map((doc) => (
                      <div key={doc} className="flex items-center space-x-2">
                        <RadioGroupItem value={doc} id={doc} />
                        <Label htmlFor={doc}>{doc}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label>Spiritual Maturity Level</Label>
                  <RadioGroup value={maturityLevel} onValueChange={setMaturityLevel}>
                    {["New Believer", "Growing", "Mature", "Leader"].map((level) => (
                      <div key={level} className="flex items-center space-x-2">
                        <RadioGroupItem value={level} id={level} />
                        <Label htmlFor={level}>{level}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label>Economic Class</Label>
                  <RadioGroup value={economicClass} onValueChange={setEconomicClass}>
                    {["Lower", "Middle", "Upper"].map((ec) => (
                      <div key={ec} className="flex items-center space-x-2">
                        <RadioGroupItem value={ec} id={ec} />
                        <Label htmlFor={ec}>{ec}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">How are you feeling?</h3>
                <RadioGroup value={currentState} onValueChange={setCurrentState}>
                  {["Thriving", "Persevering", "Neutral", "Challenged"].map((state) => (
                    <div key={state} className="flex items-center space-x-2">
                      <RadioGroupItem value={state} id={state} />
                      <Label htmlFor={state}>{state}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h3 className="font-semibold text-lg">Work-Life Balance Assessment</h3>
                
                <div className="space-y-2">
                  <Label>Body (Physical Health): {bodyRating[0]}/10</Label>
                  <Slider
                    value={bodyRating}
                    onValueChange={setBodyRating}
                    min={1}
                    max={10}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Soul (Mental/Emotional): {soulRating[0]}/10</Label>
                  <Slider
                    value={soulRating}
                    onValueChange={setSoulRating}
                    min={1}
                    max={10}
                    step={1}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Spirit (Spiritual Health): {spiritRating[0]}/10</Label>
                  <Slider
                    value={spiritRating}
                    onValueChange={setSpiritRating}
                    min={1}
                    max={10}
                    step={1}
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Select areas of interest</h3>
                <div className="grid grid-cols-2 gap-4">
                  {CATEGORIES.map((category) => (
                    <div key={category} className="flex items-center space-x-2">
                      <Checkbox
                        id={category}
                        checked={selectedCategories.includes(category)}
                        onCheckedChange={() => handleCategoryToggle(category)}
                      />
                      <Label htmlFor={category}>{category}</Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-between pt-4">
              {step > 1 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
              {step < 4 ? (
                <Button onClick={() => setStep(step + 1)} className="ml-auto">
                  Next
                </Button>
              ) : (
                <Button onClick={handleSubmit} disabled={loading} className="ml-auto">
                  {loading ? "Saving..." : "Complete Setup"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Onboarding;
