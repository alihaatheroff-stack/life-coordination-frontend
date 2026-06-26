import { PageLayout } from "@/components/layout/PageLayout";
import { LeftSidebarRail, LeftSidebarToggle } from "@/components/layout/LeftSidebarToggle";
import { CoordinatorPlanner } from "@/components/coordinator/CoordinatorPlanner";

export default function CoordinatorDashboard() {
  return (
    <PageLayout showFooter={false} plainWhiteBackground>
      <LeftSidebarToggle />
      <LeftSidebarRail className="pl-12">
        <CoordinatorPlanner />
      </LeftSidebarRail>
    </PageLayout>
  );
}
