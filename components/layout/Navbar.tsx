"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLang } from "@/lib/i18n/LanguageContext";
import type { Lang } from "@/lib/i18n/translations";

const NAV_LINKS = [
  { key: "dashboard", href: "/dashboard" },
  { key: "cargos", href: "/dispatcher/cargo" },
  { key: "myCargos", href: "/my-cargos" },
  { key: "offers", href: "/offers" },
  { key: "trips", href: "/trips" },
  { key: "drivers", href: "/drivers" },
  { key: "gps", href: "/gps" },
] as const;

const LANG_OPTIONS: { value: Lang; label: string; flag: string }[] = [
  { value: "uz", label: "Uz", flag: "🇺🇿" },
  { value: "ru", label: "Ru", flag: "🇷🇺" },
  { value: "en", label: "En", flag: "🇬🇧" },
];

export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentLang =
    LANG_OPTIONS.find((o) => o.value === lang) ?? LANG_OPTIONS[0];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-8">
            <Link href="/dispatcher/cargo" className="flex items-center shrink-0">
              <img
                src="/sarbon-logo.png"
                alt="Sarbon"
                style={{ height: 36, width: "auto" }}
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map(({ key, href }) => {
                const isActive =
                  pathname === href || pathname.startsWith(href + "/");
                return (
                  <Link
                    key={key}
                    href={href}
                    className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#00a651] font-semibold"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    {t.nav[key as keyof typeof t.nav] ?? key}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="hidden sm:flex w-8 h-8 items-center justify-center rounded-full text-gray-500 hover:text-red-500 hover:bg-gray-100 transition-colors"
              aria-label="Favorites"
            >
              <HeartIcon />
            </button>

            <button
              className="hidden sm:flex w-8 h-8 items-center justify-center rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              aria-label="Notifications"
            >
              <BellIcon />
            </button>

            <div className="relative">
              <button
                onClick={() => setLangOpen((v) => !v)}
                className="flex items-center gap-1.5 px-2 py-1 rounded-md border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <span>{currentLang.flag}</span>
                <span>{currentLang.label}</span>
                <ChevronDownIcon />
              </button>

              {langOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setLangOpen(false)}
                  />
                  <div className="absolute right-0 mt-1 w-28 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                    {LANG_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          setLang(opt.value);
                          setLangOpen(false);
                        }}
                        className={`w-full flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-gray-50 transition-colors ${
                          opt.value === lang
                            ? "text-[#00a651] font-semibold"
                            : "text-gray-700"
                        }`}
                      >
                        <span>{opt.flag}</span>
                        <span>{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#0b1e3d] flex items-center justify-center text-white text-xs font-bold">
                SJ
              </div>
              <div className="hidden md:block">
                <p className="text-xs font-semibold text-gray-900 leading-none">
                  sandjey
                </p>
                <p className="text-xs text-gray-500 leading-none mt-0.5">
                  {t.nav.user}
                </p>
              </div>
            </div>

            <button
              className="lg:hidden w-8 h-8 flex items-center justify-center rounded-md text-gray-500 hover:bg-gray-100"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 py-3 space-y-1">
          {NAV_LINKS.map(({ key, href }) => {
            const isActive =
              pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={key}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-md text-sm font-medium ${
                  isActive
                    ? "text-[#00a651] bg-green-50"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {t.nav[key as keyof typeof t.nav] ?? key}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}

function HeartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
