/**
 * Supported and planned social platform identifiers.
 * Extending this union + PLATFORM_REGISTRY enables multi-channel support
 * across social-accounts, publishing, and analytics without structural rewrites.
 */
export type SocialPlatform = 'linkedin' | 'x' | 'facebook' | 'instagram';

export type PlatformCapability =
  | 'text_post'
  | 'media_post'
  | 'carousel'
  | 'scheduling'
  | 'analytics';
