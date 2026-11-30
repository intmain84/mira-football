import type { Locale } from "@/i18n/routing";

export const SITE_URL = "https://mirafootball.com";
export const SITE_NAME = "Mira Football Tournament";
export const ORGANIZER = { name: "Mira Developments", url: "https://mira.ae" };

// trailingSlash is on, so the ru page lives at /ru/.
export const LOCALE_PATHS: Record<Locale, string> = { en: "/", ru: "/ru/" };
