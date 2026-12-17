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
export const relatedSites = [
  "minicarkassel.de",
  "taxiblitz-kassel.de",
  "taxidirekt-kassel.de",
  "taxifunk-kassel.de",
  "taxiherkules.de",
  "taxikassel.net",
] as const;

// EmailJS (booking form). These are public browser keys, not secrets.
export const emailjs = {
  serviceId: "service_qm7qwh2",
  templateId: "template_41fhqfo",
  publicKey: "bwPHfgFQTuUM__WLi",
} as const;
