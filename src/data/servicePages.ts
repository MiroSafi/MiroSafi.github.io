// Detail pages under /leistungen/<slug> (and /en/leistungen/<slug>, …). Each one is built
// by src/views/ServicePage.astro. The texts live in src/i18n/<language>.ts under
// servicePages.<slug>. Keep claims factual: if something is not certain (prices,
// vehicle sizes), say "auf Anfrage" instead of guessing.

import type { PhotoKey } from "./photos";

export const servicePages = [
  { slug: "krankenfahrten", photo: "kasselView" },
  { slug: "flughafentransfer", photo: "airport" },
  { slug: "rollstuhl-und-grossraumtaxi", photo: "treppenstrasse" },
  { slug: "kurierfahrten", photo: "herkules" },
] as const satisfies readonly { slug: string; photo: PhotoKey }[];

export type ServiceSlug = (typeof servicePages)[number]["slug"];
