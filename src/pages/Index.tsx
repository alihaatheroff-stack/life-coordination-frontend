import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { CoordinatorLayout } from "@/components/coordinator/CoordinatorLayout";
import { LandingHero } from "@/components/landing/LandingHero";
import { JourneyCoreSection } from "@/components/journey/JourneyCoreSection";
import { StripeDonateModal } from "@/components/StripeDonateModal";
import { useAuth } from "@/hooks/useAuth";

const Index = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isGuest } = useAuth();
  const isRegistered = isAuthenticated && !isGuest;
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const journeyRef = useRef<HTMLElement>(null);

  return (
    <CoordinatorLayout>
      <LandingHero />
      <JourneyCoreSection sectionRef={journeyRef} />

      <StripeDonateModal open={donateModalOpen} onOpenChange={setDonateModalOpen} />

      {!isRegistered && (
        <section className="border-t border-border py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Ready to start your V1 System journey?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Register once and the Coordinator begins reading your story, your present, and your
              future — together.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button onClick={() => navigate("/register")}>Register now</Button>
              <Button variant="outline" onClick={() => navigate("/auth?mode=signin")}>
                I already have an account
              </Button>
            </div>
          </div>
        </section>
      )}

      <footer className="border-t border-border py-10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-8 grid grid-cols-2 gap-8 md:grid-cols-4">
            <div>
              <h4 className="mb-3 text-sm font-semibold">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="cursor-pointer hover:text-foreground" onClick={() => navigate("/about-us")}>
                  About Us
                </li>
                <li
                  className="cursor-pointer hover:text-foreground"
                  onClick={() => navigate("/founders-message")}
                >
                  Founder's Message
                </li>
                <li
                  className="cursor-pointer hover:text-foreground"
                  onClick={() => navigate("/board-of-directors")}
                >
                  Board of Directors
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold">Community</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="cursor-pointer hover:text-foreground" onClick={() => navigate("/sphere")}>
                  Sphere
                </li>
                <li className="cursor-pointer hover:text-foreground" onClick={() => navigate("/groups")}>
                  Groups
                </li>
                <li className="cursor-pointer hover:text-foreground" onClick={() => navigate("/forums")}>
                  Forums
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="cursor-pointer hover:text-foreground" onClick={() => navigate("/bible")}>
                  Bible
                </li>
                <li
                  className="cursor-pointer hover:text-foreground"
                  onClick={() => navigate("/step-devotionals")}
                >
                  Devotionals
                </li>
                <li className="cursor-pointer hover:text-foreground" onClick={() => navigate("/learn")}>
                  Learning
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="cursor-pointer hover:text-foreground" onClick={() => navigate("/treasury")}>
                  Treasury
                </li>
                <li
                  className="cursor-pointer hover:text-foreground"
                  onClick={() => navigate("/donations")}
                >
                  Donations
                </li>
                <li className="cursor-pointer hover:text-foreground" onClick={() => navigate("/shop")}>
                  Marketplace
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Life Coordination. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </CoordinatorLayout>
  );
};

export default Index;
