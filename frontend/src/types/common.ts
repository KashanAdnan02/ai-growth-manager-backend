export type EntityId = string;

export type Nullable<T> = T | null;

export type SortOrder = 'asc' | 'desc';

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export interface Timestamped {
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface SelectOption<TValue = string> {
  readonly label: string;
  readonly value: TValue;
  readonly disabled?: boolean;
}
