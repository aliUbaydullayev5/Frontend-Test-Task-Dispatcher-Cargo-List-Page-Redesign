'use client';

import { useMemo, useState, useRef, useEffect } from 'react';
import { useLang } from '@/lib/i18n/LanguageContext';
import { useFavoritesContext } from '@/lib/context/FavoritesContext';
import { Tooltip } from '@/components/ui/Tooltip';
import type { Cargo, RoutePoint } from '@/lib/types/cargo';
import {
  getFlagEmoji,
  getISO3,
  formatDate,
  formatCurrency,
  getInitials,
  getAvatarColor,
} from '@/lib/utils/helpers';

interface CargoRowProps {
  cargo: Cargo;
}

export default function CargoRow({ cargo }: CargoRowProps) {
  const { t, lang } = useLang();
  const { isFavorited, toggle } = useFavoritesContext();
  const liked = isFavorited(cargo.id);

  const loadPoint = useMemo(
    () => cargo.route_points.find((p) => p.is_main_load),
    [cargo.route_points],
  );
  const unloadPoint = useMemo(
    () => cargo.route_points.find((p) => p.is_main_unload),
    [cargo.route_points],
  );

  const cargoTypeName = useMemo(() => {
    if (!cargo.cargo_type) return null;
    const nameMap = { ru: cargo.cargo_type.name_ru, en: cargo.cargo_type.name_en };
    return nameMap[lang as keyof typeof nameMap] ?? cargo.cargo_type.name_uz;
  }, [cargo.cargo_type, lang]);

  const paymentLabel = cargo.payment.is_negotiable
    ? t.payment.negotiable
    : (t.payment[cargo.payment.prepayment_type as keyof typeof t.payment] ??
      cargo.payment.prepayment_type);

  const transportLabel = [
    t.truck[cargo.truck_type as keyof typeof t.truck] ?? cargo.truck_type,
    t.powerType[cargo.power_plate_type as keyof typeof t.powerType] ?? cargo.power_plate_type,
    t.trailer[cargo.trailer_plate_type as keyof typeof t.trailer] ?? cargo.trailer_plate_type,
  ]
    .filter(Boolean)
    .join(' / ');

  const initials = getInitials(cargo.contact_name);
  const avatarColor = getAvatarColor(cargo.contact_name);

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50/60 transition-colors group">
      <td className="px-4 py-3.5 align-top">
        <RouteCell point={loadPoint} />
      </td>

      <td className="px-4 py-3.5 align-top">
        <RouteCell point={unloadPoint} />
      </td>

      <td className="px-4 py-3.5 align-top">
        {cargo.payment.price_request ? (
          <span className="text-sm text-gray-400 italic">{t.states.noData}</span>
        ) : (
          <>
            <p className="text-sm font-bold text-[#16a34a] whitespace-nowrap">
              {formatCurrency(cargo.payment.total_amount, cargo.payment.total_currency)}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">{paymentLabel}</p>
          </>
        )}
      </td>

      <td className="px-4 py-3.5 align-top">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-xs text-gray-600 whitespace-nowrap">
              <WeightIcon />
              {cargo.weight} t
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-600 whitespace-nowrap">
              <BoxIcon />
              {cargo.volume} m³
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1">
            {cargoTypeName && (
              <span className="text-xs text-gray-700">{cargoTypeName}</span>
            )}
            {cargo.shipment_type && (
              <>
                <span className="text-gray-300" aria-hidden="true">•</span>
                <span className="text-xs font-medium text-gray-500">
                  {cargo.shipment_type}
                </span>
              </>
            )}
          </div>
        </div>
      </td>

      <td className="px-4 py-3.5 align-top">
        <div className="space-y-1">
          <div className="flex items-start gap-1.5">
            <TruckIcon className="text-gray-400 mt-0.5 shrink-0" />
            <span className="text-xs text-gray-700">{transportLabel}</span>
          </div>
          {cargo.loading_types.length > 0 && (
            <div className="pl-5 space-y-0.5">
              {cargo.loading_types.map((type) => (
                <div key={type} className="flex items-center gap-1">
                  <LoadIcon />
                  <span className="text-xs text-[#3b82f6]">
                    {t.loadingType[type as keyof typeof t.loadingType] ?? type}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </td>

      <td className="px-4 py-3.5 align-top">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ backgroundColor: avatarColor }}
            aria-hidden="true"
          >
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {cargo.contact_name}
            </p>
            <p className="text-xs text-gray-500 truncate">{cargo.contact_phone}</p>
          </div>
        </div>
      </td>

      <td className="px-4 py-3.5 align-top">
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Tooltip content={liked ? t.states.removeFromFavorites : t.states.addToFavorites}>
            <button
              onClick={() => toggle(cargo.id)}
              aria-label={liked ? t.states.removeFromFavorites : t.states.addToFavorites}
              className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-gray-100 transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill={liked ? '#ef4444' : 'none'}
                stroke={liked ? '#ef4444' : '#9ca3af'}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="transition-all duration-200"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </Tooltip>

          <SharePopover cargoId={cargo.id} />
        </div>
      </td>
    </tr>
  );
}

function RouteCell({ point }: { point: RoutePoint | undefined }) {
  if (!point) return <span className="text-xs text-gray-400">—</span>;

  return (
    <div>
      <div className="flex items-center gap-1.5">
        <span className="text-base leading-none" aria-hidden="true">
          {getFlagEmoji(point.country_code)}
        </span>
        <span className="text-xs font-medium text-gray-500 uppercase">
          {getISO3(point.country_code)}
        </span>
        <span className="text-sm font-bold text-gray-900">{point.city_code}</span>
      </div>
      <p className="text-xs text-gray-500 mt-0.5">{formatDate(point.date)}</p>
    </div>
  );
}

function WeightIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="5" r="3" />
      <path d="M6.5 8h11l1 12H5.5L6.5 8z" />
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    </svg>
  );
}

function TruckIcon({ className = '' }: { className?: string }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="1" y="3" width="15" height="13" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

function LoadIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 16 12 12 8 16" />
      <line x1="12" y1="12" x2="12" y2="21" />
      <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
    </svg>
  );
}

function SharePopover({ cargoId }: { cargoId: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [open]);

  const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/dispatcher/cargo/${cargoId}`;

  function copyLink() {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => { setCopied(false); setOpen(false); }, 1500);
    });
  }

  function shareVia(platform: 'telegram' | 'whatsapp') {
    const encoded = encodeURIComponent(shareUrl);
    const urls = {
      telegram: `https://t.me/share/url?url=${encoded}`,
      whatsapp: `https://wa.me/?text=${encoded}`,
    };
    window.open(urls[platform], '_blank', 'noopener,noreferrer');
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Share"
        className={`w-7 h-7 flex items-center justify-center rounded-md transition-colors ${
          open ? 'bg-gray-100 text-gray-700' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-700'
        }`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 bottom-full mb-2 z-50 w-44 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden popover-enter">
          <div className="px-3 py-2 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Share</p>
          </div>

          <div className="p-1.5 space-y-0.5">
            <button
              onClick={() => shareVia('telegram')}
              className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-gray-700 hover:bg-[#0088cc]/8 hover:text-[#0088cc] transition-colors group"
            >
              <span className="w-6 h-6 rounded-md bg-[#0088cc] flex items-center justify-center shrink-0">
                <TelegramIcon />
              </span>
              Telegram
            </button>

            <button
              onClick={() => shareVia('whatsapp')}
              className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-gray-700 hover:bg-[#25d366]/8 hover:text-[#128c4a] transition-colors"
            >
              <span className="w-6 h-6 rounded-md bg-[#25d366] flex items-center justify-center shrink-0">
                <WhatsappIcon />
              </span>
              WhatsApp
            </button>

            <button
              onClick={copyLink}
              className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <span className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors ${copied ? 'bg-[#00a651]' : 'bg-gray-100'}`}>
                {copied ? <CheckIcon /> : <CopyLinkIcon />}
              </span>
              {copied ? 'Copied!' : 'Copy link'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function TelegramIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="white" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
    </svg>
  );
}

function CopyLinkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
