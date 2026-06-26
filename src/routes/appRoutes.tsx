import { Route } from "react-router-dom";
import { AdminRoute } from "@/components/admin/AdminRoute";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { LIFE_AREA_MODULE_SLUGS } from "@/constants/futureModules";
import {
  Home,
  Dashboard,
  MemoryManager,
  ContentBankPage,
  DemographicEngine,
  Balance,
  Bible,
  Community,
  Sphere,
  MyProfile,
  AIAssistant,
  Instructors,
  Platforms,
  ComingSoon,
  AppStore,
  RENetwork,
  Referrals,
  PSPProfile,
  ServiceDetail,
  CreatePSPProfile,
  SeedData,
  WorkLifeCoordinator,
  DemographicsPage,
  ConnectDashboard,
  RandomChat,
  InterestsSetup,
  Drive,
  StoryDocumentRoute,
  Spreadsheet,
  Presentation,
  Communications,
  GatherLocal,
  Outdoors,
  UnderConstruction,
  Events,
  CreateEvent,
  SoulConnect,
  SoulConnectDiscover,
  SoulConnectCompass,
  News,
  NewsSubmit,
  Voting,
  LifeCoordinationHub,
  LifeCoordSettings,
  LifeCoordInfo,
  ListenInDashboard,
  Office,
  StoryPast,
  LCDocs,
  CalendarSync,
  NoteSync,
  ESign,
  Email,
  Maps,
  Translate,
  ConferenceCalling,
  VideoRooms,
  VideoRoomView,
  VideoConferencing,
  RemoteAccess,
  Gadgets,
  SatelliteCloud,
  AIEvolution,
  Robotics,
  Prosthetics,
  AIResearch,
  Automation,
  Treasury,
  Tithings,
  Crowdfunding,
  FinTech,
  PaymentGateway,
  CreditUnion,
  Financing,
  Membership,
  Banking,
  GodlyCurrency,
  Donations,
  CreateDonationCampaign,
  DonationCampaignDetail,
  DonationImpact,
  Donation,
  Work,
  LifeLeverage,
  WorkServices,
  WorkFreelance,
  KidsTeens,
  ElderlyWork,
  MarginalizedWork,
  Learn,
  Journal,
  JourneyLearnMorePage,
  Storytelling,
  Goals,
  FutureModulePage,
  JetSi,
  CoordinatorDashboard,
  PersonalizedSettings,
  StepDevotionals,
  DevotionalDetail,
} from "./lazyPages";

export const appRoutes = (
  <>
    <Route path="/home" element={<Home />} />
    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
    <Route path="/app-home" element={<MemoryManager />} />
    <Route
      path="/app-home/content-bank"
      element={<ContentBankPage />}
    />
    <Route
      path="/app-home/demographic-engine"
      element={<DemographicEngine />}
    />
    <Route path="/balance" element={<ProtectedRoute><Balance /></ProtectedRoute>} />
    <Route path="/bible" element={<Bible />} />
    <Route path="/bible-platform" element={<Bible />} />
    <Route path="/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
    <Route path="/sphere" element={<ProtectedRoute><Sphere /></ProtectedRoute>} />
    <Route path="/my-profile" element={<ProtectedRoute><MyProfile /></ProtectedRoute>} />
    <Route
      path="/ai-assistant"
      element={
        <AdminRoute>
          <AIAssistant />
        </AdminRoute>
      }
    />
    <Route path="/instructors" element={<Instructors />} />
    <Route path="/instructor-guidance" element={<Instructors />} />

    <Route path="/platforms" element={<Platforms />} />
    <Route path="/shop" element={<ComingSoon />} />
    <Route path="/app-store" element={<AppStore />} />
    <Route path="/shop-old" element={<ComingSoon />} />
    <Route path="/product/:id" element={<ComingSoon />} />
    <Route path="/cart" element={<ComingSoon />} />
    <Route path="/re-network" element={<RENetwork />} />
    <Route path="/referrals" element={<Referrals />} />
    <Route path="/psp/:id" element={<PSPProfile />} />
    <Route path="/service/:id" element={<ServiceDetail />} />
    <Route
      path="/create-psp-profile"
      element={<ProtectedRoute><CreatePSPProfile /></ProtectedRoute>}
    />
    <Route path="/seed-data" element={<SeedData />} />
    <Route path="/system" element={<ProtectedRoute><WorkLifeCoordinator /></ProtectedRoute>} />
    <Route
      path="/system/Demographic"
      element={<DemographicsPage />}
    />
    <Route path="/video-chat" element={<ComingSoon />} />
    <Route path="/random-chat" element={<ConnectDashboard />} />
    <Route path="/random-chat/live" element={<RandomChat />} />
    <Route path="/interests" element={<ProtectedRoute><InterestsSetup /></ProtectedRoute>} />
    <Route path="/drive" element={<ProtectedRoute><Drive /></ProtectedRoute>} />
    <Route
      path="/document/:id"
      element={
        <ProtectedRoute>
          <ErrorBoundary label="Story">
            <StoryDocumentRoute />
          </ErrorBoundary>
        </ProtectedRoute>
      }
    />
    <Route path="/spreadsheet/:id" element={<ProtectedRoute><Spreadsheet /></ProtectedRoute>} />
    <Route path="/presentation/:id" element={<ProtectedRoute><Presentation /></ProtectedRoute>} />
    <Route path="/communications" element={<Communications />} />
    <Route path="/messenger" element={<ComingSoon />} />
    <Route path="/gather-local" element={<GatherLocal />} />
    <Route path="/out-doors" element={<Outdoors />} />
    <Route path="/outdoors" element={<ComingSoon />} />
    <Route path="/outreach" element={<ComingSoon />} />
    <Route path="/commerce" element={<ComingSoon />} />
    <Route
      path="/under-construction"
      element={<UnderConstruction />}
    />
    <Route path="/events" element={<Events />} />
    <Route path="/events/create" element={<CreateEvent />} />
    <Route path="/soulconnect" element={<SoulConnect />} />
    <Route
      path="/soulconnect-discover"
      element={<ProtectedRoute><SoulConnectDiscover /></ProtectedRoute>}
    />
    <Route
      path="/soulconnect-compass"
      element={<SoulConnectCompass />}
    />
    <Route path="/news" element={<News />} />
    <Route path="/news/submit" element={<NewsSubmit />} />
    <Route path="/voting" element={<Voting />} />
    <Route path="/civic" element={<Voting />} />
    <Route path="/civic-core" element={<Voting />} />
    <Route path="/vote" element={<Voting />} />
    <Route path="/life-coord" element={<ProtectedRoute><LifeCoordinationHub /></ProtectedRoute>} />
    <Route path="/life-coord/chat" element={<ComingSoon />} />
    <Route
      path="/life-coord/settings"
      element={<ProtectedRoute><LifeCoordSettings /></ProtectedRoute>}
    />
    <Route path="/life-coord/info" element={<LifeCoordInfo />} />
    <Route
      path="/life-coord/listen-in"
      element={<ListenInDashboard />}
    />
    <Route path="/office" element={<Office />} />
    <Route
      path="/document"
      element={
        <ProtectedRoute>
          <ErrorBoundary label="Story">
            <StoryPast />
          </ErrorBoundary>
        </ProtectedRoute>
      }
    />
    <Route path="/lcdocs" element={<ProtectedRoute><LCDocs /></ProtectedRoute>} />
    <Route path="/calendar-sync" element={<CalendarSync />} />
    <Route path="/note-sync" element={<NoteSync />} />
    <Route path="/e-sign" element={<ESign />} />
    <Route path="/email" element={<Email />} />
    <Route path="/maps" element={<Maps />} />
    <Route path="/translate" element={<Translate />} />

    {/* Communications */}
    <Route
      path="/conference-calling"
      element={<ConferenceCalling />}
    />
    <Route path="/video-rooms" element={<VideoRooms />} />
    <Route
      path="/video-rooms/:roomId"
      element={<VideoRoomView />}
    />
    <Route
      path="/video-conferencing"
      element={<VideoConferencing />}
    />
    <Route path="/remote-access" element={<RemoteAccess />} />
    <Route path="/gadgets" element={<Gadgets />} />
    <Route path="/satellite-cloud" element={<SatelliteCloud />} />

    {/* AI Evolution */}
    <Route path="/ai-evolution" element={<AIEvolution />} />
    <Route path="/robotics" element={<Robotics />} />
    <Route path="/prosthetics" element={<Prosthetics />} />
    <Route path="/ai-research" element={<AIResearch />} />
    <Route path="/automation" element={<Automation />} />

    {/* Treasury */}
    <Route path="/treasury" element={<Treasury />} />
    <Route path="/tithings" element={<Tithings />} />
    <Route path="/crowdfunding" element={<Crowdfunding />} />
    <Route path="/fintech" element={<FinTech />} />
    <Route path="/payment-gateway" element={<PaymentGateway />} />
    <Route path="/credit-union" element={<CreditUnion />} />
    <Route path="/financing" element={<Financing />} />
    <Route path="/membership" element={<Membership />} />
    <Route path="/banking" element={<Banking />} />
    <Route path="/godly-currency" element={<GodlyCurrency />} />

    <Route path="/donations" element={<Donations />} />
    <Route
      path="/donations/create"
      element={<CreateDonationCampaign />}
    />
    <Route
      path="/donations/:id"
      element={<DonationCampaignDetail />}
    />
    <Route path="/donation-impact" element={<DonationImpact />} />
    <Route path="/donation" element={<Donation />} />
    <Route path="/work" element={<Work />} />
    <Route path="/work/services" element={<LifeLeverage />} />
    <Route
      path="/work/services/browse"
      element={<WorkServices />}
    />
    <Route path="/life-leverage" element={<LifeLeverage />} />
    <Route path="/remotefreelance" element={<WorkFreelance />} />
    <Route path="/kids-teens" element={<KidsTeens />} />
    <Route path="/elderly" element={<ElderlyWork />} />
    <Route path="/marginalized" element={<MarginalizedWork />} />
    <Route path="/videos" element={<ComingSoon />} />
    <Route path="/videos/upload" element={<ComingSoon />} />
    <Route path="/videos/watch/:id" element={<ComingSoon />} />
    <Route path="/videos/create-channel" element={<ComingSoon />} />
    <Route path="/search" element={<ComingSoon />} />
    <Route path="/social" element={<ComingSoon />} />
    <Route path="/social/profile/:userId" element={<ComingSoon />} />
    <Route path="/groups" element={<ComingSoon />} />
    <Route path="/groups/:groupId" element={<ComingSoon />} />
    <Route path="/forums" element={<ComingSoon />} />
    <Route path="/forums/:forumId" element={<ComingSoon />} />
    <Route path="/polls" element={<ComingSoon />} />
    <Route path="/articles" element={<ComingSoon />} />
    <Route path="/articles/new" element={<ComingSoon />} />
    <Route path="/articles/:slug" element={<ComingSoon />} />
    <Route path="/articles/:slug/edit" element={<ComingSoon />} />
    <Route path="/marketplace" element={<ComingSoon />} />
    <Route path="/achievements" element={<ComingSoon />} />
    <Route path="/messages" element={<ComingSoon />} />
    <Route path="/notifications" element={<ComingSoon />} />
    {/* <Route path="/journey" element={<JourneyWizard />} /> */}
    <Route path="/learn" element={<ProtectedRoute><Learn /></ProtectedRoute>} />
    <Route
      path="/journal"
      element={
        <ProtectedRoute>
          <ErrorBoundary label="Journal">
            <Journal />
          </ErrorBoundary>
        </ProtectedRoute>
      }
    />
    <Route path="/storytelling/learn-more" element={<JourneyLearnMorePage pageId="story-tell" />} />
    <Route path="/journal/learn-more" element={<JourneyLearnMorePage pageId="current" />} />
    <Route path="/goals/learn-more" element={<JourneyLearnMorePage pageId="future" />} />
    <Route path="/coordinator-dashboard/learn-more" element={<JourneyLearnMorePage pageId="coordinator" />} />
    <Route path="/connect/learn-more" element={<JourneyLearnMorePage pageId="connect" />} />
    <Route path="/storytelling" element={<ProtectedRoute><Storytelling /></ProtectedRoute>} />
    <Route
      path="/goals"
      element={
        <ProtectedRoute>
          <ErrorBoundary label="Goals">
            <Goals />
          </ErrorBoundary>
        </ProtectedRoute>
      }
    />
    {LIFE_AREA_MODULE_SLUGS.map((slug) => (
      <Route
        key={slug}
        path={`/${slug}`}
        element={<FutureModulePage moduleId={slug} />}
      />
    ))}
    <Route path="/jetsi" element={<JetSi />} />
    <Route
      path="/coordinator-dashboard"
      element={
        <ProtectedRoute>
          <ErrorBoundary label="Coordinator">
            <CoordinatorDashboard />
          </ErrorBoundary>
        </ProtectedRoute>
      }
    />
    <Route path="/personalized-settings" element={<ProtectedRoute><PersonalizedSettings /></ProtectedRoute>} />
    <Route path="/step-devotionals" element={<StepDevotionals />} />
    <Route
      path="/step-devotionals/:id"
      element={<DevotionalDetail />}
    />
  </>
);
