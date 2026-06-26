import { PageLayout } from "@/components/layout/PageLayout";
import { LeftSidebarRail, LeftSidebarToggle } from "@/components/layout/LeftSidebarToggle";
import { FuturePlanner } from "@/components/future-planner/FuturePlanner";

export default function Goals() {
  return (
    <PageLayout showFooter={false} plainWhiteBackground>
      <LeftSidebarToggle />
      <LeftSidebarRail className="pl-12">
        <FuturePlanner />
      </LeftSidebarRail>
    </PageLayout>
  );
}
