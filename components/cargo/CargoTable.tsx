'use client';

import { useLang } from '@/lib/i18n/LanguageContext';
import type { Cargo } from '@/lib/types/cargo';
import CargoRow from './CargoRow';
import EmptyState from './EmptyState';
import ErrorState from './ErrorState';

const TABLE_HEADERS = [
  { key: 'from', width: 'w-[14%]' },
  { key: 'to', width: 'w-[14%]' },
  { key: 'price', width: 'w-[11%]' },
  { key: 'cargo', width: 'w-[22%]' },
  { key: 'transport', width: 'w-[22%]' },
  { key: 'customer', width: 'w-[14%]' },
] as const;

interface CargoTableProps {
  items: Cargo[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onLikeToggle?: (id: string) => void;
}

export default function CargoTable({
  items,
  loading,
  error,
  onRetry,
}: CargoTableProps) {
  const { t } = useLang();

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              {TABLE_HEADERS.map(({ key, width }) => (
                <th
                  key={key}
                  className={`${width} px-4 py-3 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider`}
                >
                  {t.table[key]}
                </th>
              ))}
              <th className="w-[3%] px-4 py-3" aria-label="Actions" />
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <TableRowSkeleton rows={6} cols={7} />
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={7}>
                  <EmptyState />
                </td>
              </tr>
            ) : (
              items.map((cargo) => (
                <CargoRow key={cargo.id} cargo={cargo} />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TableRowSkeleton({ rows, cols }: { rows: number; cols: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <tr key={rowIdx} className="border-b border-gray-100 last:border-0 animate-pulse">
          {Array.from({ length: cols }).map((_, colIdx) => (
            <td key={colIdx} className="px-4 py-4">
              <div className="space-y-2">
                <div className="h-4 bg-gray-100 rounded w-4/5" />
                <div className="h-3 bg-gray-100 rounded w-3/5" />
              </div>
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
