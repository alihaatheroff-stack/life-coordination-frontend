import { Route } from "react-router-dom";
import {
  AdminDashboard,
  AdminDocumentReview,
  UserList,
  Settings,
  AISettings,
  Content,
  Professionals,
  Campaigns,
  Analytics,
  Security,
  KnowledgeBase,
  AdminTooltips,
  AdminFaq,
  ContextManagerPage,
} from "./lazyPages";

export const adminRoutes = (
  <>
    {/* Admin Routes */}
    <Route path="/admin" element={<AdminDocumentReview />} />
    <Route path="/admin/dashboard" element={<AdminDashboard />} />
    <Route path="/admin/users" element={<UserList />} />
    <Route path="/admin/content" element={<Content />} />
    <Route
      path="/admin/professionals"
      element={<Professionals />}
    />
    <Route path="/admin/campaigns" element={<Campaigns />} />
    <Route path="/admin/settings" element={<Settings />} />
    <Route path="/admin/settings/ai" element={<AISettings />} />
    <Route path="/admin/analytics" element={<Analytics />} />
    <Route path="/admin/security" element={<Security />} />
    <Route
      path="/admin/knowledge-base"
      element={<KnowledgeBase />}
    />
    <Route path="/admin/tooltips" element={<AdminTooltips />} />
    <Route path="/admin/faq" element={<AdminFaq />} />
    <Route
      path="/admin/context-manager"
      element={<ContextManagerPage />}
    />
  </>
);
