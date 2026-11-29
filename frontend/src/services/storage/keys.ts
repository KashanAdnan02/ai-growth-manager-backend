/**
 * Centralized browser storage keys to avoid collisions across feature modules.
 */
export const STORAGE_KEYS = {
  THEME: 'agm:theme',
  SIDEBAR_COLLAPSED: 'agm:sidebar-collapsed',
  ACTIVE_WORKSPACE_ID: 'agm:active-workspace-id',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
