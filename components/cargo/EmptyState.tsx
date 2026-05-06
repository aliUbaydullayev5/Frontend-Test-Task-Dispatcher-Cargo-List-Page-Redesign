'use client';

import { useLang } from '@/lib/i18n/LanguageContext';

export default function EmptyState() {
  const { t } = useLang();

  return (
    <div className="bg-white rounded-xl border border-gray-200 py-16 px-6 flex flex-col items-center justify-center text-center">
      <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#9ca3af"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      </div>

      <h3 className="text-base font-semibold text-gray-900 mb-1">
        {t.states.empty}
      </h3>
      <p className="text-sm text-gray-500 max-w-xs">
        {t.states.emptyDesc}
      </p>
    </div>
  );
}
