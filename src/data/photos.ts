// Free-licensed photos from Wikimedia Commons. Sources and licenses are listed in
// src/assets/photos/credits.json and shown on /bildnachweise.
// Astro resizes them at build time and serves AVIF/WebP.
// Alt texts are translated: see photoAlts in src/i18n/<language>.ts.
import herkules from "../assets/photos/herkules.jpg";
import kasselView from "../assets/photos/kassel-view.jpg";
import treppenstrasse from "../assets/photos/treppenstrasse.jpg";
import airport from "../assets/photos/airport.jpg";
import berlin from "../assets/photos/berlin.jpg";
import frankfurt from "../assets/photos/frankfurt.jpg";
import duesseldorf from "../assets/photos/duesseldorf.jpg";
import muenchen from "../assets/photos/muenchen.jpg";
import wien from "../assets/photos/wien.jpg";

export const photos = {
  herkules: { src: herkules },
  kasselView: { src: kasselView },
  treppenstrasse: { src: treppenstrasse },
  airport: { src: airport },
  berlin: { src: berlin },
  frankfurt: { src: frankfurt },
  duesseldorf: { src: duesseldorf },
  muenchen: { src: muenchen },
  wien: { src: wien },
} as const;

export type PhotoKey = keyof typeof photos;
