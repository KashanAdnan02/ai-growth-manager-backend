export interface AppEnv {
  readonly apiBaseUrl: string;
  readonly appEnv: 'development' | 'staging' | 'production';
  readonly enableMockData: boolean;
}

export const ENV_KEYS = {
  API_BASE_URL: 'VITE_API_BASE_URL',
  APP_ENV: 'VITE_APP_ENV',
  ENABLE_MOCK_DATA: 'VITE_ENABLE_MOCK_DATA',
} as const;
