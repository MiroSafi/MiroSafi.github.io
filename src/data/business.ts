// Single source of truth for everything about the business.
// Change a phone number, price or the address here and it updates on every page, in every language.
// Texts (services, slogan, price notes) live in src/i18n/<language>.ts.

export const business = {
  name: "Taxikules",
  brand: "Taxikules – Taxi Kassel 1a",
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

// Kassel tariff in euros, shown as tiles. Labels live in src/i18n/<language>.ts (pricing.tariff).
export const tariff = [
  { key: "base", amount: 4.0 },
  { key: "perKm", amount: 2.8 },
  { key: "waitingPerHour", amount: 36.0 },
  { key: "largeTaxi", amount: 6.0 },
] as const;

// Other websites linked in the footer (shown in this order).
export const relatedSites: { label: string; url: string }[] = [
  { label: "minicarkassel.de", url: "https://minicarkassel.de" },
  { label: "taxiblitz-kassel.de", url: "https://taxiblitz-kassel.de" },
  { label: "taxidirekt-kassel.de", url: "https://taxidirekt-kassel.de" },
  { label: "taxifunk-kassel.de", url: "https://taxifunk-kassel.de" },
  { label: "taxiherkules.de", url: "https://taxiherkules.de" },
  { label: "taxikassel.net", url: "https://taxikassel.net" },
  { label: "google.de", url: "https://google.de" },
  { label: "hna.de", url: "https://hna.de" },
  { label: "wien.at", url: "https://wien.at" },
  { label: "taxi.de", url: "https://taxi.de" },
  { label: "uber.de", url: "https://uber.de" },
  { label: "freenow.de", url: "https://freenow.de" },
  {
    label: "kassel.de – Taxen und Mietwagen",
    url: "https://www.kassel.de/buerger/verkehr_und_mobilitaet/taxen-und-mietwagen/carsharing-mietwagen-taxis.php",
  },
];

// EmailJS (booking form). These are public browser keys, not secrets.
export const emailjs = {
  serviceId: "service_qm7qwh2",
  templateId: "template_41fhqfo",
  publicKey: "bwPHfgFQTuUM__WLi",
} as const;
