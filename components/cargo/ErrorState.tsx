'use client';

import { useLang } from '@/lib/i18n/LanguageContext';

interface ErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  const { t } = useLang();

  return (
    <div className="bg-white rounded-xl border border-gray-200 py-16 px-6 flex flex-col items-center justify-center text-center">
      <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mb-4">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ef4444"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>

      <h3 className="text-base font-semibold text-gray-900 mb-1">
        {t.states.error}
      </h3>
      <p className="text-sm text-gray-500 mb-6 max-w-xs">
        {message ?? t.states.errorDesc}
      </p>

      <button
        onClick={onRetry}
        className="flex items-center gap-2 px-5 py-2 bg-[#0b1e3d] text-white text-sm font-medium rounded-lg hover:bg-[#162d5a] transition-colors"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="1 4 1 10 7 10" />
          <path d="M3.51 15a9 9 0 1 0 .49-3.95" />
        </svg>
        {t.states.retry}
      </button>
    </div>
  );
}
