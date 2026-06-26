import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, ChevronRight, BookOpen, Heart, Target, Brain, Users, Sparkles, Shield, Flame, GraduationCap, Baby } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { MainLayout } from "@/components/layout/MainLayout";
import { useJourneyWizard } from "@/hooks/useJourneyWizard";

type StepType = "slider" | "radio" | "select" | "textarea" | "input";

interface StepConfig {
  id: number;
  key: string;
  title: string;
  question: string;
  description: string;
  type: StepType;
  options?: { value: string; label: string }[];
  icon: React.ReactNode;
  sliderMin?: number;
  sliderMax?: number;
  sliderStep?: number;
}

// 16-Step Funnel Configuration matching sidebar requirements
const STEPS: StepConfig[] = [
  {
    id: 1,
    key: "current_state",
    title: "Current State",
    question: "How would you describe your current spiritual state?",
    description: "Select the option that best describes where you are right now",
    type: "radio",
    options: [
      { value: "thriving", label: "THRIVING" },
      { value: "persevering", label: "PERSEVERING" },
      { value: "neutral", label: "NEUTRAL" },
      { value: "challenged", label: "CHALLENGED" },
    ],
    icon: <Heart className="h-6 w-6" />,
  },
  {
    id: 2,
    key: "doctrinal_maturity",
    title: "Doctrinal Maturity",
    question: "How would you rate your doctrinal understanding?",
    description: "Rate your current level of biblical/doctrinal knowledge from 1-10",
    type: "slider",
    icon: <GraduationCap className="h-6 w-6" />,
    sliderMin: 1,
    sliderMax: 10,
    sliderStep: 1,
  },
  {
    id: 3,
    key: "wlb_category",
    title: "Work-Life Balance Category",
    question: "Which area of life needs the most attention?",
    description: "Select your primary focus area for growth",
    type: "radio",
    options: [
      { value: "faith", label: "FAITH" },
      { value: "self", label: "SELF" },
      { value: "career", label: "CAREER" },
      { value: "finance", label: "FINANCE" },
      { value: "family", label: "FAMILY" },
      { value: "relatives", label: "RELATIVES" },
      { value: "acquaintances", label: "ACQUAINTANCES" },
      { value: "advocate", label: "ADVOCATE" },
      { value: "environment", label: "ENVIRONMENT" },
    ],
    icon: <Target className="h-6 w-6" />,
  },
  {
    id: 4,
    key: "perspective",
    title: "Perspective",
    question: "What perspective applies to your situation?",
    description: "Select whether this relates to childhood or adulthood experiences",
    type: "radio",
    options: [
      { value: "childhood", label: "CHILDHOOD (Under 18)" },
      { value: "adulthood", label: "ADULTHOOD (18+)" },
    ],
    icon: <Baby className="h-6 w-6" />,
  },
  {
    id: 5,
    key: "spirit_assessment",
    title: "Spirit Assessment",
    question: "How would you rate your spiritual wellbeing?",
    description: "Rate how your spirit is doing on a scale of 1-10",
    type: "slider",
    icon: <Flame className="h-6 w-6" />,
    sliderMin: 1,
    sliderMax: 10,
    sliderStep: 1,
  },
  {
    id: 6,
    key: "soul_assessment",
    title: "Soul Assessment",
    question: "How would you rate your emotional/mental wellbeing?",
    description: "Rate how your soul (mind, will, emotions) is doing on a scale of 1-10",
    type: "slider",
    icon: <Heart className="h-6 w-6" />,
    sliderMin: 1,
    sliderMax: 10,
    sliderStep: 1,
  },
  {
    id: 7,
    key: "body_assessment",
    title: "Body Assessment",
    question: "How would you rate your physical wellbeing?",
    description: "Rate how your body is doing on a scale of 1-10",
    type: "slider",
    icon: <Users className="h-6 w-6" />,
    sliderMin: 1,
    sliderMax: 10,
    sliderStep: 1,
  },
  {
    id: 8,
    key: "faith_background",
    title: "Faith Background",
    question: "What is your faith background?",
    description: "Select your primary religious/spiritual background",
    type: "select",
    options: [
      { value: "protestant", label: "Protestant" },
      { value: "catholic", label: "Catholic" },
      { value: "orthodox", label: "Orthodox" },
      { value: "non-denominational", label: "Non-denominational" },
      { value: "exploring", label: "Exploring Faith" },
      { value: "other", label: "Other" },
    ],
    icon: <BookOpen className="h-6 w-6" />,
  },
  {
    id: 9,
    key: "childhood_context",
    title: "Childhood Context",
    question: "Describe your childhood spiritual environment",
    description: "Share about your early faith experiences or upbringing",
    type: "textarea",
    icon: <Brain className="h-6 w-6" />,
  },
  {
    id: 10,
    key: "past_struggles",
    title: "Past Struggles",
    question: "What struggles have you overcome in the past?",
    description: "Share any past challenges that have shaped your journey",
    type: "textarea",
    icon: <Brain className="h-6 w-6" />,
  },
  {
    id: 11,
    key: "current_challenges",
    title: "Current Challenges",
    question: "What challenges are you currently facing?",
    description: "Share what you're working through right now",
    type: "textarea",
    icon: <Brain className="h-6 w-6" />,
  },
  {
    id: 12,
    key: "challenged_beliefs",
    title: "Challenged Beliefs",
    question: "What beliefs or areas feel most challenged right now?",
    description: "Select the area where you need the most support",
    type: "select",
    options: [
      { value: "faith-doubt", label: "Faith & Doubt" },
      { value: "relationships", label: "Relationships" },
      { value: "purpose", label: "Purpose & Direction" },
      { value: "self-worth", label: "Self-Worth" },
      { value: "forgiveness", label: "Forgiveness" },
      { value: "trust", label: "Trust in God" },
    ],
    icon: <Brain className="h-6 w-6" />,
  },
  {
    id: 13,
    key: "user_perspective",
    title: "Who Is This For?",
    question: "Who is this journey for?",
    description: "Are you seeking this for yourself or helping someone else?",
    type: "radio",
    options: [
      { value: "myself", label: "Myself" },
      { value: "family", label: "My Family" },
      { value: "mentoring", label: "Someone I'm Mentoring" },
      { value: "community", label: "My Community" },
    ],
    icon: <Users className="h-6 w-6" />,
  },
  {
    id: 14,
    key: "topic_selection",
    title: "Topic Selection",
    question: "What topics interest you most?",
    description: "Select your primary areas of interest (A-Z)",
    type: "select",
    options: [
      { value: "addiction", label: "Addiction Recovery" },
      { value: "anxiety", label: "Anxiety" },
      { value: "bible-study", label: "Bible Study" },
      { value: "boundaries", label: "Boundaries" },
      { value: "career", label: "Career Guidance" },
      { value: "depression", label: "Depression" },
      { value: "discipleship", label: "Discipleship" },
      { value: "evangelism", label: "Evangelism" },
      { value: "family", label: "Family" },
      { value: "grief", label: "Grief Support" },
      { value: "healing", label: "Healing" },
      { value: "identity", label: "Identity in Christ" },
      { value: "marriage", label: "Marriage" },
      { value: "prayer", label: "Prayer" },
      { value: "relationships", label: "Relationships" },
      { value: "spiritual-gifts", label: "Spiritual Gifts" },
      { value: "worship", label: "Worship" },
    ],
    icon: <Sparkles className="h-6 w-6" />,
  },
  {
    id: 15,
    key: "boundary_setting",
    title: "Boundary Setting",
    question: "What boundaries do you want to establish?",
    description: "Set healthy boundaries for your spiritual journey",
    type: "textarea",
    icon: <Shield className="h-6 w-6" />,
  },
  {
    id: 16,
    key: "final_commitment",
    title: "Final Commitment",
    question: "Are you ready to connect with an instructor?",
    description: "An instructor can provide personalized guidance for your journey",
    type: "radio",
    options: [
      { value: "yes", label: "Yes, I'm ready!" },
      { value: "explore", label: "Not yet, I want to explore more first" },
      { value: "later", label: "Maybe later" },
    ],
    icon: <Sparkles className="h-6 w-6" />,
  },
];

const TOTAL_STEPS = 16;

const JourneyWizard = () => {
  const { toast } = useToast();
  const [restored, setRestored] = useState(false);

  const {
    loading,
    saving,
    currentStep,
    responses,
    currentAnswer,
    setCurrentAnswer,
    sliderValue,
    setSliderValue,
    saveStep,
    restoreAnswerForStep,
  } = useJourneyWizard();

  useEffect(() => {
    if (loading || restored) return;
    const stepConfig = STEPS.find((s) => s.id === currentStep);
    if (stepConfig) {
      restoreAnswerForStep(stepConfig.key, stepConfig.type, responses);
    }
    setRestored(true);
  }, [loading, currentStep, responses, restored, restoreAnswerForStep]);

  const handleNext = async () => {
    const stepConfig = STEPS.find((s) => s.id === currentStep);
    if (!stepConfig) return;

    let answer = currentAnswer;
    if (stepConfig.type === "slider") {
      answer = sliderValue[0].toString();
    }

    if (!answer.trim()) {
      toast({
        title: "Please provide an answer",
        description: "Complete this step before continuing.",
        variant: "destructive",
      });
      return;
    }

    await saveStep(stepConfig.key, answer, currentStep);
  };

  const currentStepConfig = STEPS.find(s => s.id === currentStep);
  const progressPercent = Math.round(((currentStep - 1) / TOTAL_STEPS) * 100);

  // Check if current answer is valid
  const isAnswerValid = () => {
    if (!currentStepConfig) return false;
    if (currentStepConfig.type === "slider") return true;
    return currentAnswer.trim().length > 0;
  };

  const renderInput = () => {
    if (!currentStepConfig) return null;

    switch (currentStepConfig.type) {
      case "slider":
        return (
          <div className="space-y-6">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{currentStepConfig.sliderMin}</span>
              <span className="text-3xl font-bold text-primary">{sliderValue[0]}</span>
              <span>{currentStepConfig.sliderMax}</span>
            </div>
            <Slider
              value={sliderValue}
              onValueChange={setSliderValue}
              min={currentStepConfig.sliderMin}
              max={currentStepConfig.sliderMax}
              step={currentStepConfig.sliderStep}
              className="w-full"
            />
          </div>
        );

      case "radio":
        return (
          <RadioGroup
            value={currentAnswer}
            onValueChange={setCurrentAnswer}
            className="space-y-3"
          >
            {currentStepConfig.options?.map((option) => (
              <div
                key={option.value}
                className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                  currentAnswer === option.value
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50"
                }`}
                onClick={() => setCurrentAnswer(option.value)}
              >
                <RadioGroupItem value={option.value} id={option.value} />
                <Label htmlFor={option.value} className="cursor-pointer flex-1 font-medium">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        );

      case "select":
        return (
          <Select value={currentAnswer} onValueChange={setCurrentAnswer}>
            <SelectTrigger className="w-full h-14 text-lg">
              <SelectValue placeholder="Select an option..." />
            </SelectTrigger>
            <SelectContent className="max-h-[300px]">
              {currentStepConfig.options?.map((option) => (
                <SelectItem key={option.value} value={option.value} className="py-3">
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case "textarea":
        return (
          <Textarea
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            placeholder="Share your thoughts..."
            className="min-h-[150px] text-lg"
          />
        );

      case "input":
        return (
          <Input
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            placeholder="Your answer..."
            className="h-14 text-lg"
          />
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="min-h-[80vh] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-8">
        {/* Progress Bar */}
        <div className="w-full max-w-xl mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Step {currentStep} of {TOTAL_STEPS}</span>
            <span className="text-sm font-medium text-primary">{progressPercent}% Complete</span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="w-full max-w-xl shadow-lg">
          <CardHeader className="text-center pb-4">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              {currentStepConfig?.icon}
            </div>
            <CardTitle className="text-2xl">
              {currentStepConfig?.title}
            </CardTitle>
            <CardDescription className="text-base mt-2">
              {currentStepConfig?.question}
            </CardDescription>
            <p className="text-sm text-muted-foreground mt-1">
              {currentStepConfig?.description}
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            {renderInput()}

            <Button
              onClick={handleNext}
              disabled={!isAnswerValid() || saving}
              className="w-full h-14 text-lg"
              size="lg"
            >
              {saving ? (
                <Loader2 className="h-5 w-5 animate-spin mr-2" />
              ) : null}
              {currentStep === TOTAL_STEPS ? (
                "Complete Journey"
              ) : (
                <>
                  Next Step
                  <ChevronRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Footer Note */}
        <p className="text-center text-sm text-muted-foreground mt-6 max-w-md">
          Your answers are saved automatically and will help us personalize your experience.
        </p>
      </div>
    </MainLayout>
  );
};

export default JourneyWizard;
