import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import {
  ContentSection,
  FeatureBlock,
  JourneyLearnMoreLayout,
} from "@/components/journey/JourneyLearnMoreLayout";
import { getLearnMorePageConfig, type LearnMoreSection } from "@/config/journeyLearnMorePages";

type JourneyLearnMorePageProps = {
  pageId: string;
};

function LearnMoreSectionBlock({ section }: { section: LearnMoreSection }) {
  return (
    <ContentSection id={section.id} title={section.title}>
      {section.intro && <p>{section.intro}</p>}

      {section.paragraphs?.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      {section.numberedSteps && (
        <ol className="list-decimal space-y-3 pl-5">
          {section.numberedSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}

      {section.bulletList && (
        <ul className="list-disc space-y-2 pl-5">
          {section.bulletList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {section.features?.map((feature, index) => (
        <FeatureBlock
          key={feature.title}
          index={index + 1}
          title={feature.title}
          paragraphs={feature.paragraphs}
          bullets={feature.bullets}
          reason={feature.reason}
        />
      ))}

      {section.perspectives?.map((perspective) => (
        <FeatureBlock
          key={perspective.num}
          index={perspective.num}
          title={perspective.title}
          paragraphs={[perspective.description]}
        />
      ))}
    </ContentSection>
  );
}

export default function JourneyLearnMorePage({ pageId }: JourneyLearnMorePageProps) {
  const config = getLearnMorePageConfig(pageId);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pageId]);

  if (!config) {
    return <Navigate to="/" replace />;
  }

  return (
    <JourneyLearnMoreLayout
      stepLabel={config.stepLabel}
      title={config.title}
      tagline={config.tagline}
      intro={config.intro}
      actionRoute={config.actionRoute}
      actionLabel={config.actionLabel}
      reviewSectionId={config.reviewSectionId ?? "overview"}
    >
      {config.sections.map((section) => (
        <LearnMoreSectionBlock key={section.id ?? section.title} section={section} />
      ))}
    </JourneyLearnMoreLayout>
  );
}
