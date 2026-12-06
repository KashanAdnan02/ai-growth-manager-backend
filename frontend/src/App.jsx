import { ROUTES } from "./app/config/routes";
import { RouterProvider } from "./app/router/RouterProvider";
import { useRouter } from "./app/router/routerContext";
import LandingPage from "./features/marketing/pages/LandingPage";
import PricingPage from "./features/marketing/pages/PricingPage";
import LoginPage from "./features/auth/pages/LoginPage";
import RegisterPage from "./features/auth/pages/RegisterPage";
import ForgotPasswordPage from "./features/auth/pages/ForgotPasswordPage";
import CheckInboxPage from "./features/auth/pages/CheckInboxPage";
import ResetPasswordPage from "./features/auth/pages/ResetPasswordPage";
import DashboardPage from "./features/dashboard/pages/DashboardPage";
import BrandProfilePage from "./features/brand-profile/pages/BrandProfilePage";
import ProfileOptimizationPage from "./features/brand-profile/pages/ProfileOptimizationPage";
import ContentStudioPage from "./features/content-studio/pages/ContentStudioPage";
import ContentResearchPage from "./features/content-research/pages/ContentResearchPage";
import ContentCalendarPage from "./features/content-calendar/pages/ContentCalendarPage";
import PostsPage from "./features/posts/pages/PostsPage";
import SocialAccountsPage from "./features/social-accounts/pages/SocialAccountsPage";
import PublishingPage from "./features/publishing/pages/PublishingPage";
import AnalyticsPage from "./features/analytics/pages/AnalyticsPage";
import RecommendationsPage from "./features/recommendations/pages/RecommendationsPage";
import ReportsPage from "./features/reports/pages/ReportsPage";
import SettingsPage from "./features/settings/pages/SettingsPage";
import AdminPage from "./features/admin/pages/AdminPage";

const ROUTE_MAP = {
  [ROUTES.ROOT]: LandingPage,
  [ROUTES.PRICING]: PricingPage,
  [ROUTES.AUTH.LOGIN]: LoginPage,
  [ROUTES.AUTH.REGISTER]: RegisterPage,
  [ROUTES.AUTH.FORGOT_PASSWORD]: ForgotPasswordPage,
  "/auth/check-inbox": CheckInboxPage,
  "/auth/reset-password": ResetPasswordPage,
  [ROUTES.DASHBOARD]: DashboardPage,
  [ROUTES.BRAND_PROFILE]: BrandProfilePage,
  [ROUTES.PROFILE_OPTIMIZATION]: ProfileOptimizationPage,
  [ROUTES.CONTENT_STUDIO]: ContentStudioPage,
  [ROUTES.CONTENT_RESEARCH]: ContentResearchPage,
  [ROUTES.CONTENT_CALENDAR]: ContentCalendarPage,
  [ROUTES.POSTS]: PostsPage,
  [ROUTES.SOCIAL_ACCOUNTS]: SocialAccountsPage,
  [ROUTES.PUBLISHING]: PublishingPage,
  [ROUTES.ANALYTICS]: AnalyticsPage,
  [ROUTES.RECOMMENDATIONS]: RecommendationsPage,
  [ROUTES.REPORTS]: ReportsPage,
  [ROUTES.SETTINGS]: SettingsPage,
  [ROUTES.ADMIN]: AdminPage,
};

function AppRoutes() {
  const { pathname } = useRouter();
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const PageComponent = ROUTE_MAP[normalizedPath] || LandingPage;
  return <PageComponent />;
}

function App() {
  return (
    <RouterProvider>
      <AppRoutes />
    </RouterProvider>
  );
}

export default App;
