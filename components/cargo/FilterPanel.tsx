'use client';

import { useLang } from '@/lib/i18n/LanguageContext';
import { TRANSPORT_OPTIONS, SORT_OPTIONS } from '@/lib/constants/cargo';
import type { CargoFilters } from '@/lib/types/cargo';
import type { Translations } from '@/lib/i18n/translations';

interface FilterPanelProps {
  filters: CargoFilters;
  onFiltersChange: (filters: CargoFilters) => void;
  onSortChange: (sort: string) => void;
  onReset: () => void;
}

export default function FilterPanel({
  filters,
  onFiltersChange,
  onSortChange,
  onReset,
}: FilterPanelProps) {
  const { t } = useLang();

  function patch<K extends keyof CargoFilters>(key: K, value: CargoFilters[K]) {
    onFiltersChange({ ...filters, [key]: value });
  }

  const isDirty = Boolean(
    filters.fromCity ||
      filters.toCity ||
      filters.transport ||
      filters.weightMin ||
      filters.weightMax ||
      filters.dateFrom ||
      filters.dateTo ||
      filters.hasOffers ||
      filters.isFavorite,
  );

  const fieldClass =
    'w-full h-9 pl-3 pr-8 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#00a651]/30 focus:border-[#00a651] transition-colors';

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Field label={t.filters.loadingCity}>
          <div className="relative">
            <input
              type="text"
              placeholder={t.filters.from}
              value={filters.fromCity}
              onChange={(e) => patch('fromCity', e.target.value)}
              className={fieldClass}
            />
            <ChevronDown />
          </div>
        </Field>

        <Field label={t.filters.unloadingCity}>
          <div className="relative">
            <input
              type="text"
              placeholder={t.filters.to}
              value={filters.toCity}
              onChange={(e) => patch('toCity', e.target.value)}
              className={fieldClass}
            />
            <ChevronDown />
          </div>
        </Field>

        <Field label={t.filters.transport}>
          <div className="relative">
            <select
              value={filters.transport}
              onChange={(e) => patch('transport', e.target.value)}
              className={`${fieldClass} appearance-none`}
            >
              <option value="">{t.filters.selectTransport}</option>
              {TRANSPORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {resolveTransportLabel(opt, t)}
                </option>
              ))}
            </select>
            <ChevronDown />
          </div>
        </Field>

        <Field label={t.filters.weight}>
          <div className="flex gap-2">
            <input
              type="number"
              placeholder={t.filters.min}
              value={filters.weightMin}
              onChange={(e) => patch('weightMin', e.target.value)}
              min={0}
              className="w-1/2 h-9 px-3 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00a651]/30 focus:border-[#00a651] transition-colors"
            />
            <input
              type="number"
              placeholder={t.filters.max}
              value={filters.weightMax}
              onChange={(e) => patch('weightMax', e.target.value)}
              min={0}
              className="w-1/2 h-9 px-3 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00a651]/30 focus:border-[#00a651] transition-colors"
            />
          </div>
        </Field>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <Field label={t.filters.date} className="flex-1 min-w-[220px]">
          <div className="flex items-center gap-2 h-9 px-3 border border-gray-300 rounded-lg">
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => patch('dateFrom', e.target.value)}
              className="text-sm text-gray-800 border-none outline-none bg-transparent flex-1 min-w-0"
            />
            <span className="text-gray-300 shrink-0" aria-hidden="true">→</span>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => patch('dateTo', e.target.value)}
              className="text-sm text-gray-800 border-none outline-none bg-transparent flex-1 min-w-0"
            />
            <CalendarIcon />
          </div>
        </Field>

        <div className="flex items-center gap-5 h-9">
          <Checkbox
            label={t.filters.hasOffers}
            checked={filters.hasOffers}
            onChange={(v) => patch('hasOffers', v)}
          />
          <Checkbox
            label={t.filters.favorites}
            checked={filters.isFavorite}
            onChange={(v) => patch('isFavorite', v)}
          />
        </div>

        <div className="flex items-end gap-2 ml-auto">
          {isDirty && (
            <button
              onClick={onReset}
              className="h-9 px-3 text-sm text-gray-500 hover:text-gray-800 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {t.filters.clearFilters}
            </button>
          )}

          <div className="relative">
            <select
              value={filters.sort}
              onChange={(e) => onSortChange(e.target.value)}
              className="h-9 pl-3 pr-8 border border-gray-300 rounded-lg text-sm text-gray-700 appearance-none focus:outline-none focus:ring-2 focus:ring-[#00a651]/30 focus:border-[#00a651] transition-colors bg-white max-w-[220px]"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {t.filters[opt.labelKey]}
                </option>
              ))}
            </select>
            <ChevronDown />
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
  className = '',
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs font-medium text-gray-600 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer group">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-gray-300 accent-[#00a651] cursor-pointer"
      />
      <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors select-none">
        {label}
      </span>
    </label>
  );
}

function resolveTransportLabel(
  opt: (typeof TRANSPORT_OPTIONS)[number],
  t: Translations,
): string {
  if ('truckKey' in opt) {
    return t.truck[opt.truckKey as keyof typeof t.truck] ?? opt.value;
  }
  return t.trailer[opt.trailerKey as keyof typeof t.trailer] ?? opt.value;
}

function ChevronDown() {
  return (
    <svg
      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      className="text-gray-400 shrink-0"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
