// Languages of the site. German lives at the root (taxikules.de/...), every other
// language under its own prefix (/en/, /ru/, /ar/). All wording lives in one file
// per language next to this one; prices, phone numbers and the address stay in
// src/data/business.ts so they only ever need changing in one place.

import de from "./de";
import en from "./en";
import ru from "./ru";
import ar from "./ar";

export const locales = ["de", "en", "ru", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "de";

export const localeInfo: Record<
  Locale,
  { label: string; dir: "ltr" | "rtl"; ogLocale: string; intl: string; nameInGerman: string }
> = {
  de: { label: "Deutsch", dir: "ltr", ogLocale: "de_DE", intl: "de-DE", nameInGerman: "Deutsch" },
  en: { label: "English", dir: "ltr", ogLocale: "en_GB", intl: "en-GB", nameInGerman: "Englisch" },
  ru: { label: "Русский", dir: "ltr", ogLocale: "ru_RU", intl: "ru-RU", nameInGerman: "Russisch" },
  // Latin digits: prices and phone numbers stay readable for everyone.
  ar: { label: "العربية", dir: "rtl", ogLocale: "ar_AR", intl: "ar-u-nu-latn", nameInGerman: "Arabisch" },
};

const dictionaries = { de, en, ru, ar };

export type Dict = typeof de;

export function useTranslations(locale: Locale): Dict {
  return dictionaries[locale];
}

/** The language of the page at this URL. */
export function getLocale(url: URL): Locale {
  const first = url.pathname.split("/")[1] as Locale;
  return locales.includes(first) && first !== defaultLocale ? first : defaultLocale;
}

/** The path without its language prefix, e.g. "/en/leistungen/kurierfahrten" → "/leistungen/kurierfahrten". */
export function stripLocale(pathname: string): string {
  const parts = pathname.split("/");
  if (locales.includes(parts[1] as Locale) && parts[1] !== defaultLocale) {
    const rest = "/" + parts.slice(2).join("/");
    return rest.replace(/\/{2,}/g, "/");
  }
  return pathname || "/";
}

/** A site path in the given language: localePath("en", "/#preise") → "/en/#preise". */
export function localePath(locale: Locale, path = "/"): string {
  if (locale === defaultLocale) return path;
  return `/${locale}${path.startsWith("/") ? path : "/" + path}`;
}

/** Languages other than German, for getStaticPaths. */
export const translatedLocales = locales.filter((l) => l !== defaultLocale);

export function formatEuro(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(localeInfo[locale].intl, { style: "currency", currency: "EUR" }).format(amount);
}
