import { Route, Navigate } from "react-router-dom";
import { GuestRoute } from "@/components/auth/GuestRoute";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import {
  Index,
  Auth,
  ExtendedRegistration,
  Onboarding,
  GuestLanding,
  GuestExplore,
  VerifyEmail,
  FoundersMessage,
  BoardOfDirectors,
  AboutUs,
  AboutQa,
  Pledge,
} from "./lazyPages";

export const publicRoutes = (
  <>
    <Route path="/" element={<Index />} />
    <Route path="/landing" element={<Navigate to="/" replace />} />
    <Route path="/welcome" element={<Navigate to="/" replace />} />
    <Route path="/auth" element={<Auth />} />
    <Route path="/guest" element={<GuestLanding />} />
    <Route
      path="/guest/explore"
      element={
        <GuestRoute>
          <GuestExplore />
        </GuestRoute>
      }
    />
    <Route
      path="/auth/register-extended"
      element={<ExtendedRegistration />}
    />
    <Route path="/register" element={<ExtendedRegistration />} />
    <Route path="/register/page-2" element={<Navigate to="/register" replace />} />
    <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
    <Route path="/verify-email" element={<VerifyEmail />} />
    <Route path="/founders-message" element={<FoundersMessage />} />
    <Route path="/founders" element={<FoundersMessage />} />
    <Route
      path="/board-of-directors"
      element={<BoardOfDirectors />}
    />
    <Route path="/about-us" element={<AboutUs />} />
    <Route path="/about-us/qa" element={<AboutQa />} />
    <Route path="/faq" element={<AboutQa />} />
    <Route path="/about" element={<AboutUs />} />
    <Route path="/pledge" element={<Pledge />} />
  </>
);
