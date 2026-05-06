'use client';

import { useLang } from '@/lib/i18n/LanguageContext';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-white border-t border-gray-200 mt-8">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          <div>
            <p className="text-sm font-semibold text-gray-900 mb-3">{t.footer.useful}</p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-[#00a651] transition-colors">
                  {t.footer.distance}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-[#00a651] transition-colors">
                  {t.footer.updates}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900 mb-3">{t.footer.contacts}</p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-[#00a651] transition-colors">
                  {t.footer.about}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-[#00a651] transition-colors">
                  {t.footer.contactInfo}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900 mb-3">{t.footer.info}</p>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-[#00a651] transition-colors">
                  {t.footer.privacy}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-500 hover:text-[#00a651] transition-colors">
                  {t.footer.sitemap}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-gray-500 mb-3">{t.footer.mobileApp}</p>
            <div className="flex gap-3">
              <AppStoreBadge />
              <GooglePlayBadge />
            </div>
          </div>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-2">
              <svg width="22" height="22" viewBox="0 0 30 30" fill="none" aria-hidden="true">
                <path d="M15 3C8.37 3 3 8.37 3 15s5.37 12 12 12 12-5.37 12-12S21.63 3 15 3z" fill="#00a651" opacity="0.12" />
                <path d="M20 10.5C20 9.12 18.88 8 17.5 8h-4C11.57 8 10 9.57 10 11.5S11.57 15 13.5 15H17c1.66 0 3 1.34 3 3s-1.34 3-3 3h-7" stroke="#00a651" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[#0b1e3d] font-bold text-lg">sarbon</span>
            </div>
            <p className="text-xs text-gray-400">{t.footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function AppStoreBadge() {
  return (
    <a
      href="#"
      className="flex items-center gap-2 bg-black text-white rounded-lg px-3 py-1.5 hover:bg-gray-800 transition-colors"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
      <div>
        <p className="text-[8px] leading-none opacity-80">Download on the</p>
        <p className="text-xs font-semibold leading-none">App Store</p>
      </div>
    </a>
  );
}

function GooglePlayBadge() {
  return (
    <a
      href="#"
      className="flex items-center gap-2 bg-black text-white rounded-lg px-3 py-1.5 hover:bg-gray-800 transition-colors"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
        <path d="M3.18 23.76c.37.21.8.24 1.2.08l12.15-6.92L13.6 14l-10.42 9.76zm-1.77-19.79A1.98 1.98 0 0 0 1 5.23v13.54c0 .59.24 1.12.63 1.5L14.2 12 1.41 3.97zM20.1 10.28l-2.85-1.63L13.6 12l3.65 3.35 2.86-1.63c.82-.47.82-1.98-.01-2.44zm-16.92-6.8l12.18 6.92-2.93 2.93-9.25-9.85z" />
      </svg>
      <div>
        <p className="text-[8px] leading-none opacity-80">GET IT ON</p>
        <p className="text-xs font-semibold leading-none">Google Play</p>
      </div>
    </a>
  );
}
