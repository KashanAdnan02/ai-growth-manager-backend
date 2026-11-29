export interface ApiError {
  readonly statusCode: number;
  readonly message: string;
  readonly code?: string;
  readonly details?: Record<string, string[]>;
}

export interface ApiResponse<TData> {
  readonly success: boolean;
  readonly data: TData;
  readonly message?: string;
}

export interface PaginationParams {
  readonly page?: number;
  readonly limit?: number;
}

export interface PaginatedResponse<TItem> {
  readonly items: readonly TItem[];
  readonly total: number;
  readonly page: number;
  readonly limit: number;
  readonly totalPages: number;
}
