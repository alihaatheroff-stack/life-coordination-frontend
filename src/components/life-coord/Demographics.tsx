import { DemographicsHero } from "./demographics/DemographicsHero";
import { DemographicsFoundation } from "./demographics/DemographicsFoundation";
import { DemographicsLifeAndSecurity } from "./demographics/DemographicsLifeAndSecurity";
import { DemographicsGrowth } from "./demographics/DemographicsGrowth";

export default function Demographics() {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto bg-gradient-to-b from-background via-background to-muted/20">
      <DemographicsHero />
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 space-y-16">
        <DemographicsFoundation />
        <DemographicsLifeAndSecurity />
        <DemographicsGrowth />
      </div>
    </div>
  );
}
