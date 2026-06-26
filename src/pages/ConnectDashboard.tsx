import { PageLayout } from "@/components/layout/PageLayout";
import { LeftSidebarRail, LeftSidebarToggle } from "@/components/layout/LeftSidebarToggle";
import { EncounterPlanner } from "@/components/encounter/EncounterPlanner";

export default function ConnectDashboard() {
  return (
    <PageLayout showFooter={false} plainWhiteBackground>
      <LeftSidebarToggle />
      <LeftSidebarRail className="pl-12">
        <EncounterPlanner />
      </LeftSidebarRail>
    </PageLayout>
  );
}
