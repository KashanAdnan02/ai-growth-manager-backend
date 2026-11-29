import type { PlatformCapability, SocialPlatform } from '../types/platform';

export interface PlatformDescriptor {
  readonly id: SocialPlatform;
  readonly label: string;
  readonly enabled: boolean;
  readonly capabilities: readonly PlatformCapability[];
}

export const PLATFORM_REGISTRY: Record<SocialPlatform, PlatformDescriptor> = {
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    enabled: true,
    capabilities: ['text_post', 'media_post', 'carousel', 'scheduling', 'analytics'],
  },
  x: {
    id: 'x',
    label: 'X (Twitter)',
    enabled: false,
    capabilities: ['text_post', 'media_post', 'scheduling', 'analytics'],
  },
  facebook: {
    id: 'facebook',
    label: 'Facebook',
    enabled: false,
    capabilities: ['text_post', 'media_post', 'scheduling', 'analytics'],
  },
  instagram: {
    id: 'instagram',
    label: 'Instagram',
    enabled: false,
    capabilities: ['media_post', 'carousel', 'scheduling', 'analytics'],
  },
} as const;
