// Single source of truth for everything about the business.
// Change a phone number, price or service here and it updates on every page.

export const business = {
  name: "Taxikules",
  brand: "Taxikules – Taxi Kassel 1a",
  slogan: "Pünktlich. Zuverlässig. Taxi Kassel 1a",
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
    street: "Am Bettenhäuser Bahnhof 5",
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

export const services = [
  { title: "Gruppenfahrten", description: "Ideal für Gruppenreisen mit maximalem Komfort." },
  { title: "Großraumtaxi", description: "Geräumige Taxis für größere Gruppen oder viel Gepäck." },
  { title: "Flughafentransfer", description: "Pünktlich und zuverlässig zu allen deutschen Flughäfen." },
  { title: "24/7 Service", description: "Rund um die Uhr für Sie im Einsatz." },
  { title: "Kartenzahlung", description: "Bequem und sicher per Karte bezahlen." },
  { title: "Stadtrundfahrten", description: "Entdecken Sie Kassel mit unseren ortskundigen Fahrern." },
  { title: "Geschäftsreisen", description: "Professionelle Fahrten für Ihre geschäftlichen Termine." },
  { title: "Krankenfahrten", description: "Zuverlässige Fahrten zu Arzt, Klinik und Therapie." },
  { title: "Kurierfahrten", description: "Schneller und sicherer Kurierdienst." },
  { title: "Rollstuhltaxi", description: "Barrierefreie Fahrten für Rollstuhlfahrer." },
] as const;

export const prices = [
  {
    title: "Tarif Kassel",
    details: [
      "Grundgebühr: 4,00 €",
      "Kilometerpreis: 2,10 €",
      "Wartezeit: 36,00 € / Stunde",
      "Zuschlag Großraumtaxi: 6,00 €",
    ],
  },
  { title: "Tarif außerhalb Kassel", details: ["Bis zu 20 % Rabatt"] },
  {
    title: "Krankenfahrten",
    details: ["Abrechnung direkt mit Ihrer Krankenkasse bei Genehmigung", "Es gilt die gesetzliche Zuzahlung"],
  },
  { title: "Flughafentransfers", details: ["Feste Preise auf Anfrage", "24/7 Verfügbarkeit"] },
] as const;

// EmailJS (booking form). These are public browser keys, not secrets.
export const emailjs = {
  serviceId: "service_qm7qwh2",
  templateId: "template_41fhqfo",
  publicKey: "bwPHfgFQTuUM__WLi",
} as const;
