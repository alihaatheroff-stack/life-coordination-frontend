import { PageLayout } from "@/components/layout/PageLayout";
import { LeftSidebarRail, LeftSidebarToggle } from "@/components/layout/LeftSidebarToggle";
import { CurrentPlanner } from "@/components/current-planner/CurrentPlanner";
import {
  CurrentSectionsRail,
  CurrentSectionsToggle,
} from "@/components/current-planner/CurrentSectionsToggle";
import { CurrentSectionVisibilityProvider } from "@/components/current-planner/CurrentSectionVisibilityContext";
import { CurrentPageSections } from "@/components/current-planner/CurrentPageSections";
import { CURRENT_PLANNER_ANCHOR_ID } from "@/constants/currentPageSections";

export default function Journal() {
  return (
    <PageLayout showFooter={false} plainWhiteBackground>
      <CurrentSectionVisibilityProvider>
        <LeftSidebarToggle />
        <CurrentSectionsToggle />
        <LeftSidebarRail className="pl-12">
          <CurrentSectionsRail>
            <CurrentPageSections />
            <div id={CURRENT_PLANNER_ANCHOR_ID} className="min-h-[50vh]">
              <CurrentPlanner />
            </div>
          </CurrentSectionsRail>
        </LeftSidebarRail>
      </CurrentSectionVisibilityProvider>
    </PageLayout>
  );
}
