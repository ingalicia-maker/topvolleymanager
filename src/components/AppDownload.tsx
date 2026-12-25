import { useTranslation } from 'react-i18next';
import { Capacitor } from '@capacitor/core';
import logoMark from '@/assets/logo-mark.png';

const APP_STORE_PATH = 'app/top-volley-manager/id6800690487';
// On the web, Apple's country-less link shows the page in English, so each language gets its storefront
const APP_STORE_URLS: Record<string, string> = {
  es: `https://apps.apple.com/es/${APP_STORE_PATH}`,
  en: `https://apps.apple.com/${APP_STORE_PATH}`,
  it: `https://apps.apple.com/it/${APP_STORE_PATH}`,
};
const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.topvolleymanager.app';
const APP_STORE_BADGE_LOCALES: Record<string, string> = { es: 'es-es', en: 'en-us', it: 'it-it' };

/** Landing block linking to the published iOS and Android apps, with the official store badges. */
export function AppDownload() {
  const { t, i18n } = useTranslation();

  // Pointless inside the app itself, and Apple rejects apps that mention other stores
  if (Capacitor.isNativePlatform()) return null;

  const current = i18n.language.split('-')[0];
  const lang = current in APP_STORE_BADGE_LOCALES ? current : 'es';

  return (
    <section id="app" className="pb-16 sm:pb-24 px-4">
      <div className="container mx-auto">
        <div className="max-w-5xl mx-auto rounded-3xl border border-primary/20 bg-gradient-to-r from-primary/10 via-primary/5 to-background p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="h-20 w-20 shrink-0 rounded-2xl bg-background shadow-md flex items-center justify-center">
              <img src={logoMark} alt="" className="w-14 h-auto" />
            </div>
            <div className="sm:text-left">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">{t('landing.app.title')}</h2>
              <p className="text-muted-foreground max-w-md">{t('landing.app.subtitle')}</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-center gap-4 shrink-0">
            <a
              href={APP_STORE_URLS[lang]}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg transition-transform hover:scale-105"
            >
              <img
                src={`https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/${APP_STORE_BADGE_LOCALES[lang]}?size=250x83`}
                alt={t('landing.app.appStore')}
                width={150}
                height={50}
                className="h-[50px] w-[150px] max-w-none"
              />
            </a>
            <a
              href={`${GOOGLE_PLAY_URL}&hl=${lang}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg transition-transform hover:scale-105"
            >
              {/* Google's images have a transparent margin that differs in English: the negative margins even out both badges */}
              <img
                src={`https://play.google.com/intl/en_us/badges/static/images/badges/${lang}_badge_web_generic.png`}
                alt={t('landing.app.googlePlay')}
                className={`max-w-none ${lang === 'en' ? 'h-[74px] w-[191px] -m-3' : 'h-[65px] w-[168px] -my-[7.5px]'}`}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
