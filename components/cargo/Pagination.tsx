'use client';

import { useLang } from '@/lib/i18n/LanguageContext';

const LIMIT_OPTIONS = [10, 20, 50] as const;

interface PaginationProps {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export default function Pagination({
  page,
  limit,
  total,
  onPageChange,
  onLimitChange,
}: PaginationProps) {
  const { t } = useLang();

  const totalPages = Math.ceil(total / limit);
  const from = Math.min((page - 1) * limit + 1, total);
  const to = Math.min(page * limit, total);

  const canPrev = page > 1;
  const canNext = page < totalPages;

  return (
    <div className="bg-white rounded-xl border border-gray-200 px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-sm text-gray-500 order-2 sm:order-1">
        {t.pagination.showing}{' '}
        <span className="font-medium text-gray-900">{from}–{to}</span>{' '}
        {t.pagination.of}{' '}
        <span className="font-medium text-gray-900">{total}</span>{' '}
        {t.pagination.total}
      </p>

      <div className="flex items-center gap-3 order-1 sm:order-2">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 hidden sm:inline">{t.pagination.perPage}:</span>
          <div className="flex rounded-lg border border-gray-200 overflow-hidden">
            {LIMIT_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => onLimitChange(opt)}
                className={`px-3 py-1.5 text-sm font-medium transition-colors border-r border-gray-200 last:border-0 ${
                  opt === limit
                    ? 'bg-[#0b1e3d] text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={!canPrev}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeftIcon />
            <span className="hidden sm:inline">{t.pagination.prev}</span>
          </button>

          <div className="px-3 py-1.5 rounded-lg border border-[#0b1e3d] bg-[#0b1e3d] text-white text-sm font-semibold min-w-[36px] text-center">
            {page}
          </div>

          {totalPages > 1 && (
            <span className="text-sm text-gray-400 px-1">/ {totalPages}</span>
          )}

          <button
            onClick={() => onPageChange(page + 1)}
            disabled={!canNext}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <span className="hidden sm:inline">{t.pagination.next}</span>
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

function ChevronLeftIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}
