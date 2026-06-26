import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FieldTooltip } from "@/components/ui/field-tooltip";

interface TithePledgeSectionProps {
  sectionNumber: string;
}

const CircleCheck = ({ checked, onToggle, id }: { checked: boolean; onToggle: () => void; id: string }) => (
  <button
    type="button"
    id={id}
    onClick={onToggle}
    className={`flex items-center justify-center w-5 h-5 shrink-0 rounded-full border-2 transition-colors ${
      checked ? "border-foreground bg-background" : "border-muted-foreground bg-background"
    }`}
    aria-pressed={checked}
  >
    {checked && (
      <svg className="w-3 h-3 text-foreground" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 6l3 3 5-5" />
      </svg>
    )}
  </button>
);

const TithePledgeSection = ({ sectionNumber }: TithePledgeSectionProps) => {
  // Multi-select tithe options
  const [selectedTithes, setSelectedTithes] = useState<string[]>([]);
  const [otherAmount, setOtherAmount] = useState("");
  const [codingHours, setCodingHours] = useState("");
  const [codingPlatforms, setCodingPlatforms] = useState("");
  const [codingBackEnd, setCodingBackEnd] = useState("");
  const [codingOther, setCodingOther] = useState("");
  const [otherAssets, setOtherAssets] = useState("");

  const toggle = (key: string) => {
    setSelectedTithes((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const titheOptions = [
    { key: "10pct_personal", label: "10% of my last year's earnings (Monthly / Yearly)" },
    { key: "10pct_business", label: "10% of my business's last year's earnings (Monthly / Yearly)" },
    { key: "10pct_company", label: "10% of my company's last year's earnings (Monthly / Yearly)" },
  ];

  const fixedOptions = [
    { key: "1_day", label: "$1/day ($30/month)" },
    { key: "2000", label: "$2,000 (Fund an MVP platform)" },
    { key: "25000", label: "$25,000 (Fund a full-scale platform)" },
    { key: "94000", label: "$94,000 (Fund all 47 MVP platforms)" },
    { key: "1175000", label: "$1,175,000 (Fund all 47 full-scale platforms)" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between w-full">
          <span className="flex items-center gap-2">🙏 {sectionNumber}. Tithe Pledge</span>
          <FieldTooltip text="Your tithe pledge helps fund the 2.4B+ Disciple Movement — choose financial, skills, or asset commitments." faqLink="tithe-pledge" />
        </CardTitle>
        <CardDescription>
          Pledge; to pledge, Join 2.4B+ Disciple Movement
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Tithing Commitment */}
        <div className="space-y-3">
          <Label className="text-base font-semibold">Pledge Amount (Choose One or More):</Label>
          
          <p className="text-sm font-medium text-muted-foreground">Tithing Commitment:</p>
          <div className="space-y-2 pl-2">
            {titheOptions.map((opt) => (
              <div key={opt.key} className="flex items-start gap-2">
                <CircleCheck
                  id={`tithe-${opt.key}`}
                  checked={selectedTithes.includes(opt.key)}
                  onToggle={() => toggle(opt.key)}
                />
                <Label
                  htmlFor={`tithe-${opt.key}`}
                  className="text-sm cursor-pointer leading-tight pt-0.5"
                  onClick={() => toggle(opt.key)}
                >
                  {opt.label}
                </Label>
              </div>
            ))}
            <p className="text-[10px] text-muted-foreground italic pl-7">
              AI suggestion: based on your profile, calculate your personalized tithe commitment.
            </p>
          </div>
        </div>

        {/* Fixed Amount */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">Fixed Amount:</p>
          <div className="space-y-2 pl-2">
            {fixedOptions.map((opt) => (
              <div key={opt.key}>
                <div className="flex items-start gap-2">
                  <CircleCheck
                    id={`tithe-${opt.key}`}
                    checked={selectedTithes.includes(opt.key)}
                    onToggle={() => toggle(opt.key)}
                  />
                  <Label
                    htmlFor={`tithe-${opt.key}`}
                    className="text-sm cursor-pointer leading-tight pt-0.5"
                    onClick={() => toggle(opt.key)}
                  >
                    {opt.label}
                  </Label>
                </div>
                {(opt.key === "94000" || opt.key === "1175000") && (
                  <p className="text-[10px] text-muted-foreground italic pl-7 mt-0.5">
                    AI suggestion: based on your profile, calculate your personalized tithe commitment.
                  </p>
                )}
              </div>
            ))}

            {/* Other amount */}
            <div className="flex items-start gap-2">
              <CircleCheck
                id="tithe-other-amount"
                checked={selectedTithes.includes("other_amount")}
                onToggle={() => toggle("other_amount")}
              />
              <div className="flex items-center gap-1.5 flex-1">
                <Label className="text-sm whitespace-nowrap">Other: $</Label>
                <Input
                  value={otherAmount}
                  onChange={(e) => {
                    setOtherAmount(e.target.value);
                    if (!selectedTithes.includes("other_amount")) toggle("other_amount");
                  }}
                  placeholder="_________"
                  className="h-7 text-sm max-w-[160px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Coding / Programming */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">Coding/Programming:</p>
          <div className="space-y-2 pl-2">
            <div className="flex items-start gap-2">
              <CircleCheck
                id="tithe-coding"
                checked={selectedTithes.includes("coding")}
                onToggle={() => toggle("coding")}
              />
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Label className="text-sm whitespace-nowrap">I pledge</Label>
                  <Input
                    value={codingHours}
                    onChange={(e) => {
                      setCodingHours(e.target.value);
                      if (!selectedTithes.includes("coding")) toggle("coding");
                    }}
                    placeholder="______"
                    className="h-7 text-sm w-20"
                  />
                  <span className="text-sm">hours of my coding/programming skills.</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Label className="text-sm whitespace-nowrap">Platform(s):</Label>
                  <Input
                    value={codingPlatforms}
                    onChange={(e) => setCodingPlatforms(e.target.value)}
                    placeholder="______________________________"
                    className="h-7 text-sm flex-1"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <Label className="text-sm whitespace-nowrap">Back-End:</Label>
                  <Input
                    value={codingBackEnd}
                    onChange={(e) => setCodingBackEnd(e.target.value)}
                    placeholder="_______________________________"
                    className="h-7 text-sm flex-1"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <Label className="text-sm whitespace-nowrap">Other (Ex. Innovative for BOC):</Label>
                  <Input
                    value={codingOther}
                    onChange={(e) => setCodingOther(e.target.value)}
                    placeholder="_________________"
                    className="h-7 text-sm flex-1"
                  />
                </div>
                <p className="text-[10px] text-muted-foreground italic">
                  AI suggestion: based on your profile, calculate your personalized tithe commitment.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Other Assets */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">Other:</p>
          <div className="space-y-2 pl-2">
            <div className="flex items-start gap-2">
              <CircleCheck
                id="tithe-other-assets"
                checked={selectedTithes.includes("other_assets")}
                onToggle={() => toggle("other_assets")}
              />
              <div className="flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Label className="text-sm whitespace-nowrap">I pledge other assets (e.g., car, house). Details:</Label>
                </div>
                <Textarea
                  value={otherAssets}
                  onChange={(e) => {
                    setOtherAssets(e.target.value);
                    if (!selectedTithes.includes("other_assets")) toggle("other_assets");
                  }}
                  placeholder="__________________"
                  className="mt-1.5 text-sm min-h-[60px]"
                />
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm text-muted-foreground italic text-center pt-2 border-t">
          ✨ Make your pledge today. Together, let's change lives — one day, one dollar, one heart at a time.
        </p>
      </CardContent>
    </Card>
  );
};

export default TithePledgeSection;
