// Single source of truth for everything about the business.
// Change a phone number, price or service here and it updates on every page.

export const business = {
  name: "Taxikules",
  brand: "Taxikules – Taxi Kassel 1a",
  slogan: "Kassels erste Wahl. Pünktlich und fair.",
  owner: "Mierweis Safi",
  url: "https://taxikules.de",
  phone: {
    display: "0561 43083015",
    international: "+49 561 43083015",
    href: "tel:+4956143083015",
  },
  whatsapp: {
    display: "0152 59090110",
    href: "https://wa.me/4915259090110",
  },
  email: "taxikules@gmail.com",
  instagram: "https://www.instagram.com/taxikassel_taxikules/",
  address: {
    street: "Leipziger Straße 242",
    postalCode: "34123",
    city: "Kassel",
    region: "Hessen",
    country: "DE",
  },
  vatId: "DE290085905",
  // TODO: fill in once known (see Impressum).
  supervisoryAuthority: null as string | null,
  openingHours: "24/7",
} as const;

export const services: { title: string; description: string; slug?: string }[] = [
  {
    title: "Krankenfahrten",
    slug: "krankenfahrten",
    description: "Zu Arzt, Klinik, Dialyse und Reha. Mit Verordnung rechnen wir direkt mit der Krankenkasse ab.",
  },
  {
    title: "Flughafentransfer",
    slug: "flughafentransfer",
    description: "Zu allen deutschen Flughäfen, zum Festpreis und auch mitten in der Nacht.",
  },
  {
    title: "Rollstuhltaxi",
    slug: "rollstuhl-und-grossraumtaxi",
    description: "Barrierefrei unterwegs, mit Hilfe beim Ein- und Aussteigen.",
  },
  {
    title: "Großraumtaxi und Gruppen",
    slug: "rollstuhl-und-grossraumtaxi",
    description: "Für Familien, Vereine, Feiern und alle, die viel Gepäck dabeihaben.",
  },
  {
    title: "Kurierfahrten",
    slug: "kurierfahrten",
    description: "Dokumente, Schlüssel und Pakete direkt von A nach B, ohne Umweg.",
  },
  {
    title: "Geschäftsfahrten",
    description: "Pünktlich zum Termin, zur Messe oder zum Bahnhof Kassel-Wilhelmshöhe.",
  },
  {
    title: "Stadtrundfahrten",
    description: "Kassel entdecken, vom Herkules bis zur Innenstadt, mit Fahrern, die sich hier auskennen.",
  },
  {
    title: "Rund um die Uhr",
    description: "Tag und Nacht, auch an Wochenenden und Feiertagen.",
  },
  {
    title: "Bar oder mit Karte",
    description: "Bezahlen Sie so, wie es Ihnen am liebsten ist.",
  },
];

// Kassel tariff shown as tiles.
export const tariff = [
  { label: "Grundgebühr", value: "4,00 €" },
  { label: "pro Kilometer", value: "2,80 €" },
  { label: "Wartezeit pro Stunde", value: "36,00 €" },
  { label: "Zuschlag Großraumtaxi", value: "6,00 €" },
] as const;

export const priceNotes = [
  {
    title: "Weite Fahrten zum Festpreis",
    text: "Für Fahrten, die weiter weg führen, bieten wir günstige Festpreise. Den Preis nennen wir Ihnen vorab.",
  },
  { title: "Fahrten außerhalb von Kassel", text: "Für Fahrten über das Stadtgebiet hinaus bekommen Sie bis zu 20 % Rabatt." },
  { title: "Flughafentransfer", text: "Festpreis auf Anfrage, rund um die Uhr. Den Preis kennen Sie vor der Fahrt." },
  {
    title: "Krankenfahrten",
    text: "Mit Verordnung rechnen wir direkt mit Ihrer Krankenkasse ab. Sie zahlen nur die gesetzliche Zuzahlung.",
  },
] as const;

// EmailJS (booking form). These are public browser keys, not secrets.
export const emailjs = {
  serviceId: "service_qm7qwh2",
  templateId: "template_41fhqfo",
  publicKey: "bwPHfgFQTuUM__WLi",
} as const;
