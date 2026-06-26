"use client";
import { LayoutGrid } from "@/components/ui/layout-grid";
import { navigationFeatures } from "@/config/routes";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { ChevronRight } from "lucide-react";
import { useLeftSidebarOptional } from "@/components/layout/LeftSidebarContext";
import { useCoordinatorSidebarOptional } from "@/components/coordinator/CoordinatorSidebarContext";

export default function PlatformFeaturesIntroduction() {
  const navigate = useNavigate();
  const leftSidebar = useLeftSidebarOptional();
  const coordinatorSidebar = useCoordinatorSidebarOptional();

  const handleViewAllFeatures = () => {
    if (coordinatorSidebar) {
      coordinatorSidebar.openSidebar();
      return;
    }
    if (leftSidebar) {
      leftSidebar.openSidebar();
    }
  };

  return (
    <section className="relative w-full border-t border-border/50 bg-background">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border/80 to-transparent"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-12">
        <div className="mb-8 text-center sm:mb-10">
          <p className="text-sm font-medium text-muted-foreground sm:text-base">
            Introducing all features & platforms
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
            Covering all categories except the secular.
          </h2>
        </div>
      <LayoutGrid cards={cards} />
      <div className="mt-4 flex justify-end px-4 sm:px-6 md:px-8">
        <Button
          variant="ghost"
          onClick={handleViewAllFeatures}
          className="text-[#30288a] hover:bg-transparent hover:text-[#5944e3] mt-3 p-0 md:p-2"
        >
          View All Features <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
      </div>
    </section>
  );
}

const SkeletonOne = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">E-Sign</p>

      <p className="font-normal text-sm md:text-base my-4 max-w-lg text-neutral-200">
        A secure, values-aligned digital signature platform for agreements,
        waivers, donations, and contracts. Sign and manage documents with full
        audit trails, transparent recordkeeping, and privacy-first
        infrastructure — without relying on secular providers.
      </p>
    </div>
  );
};

const SkeletonTwo = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">Note-Sync</p>
      <p className="font-normal text-base text-white"></p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Synchronized note-taking across all your devices. Keep your thoughts,
        studies, and ideas organized and accessible anywhere, anytime.
      </p>
    </div>
  );
};

const SkeletonThree = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">Calendar-Sync</p>
      <p className="font-normal text-base text-white"></p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Seamlessly manage your schedule across all devices. Plan church events,
        personal commitments, and spiritual activities with ease.
      </p>
    </div>
  );
};

const SkeletonFour = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">Spreadsheets</p>
      <p className="font-normal text-base text-white"></p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Powerful spreadsheet tools for organizing data, managing church
        finances, tracking ministries, and planning events. Full privacy
        guaranteed.
      </p>
    </div>
  );
};

const SkeletonFive = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">Presentations</p>
      <p className="font-normal text-base text-white"></p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Create beautiful presentations for sermons, Bible studies, church
        events, and ministry outreach. Share your message with impact and
        clarity.
      </p>
    </div>
  );
};

const SkeletonSix = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">Drive</p>
      <p className="font-normal text-base text-white"></p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Secure cloud storage for all your files. Store, share, and access
        documents, media, and resources with complete privacy and Christian
        values.
      </p>
    </div>
  );
};

const SkeletonSeven = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">Documents</p>
      <p className="font-normal text-base text-white"></p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Comprehensive document editor for creating, editing, and collaborating
        on documents. Built for believers, free from secular content.
      </p>
    </div>
  );
};

const SkeletonEight = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">Email</p>
      <p className="font-normal text-base text-white"></p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Secure email platform designed for the Christian community. Communicate
        privately without compromising your values or data.
      </p>
    </div>
  );
};

const skeletonComponents = [
  <SkeletonOne key="1" />,
  <SkeletonTwo key="2" />,
  <SkeletonThree key="3" />,
  <SkeletonFour key="4" />,
  <SkeletonFive key="5" />,
  <SkeletonSix key="6" />,
  <SkeletonSeven key="7" />,
  <SkeletonEight key="8" />,
];

const cards = navigationFeatures.slice(0, 7).map((feature, index) => {
  // Layout: cards 1, 4, and 7 span 2 columns on medium+ screens for visual balance
  const className =
    index === 0 || index === 5 || index === 6 ? "md:col-span-2" : "col-span-1";

  return {
    id: index + 1,
    content: skeletonComponents[index],
    className: className,
    thumbnail: feature.image || "/images/bible-study.jpg",
    title: feature.title,
    redirectTo: feature.directLink,
  };
});
