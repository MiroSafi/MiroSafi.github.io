// Free-licensed photos from Wikimedia Commons. Sources and licenses are listed in
// src/assets/photos/credits.json and shown on /bildnachweise.
// Astro resizes them at build time and serves AVIF/WebP.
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
  herkules: { src: herkules, alt: "Der Herkules und Schloss Wilhelmshöhe in Kassel bei Nacht" },
  kasselView: { src: kasselView, alt: "Blick vom Herkules über Kassel" },
  treppenstrasse: { src: treppenstrasse, alt: "Die Treppenstraße in der Kasseler Innenstadt" },
  airport: { src: airport, alt: "Abflughalle im Terminal 1 des Frankfurter Flughafens" },
  berlin: { src: berlin, alt: "Brandenburger Tor in Berlin" },
  frankfurt: { src: frankfurt, alt: "Skyline von Frankfurt am Main bei Nacht" },
  duesseldorf: { src: duesseldorf, alt: "Der Medienhafen in Düsseldorf mit dem Rheinturm" },
  muenchen: { src: muenchen, alt: "Die Frauenkirche in München" },
  wien: { src: wien, alt: "Der Stephansdom in Wien" },
} as const;

export type PhotoKey = keyof typeof photos;
