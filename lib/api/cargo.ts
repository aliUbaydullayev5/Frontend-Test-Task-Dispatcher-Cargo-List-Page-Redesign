import type { CargoListResponse } from '@/lib/types/cargo';
import { DEFAULT_SORT, DEFAULT_LIMIT } from '@/lib/constants/cargo';

export interface FetchCargosParams {
  page: number;
  limit?: number;
  sort?: string;
  status?: string;
}

export async function fetchCargos(
  params: FetchCargosParams,
  signal?: AbortSignal,
): Promise<CargoListResponse> {
  const query = new URLSearchParams({
    page: String(params.page),
    limit: String(params.limit ?? DEFAULT_LIMIT),
    sort: params.sort ?? DEFAULT_SORT,
    status: params.status ?? 'SEARCHING_ALL',
  });

  const response = await fetch(`/api/cargo?${query}`, { signal });

  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return response.json();
}
