/**
 * Centralized application route path constants.
 * Keeps navigation links and lazy router definitions decoupled from hardcoded strings.
 */
export const ROUTES = {
  ROOT: '/',
  PRICING: '/pricing',
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
  },
  DASHBOARD: '/dashboard',
  BRAND_PROFILE: '/brand-profile',
  PROFILE_OPTIMIZATION: '/brand-profile/optimization',
  CONTENT_STUDIO: '/content-studio',
  CONTENT_RESEARCH: '/content-research',
  CONTENT_CALENDAR: '/content-calendar',
  POSTS: '/posts',
  SOCIAL_ACCOUNTS: '/social-accounts',
  PUBLISHING: '/publishing',
  ANALYTICS: '/analytics',
  RECOMMENDATIONS: '/recommendations',
  REPORTS: '/reports',
  SETTINGS: '/settings',
  ADMIN: '/admin',
} as const;
