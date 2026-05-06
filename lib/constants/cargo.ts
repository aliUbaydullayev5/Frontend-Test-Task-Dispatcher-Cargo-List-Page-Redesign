import type { CargoFilters } from '@/lib/types/cargo';

export const VALID_LIMITS = [10, 20, 50] as const;
export type ValidLimit = (typeof VALID_LIMITS)[number];

export const DEFAULT_SORT = 'created_at:desc';
export const DEFAULT_LIMIT: ValidLimit = 20;

export const DEFAULT_FILTERS: CargoFilters = {
  fromCity: '',
  toCity: '',
  transport: '',
  weightMin: '',
  weightMax: '',
  dateFrom: '',
  dateTo: '',
  hasOffers: false,
  isFavorite: false,
  sort: DEFAULT_SORT,
};

export const TRANSPORT_OPTIONS = [
  { value: 'TENT', truckKey: 'TENT' },
  { value: 'FLATBED', truckKey: 'FLATBED' },
  { value: 'REF', truckKey: 'REF' },
  { value: 'BOX', trailerKey: 'BOX' },
  { value: 'LOWBED', trailerKey: 'LOWBED' },
  { value: 'CAR_CARRIER', trailerKey: 'CAR_CARRIER' },
] as const;

export const SORT_OPTIONS = [
  { value: 'created_at:desc', labelKey: 'sortNew' },
  { value: 'created_at:asc', labelKey: 'sortOld' },
] as const;
