'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { fetchCargos } from '@/lib/api/cargo';
import { useLang } from '@/lib/i18n/LanguageContext';
import { useFavoritesContext } from '@/lib/context/FavoritesContext';
import { useDebounce } from '@/lib/hooks/useDebounce';
import {
  DEFAULT_FILTERS,
  DEFAULT_SORT,
  DEFAULT_LIMIT,
  VALID_LIMITS,
  type ValidLimit,
} from '@/lib/constants/cargo';
import type { Cargo, CargoFilters } from '@/lib/types/cargo';
import FilterPanel from './FilterPanel';
import CargoTable from './CargoTable';
import Pagination from './Pagination';

export default function CargoListClient() {
  const { t } = useLang();
  const { isFavorited } = useFavoritesContext();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const abortRef = useRef<AbortController | null>(null);

  const page = Math.max(1, Number(searchParams.get('page') ?? 1));
  const limit: ValidLimit = VALID_LIMITS.includes(Number(searchParams.get('limit')) as ValidLimit)
    ? (Number(searchParams.get('limit')) as ValidLimit)
    : DEFAULT_LIMIT;
  const sort = searchParams.get('sort') ?? DEFAULT_SORT;

  const [items, setItems] = useState<Cargo[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<CargoFilters>({ ...DEFAULT_FILTERS, sort });

  const debouncedSearch = useDebounce(searchQuery, 300);

  const pushParams = useCallback(
    (updates: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        value ? params.set(key, value) : params.delete(key);
      }
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, router, pathname],
  );

  const loadCargos = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const hasData = items.length > 0;
    if (hasData) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const response = await fetchCargos({ page, limit, sort }, controller.signal);
      setItems(response.data.items);
      setTotal(response.data.total);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setError(err instanceof Error ? err.message : 'Unknown error');
      setItems([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [page, limit, sort]);

  useEffect(() => {
    loadCargos();
    return () => abortRef.current?.abort();
  }, [loadCargos]);

  const filteredItems = useMemo(() => {
    return items.filter((cargo) => {
      const loadPoint = cargo.route_points.find((p) => p.is_main_load);
      const unloadPoint = cargo.route_points.find((p) => p.is_main_unload);

      if (filters.fromCity && loadPoint) {
        const q = filters.fromCity.toLowerCase();
        const match =
          loadPoint.city_code.toLowerCase().includes(q) ||
          loadPoint.city_name.toLowerCase().includes(q);
        if (!match) return false;
      }

      if (filters.toCity && unloadPoint) {
        const q = filters.toCity.toLowerCase();
        const match =
          unloadPoint.city_code.toLowerCase().includes(q) ||
          unloadPoint.city_name.toLowerCase().includes(q);
        if (!match) return false;
      }

      if (filters.transport) {
        const match =
          cargo.truck_type === filters.transport ||
          cargo.trailer_plate_type === filters.transport;
        if (!match) return false;
      }

      if (filters.weightMin && cargo.weight < Number(filters.weightMin)) return false;
      if (filters.weightMax && cargo.weight > Number(filters.weightMax)) return false;

      if (filters.isFavorite && !isFavorited(cargo.id)) return false;

      if (debouncedSearch) {
        const q = debouncedSearch.toLowerCase();
        const matchesName = cargo.name.toLowerCase().includes(q);
        const matchesContact = cargo.contact_name.toLowerCase().includes(q);
        const matchesCity =
          loadPoint?.city_name.toLowerCase().includes(q) ||
          unloadPoint?.city_name.toLowerCase().includes(q);
        if (!matchesName && !matchesContact && !matchesCity) return false;
      }

      return true;
    });
  }, [items, filters, debouncedSearch, isFavorited]);

  function handlePageChange(newPage: number) {
    pushParams({ page: String(newPage) });
  }

  function handleLimitChange(newLimit: number) {
    pushParams({ limit: String(newLimit), page: '1' });
  }

  function handleSortChange(newSort: string) {
    setFilters((prev) => ({ ...prev, sort: newSort }));
    pushParams({ sort: newSort, page: '1' });
  }

  function handleReset() {
    setFilters({ ...DEFAULT_FILTERS });
    setSearchQuery('');
    pushParams({ page: '1', sort: DEFAULT_SORT, limit: String(DEFAULT_LIMIT) });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <nav className="flex items-center gap-1.5 text-xs text-gray-400 mb-1.5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-gray-600 transition-colors">
              {t.page.home}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-gray-600">{t.page.allCargos}</span>
          </nav>
          <h1 className="text-2xl font-bold text-[#0b1e3d]">{t.page.allCargos}</h1>
        </div>

        <div className="relative w-full sm:w-64">
          <input
            type="search"
            placeholder={t.page.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-3 pr-9 border border-gray-300 rounded-lg text-sm placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#00a651]/30 focus:border-[#00a651] transition-colors"
          />
          <SearchIcon />
        </div>
      </div>

      <FilterPanel
        filters={filters}
        onFiltersChange={setFilters}
        onSortChange={handleSortChange}
        onReset={handleReset}
      />

      <div className="relative space-y-4">
        {refreshing && (
          <div className="absolute -top-1 left-0 right-0 h-0.5 overflow-hidden rounded-full">
            <div className="h-full w-1/3 bg-[#00a651] animate-[slide_1s_ease-in-out_infinite]" />
          </div>
        )}

        <div
          className="transition-opacity duration-300 ease-in-out space-y-4"
          style={{ opacity: refreshing ? 0.45 : 1 }}
        >
          <CargoTable
            items={filteredItems}
            loading={loading}
            error={error}
            onRetry={loadCargos}
          />

          {!loading && !error && total > 0 && (
            <Pagination
              page={page}
              limit={limit}
              total={total}
              onPageChange={handlePageChange}
              onLimitChange={handleLimitChange}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function SearchIcon() {
  return (
    <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    </span>
  );
}
