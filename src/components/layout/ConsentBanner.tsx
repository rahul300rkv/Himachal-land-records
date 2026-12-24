'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';

const STORAGE_KEY = 'himland_consent_v1';

type ConsentValue = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function pushConsentUpdate(value: ConsentValue) {
  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ??
    function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  gtag('consent', 'update', {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  });
}

export function ConsentBanner() {
  const locale = useLocale();
  const hi = locale === 'hi';
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved !== 'granted' && saved !== 'denied') {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  if (!visible) return null;

  function choose(value: ConsentValue) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage failures (e.g. private browsing restrictions).
    }
    pushConsentUpdate(value);
    setVisible(false);
  }

  return (
    <aside
      aria-label={hi ? 'कुकी और विज्ञापन सहमति' : 'Cookie and ad consent'}
      className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 mx-auto max-w-2xl rounded-xl border border-[#D8E0E6] bg-[#f7f6f2] p-4 shadow-[0_12px_32px_rgba(42,16,45,0.16)] lg:bottom-5 lg:left-5 lg:right-auto lg:mx-0"
    >
      <p className="text-xs leading-relaxed text-[#2B102D] sm:text-sm">
        {hi
          ? 'हम वेबसाइट एनालिटिक्स और विज्ञापनों के लिए कुकीज़ (Google Analytics / AdSense) का उपयोग करते हैं। आप अपनी पसंद चुन सकते हैं या '
          : 'We use cookies for analytics and advertising (Google Analytics / AdSense). You can choose your preference or read our '}
        <Link href="/privacy" className="font-semibold text-[#2B102D] underline underline-offset-2 hover:text-[#7D5808]">
          {hi ? 'गोपनीयता नीति' : 'Privacy Policy'}
        </Link>
        {hi ? ' पढ़ सकते हैं।' : '.'}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => choose('granted')}
          className="inline-flex min-h-9 items-center justify-center rounded-lg bg-[#2B102D] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#49224d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C2E] focus-visible:ring-offset-2 sm:text-sm"
        >
          {hi ? 'सभी स्वीकार करें' : 'Accept'}
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="inline-flex min-h-9 items-center justify-center rounded-lg border border-[#D8E0E6] bg-white px-4 py-1.5 text-xs font-semibold text-[#2B102D] transition-colors hover:border-[#2B102D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A67C2E] focus-visible:ring-offset-2 sm:text-sm"
        >
          {hi ? 'केवल आवश्यक' : 'Essential only'}
        </button>
      </div>
    </aside>
  );
}
