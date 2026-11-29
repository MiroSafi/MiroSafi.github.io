// Detail pages under /leistungen/<slug>. Each one is built from this list by
// src/pages/leistungen/[slug].astro. Keep claims factual: if something is not
// certain (prices, vehicle sizes), say "auf Anfrage" instead of guessing.

import type { PhotoKey } from "./photos";

export interface ServicePage {
  slug: string;
  /** Short name used in links and the breadcrumb. */
  name: string;
  /** <title> and Google result title. */
  metaTitle: string;
  /** Meta description, about 150 characters. */
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  /** Photo shown next to the headline (see src/data/photos.ts). */
  photo: PhotoKey;
  /** Pre-filled text for the booking form's message field. */
  bookingNote: string;
  highlights: { title: string; text: string }[];
  steps: string[];
  faq: { q: string; a: string }[];
}

export const servicePages: ServicePage[] = [
  {
    slug: "krankenfahrten",
    photo: "kasselView",
    name: "Krankenfahrten",
    metaTitle: "Krankenfahrten in Kassel – Abrechnung mit der Krankenkasse | Taxikules",
    metaDescription:
      "Krankenfahrten in Kassel zu Arzt, Klinik, Dialyse oder Reha. Mit Verordnung rechnen wir direkt mit Ihrer Krankenkasse ab. Rund um die Uhr: 0561 43083015.",
    eyebrow: "Krankenfahrten",
    title: "Sicher zum Arzt, zur Klinik und zur Therapie.",
    lead:
      "Wir fahren Sie zu Behandlungen in Kassel und Umgebung und holen Sie danach wieder ab. Mit ärztlicher Verordnung rechnen wir direkt mit Ihrer Krankenkasse ab, Sie zahlen nur die gesetzliche Zuzahlung.",
    bookingNote: "Krankenfahrt, Verordnung liegt vor: ja / nein",
    highlights: [
      {
        title: "Direkte Abrechnung",
        text: "Mit Verordnung (und, wo nötig, Genehmigung) rechnen wir direkt mit der Krankenkasse ab. Kein Vorstrecken, kein Papierkram für Sie.",
      },
      {
        title: "Hin- und Rückfahrt",
        text: "Wir bringen Sie hin und holen Sie wieder ab, auch wenn die Behandlung länger dauert.",
      },
      {
        title: "Serienfahrten",
        text: "Für Dialyse, Chemo- oder Strahlentherapie planen wir feste Termine, damit Sie sich um nichts kümmern müssen.",
      },
      {
        title: "Hilfe beim Ein- und Aussteigen",
        text: "Unsere Fahrer nehmen sich Zeit, helfen beim Einsteigen und tragen Taschen bis zur Tür.",
      },
    ],
    steps: [
      "Verordnung einer Krankenbeförderung beim Arzt holen (Muster 4).",
      "Falls Ihre Krankenkasse es verlangt: Genehmigung einholen. Wir sagen Ihnen gern, ob das nötig ist.",
      "Fahrt telefonisch oder über das Formular buchen.",
      "Verordnung bei der ersten Fahrt dem Fahrer geben. Den Rest rechnen wir mit der Kasse ab.",
    ],
    faq: [
      {
        q: "Was kostet mich eine Krankenfahrt?",
        a: "Wenn die Krankenkasse die Fahrt übernimmt, zahlen Sie nur die gesetzliche Zuzahlung: 10 % der Fahrtkosten, mindestens 5 € und höchstens 10 € pro Fahrt. Wer von der Zuzahlung befreit ist, zahlt nichts.",
      },
      {
        q: "Wann übernimmt die Krankenkasse die Fahrt?",
        a: "Zum Beispiel bei Fahrten zur stationären Behandlung, zur Dialyse, zur Chemo- oder Strahlentherapie sowie bei Pflegegrad 3 bis 5 oder den Merkzeichen aG, Bl oder H. Für ambulante Fahrten verlangen viele Kassen vorab eine Genehmigung.",
      },
      {
        q: "Kann ich auch ohne Verordnung fahren?",
        a: "Ja. Dann fahren Sie zum normalen Taxitarif und bezahlen bar oder mit Karte.",
      },
      {
        q: "Fahren Sie auch Rollstuhlfahrer?",
        a: "Ja, mit unserem Rollstuhltaxi. Sagen Sie uns bei der Buchung Bescheid, ob Sie im Rollstuhl sitzen bleiben möchten.",
      },
    ],
  },
  {
    slug: "flughafentransfer",
    photo: "airport",
    name: "Flughafentransfer",
    metaTitle: "Flughafentransfer ab Kassel – Frankfurt, Hannover, Paderborn | Taxikules",
    metaDescription:
      "Flughafentransfer ab Kassel zu allen deutschen Flughäfen, z. B. Frankfurt, Hannover, Paderborn und Kassel-Calden. Festpreis auf Anfrage, auch nachts.",
    eyebrow: "Flughafentransfer",
    title: "Entspannt zum Flughafen, zum Festpreis.",
    lead:
      "Wir bringen Sie von Ihrer Haustür in Kassel zu jedem deutschen Flughafen und holen Sie nach der Landung wieder ab. Den Preis vereinbaren wir vorher, damit es unterwegs keine Überraschungen gibt.",
    bookingNote: "Flughafentransfer nach: … / Flugnummer: …",
    highlights: [
      {
        title: "Festpreis vorab",
        text: "Sie kennen den Preis, bevor Sie einsteigen. Stau oder Umleitung ändern daran nichts.",
      },
      {
        title: "Auch mitten in der Nacht",
        text: "Früher Abflug oder späte Landung: Wir fahren rund um die Uhr, an jedem Tag im Jahr.",
      },
      {
        title: "Abholung mit Flugbeobachtung",
        text: "Nennen Sie uns Ihre Flugnummer. Wir richten uns nach der tatsächlichen Landezeit.",
      },
      {
        title: "Platz für Gepäck",
        text: "Viel Gepäck oder eine größere Gruppe? Dann kommen wir mit dem Großraumtaxi.",
      },
    ],
    steps: [
      "Flughafen, Abholadresse, Datum und Abflug- oder Landezeit nennen.",
      "Wir schicken Ihnen den Festpreis und bestätigen die Fahrt.",
      "Der Fahrer holt Sie pünktlich ab und hilft mit dem Gepäck.",
    ],
    faq: [
      {
        q: "Welche Flughäfen fahren Sie an?",
        a: "Alle Flughäfen in Deutschland. Besonders oft fahren wir nach Frankfurt, Hannover, Paderborn/Lippstadt, Dortmund und zum Kassel Airport in Calden.",
      },
      {
        q: "Was kostet die Fahrt zum Flughafen?",
        a: "Das hängt vom Flughafen und von der Zahl der Fahrgäste ab. Schicken Sie uns eine Anfrage oder rufen Sie an, dann nennen wir Ihnen einen Festpreis.",
      },
      {
        q: "Wie früh sollte ich buchen?",
        a: "Am besten ein bis zwei Tage vorher, bei sehr frühen Flügen gern auch früher. Kurzfristige Fahrten versuchen wir trotzdem möglich zu machen.",
      },
      {
        q: "Was passiert, wenn mein Flug Verspätung hat?",
        a: "Wenn Sie uns die Flugnummer nennen, passen wir die Abholung an die tatsächliche Landezeit an.",
      },
    ],
  },
  {
    slug: "rollstuhl-und-grossraumtaxi",
    photo: "treppenstrasse",
    name: "Rollstuhl- und Großraumtaxi",
    metaTitle: "Rollstuhltaxi und Großraumtaxi in Kassel | Taxikules",
    metaDescription:
      "Barrierefreies Rollstuhltaxi und Großraumtaxi für Gruppen und viel Gepäck in Kassel. Rund um die Uhr buchbar: 0561 43083015.",
    eyebrow: "Rollstuhl- und Großraumtaxi",
    title: "Platz für alle, und für alles.",
    lead:
      "Ob Sie im Rollstuhl sitzen, mit der ganzen Familie reisen oder viel Gepäck dabeihaben: Mit unseren großen Fahrzeugen kommen alle gemeinsam und bequem ans Ziel.",
    bookingNote: "Rollstuhltaxi / Großraumtaxi, Anzahl Personen: … , Gepäck: …",
    highlights: [
      {
        title: "Barrierefrei unterwegs",
        text: "Im Rollstuhltaxi fahren Sie bequem mit, unsere Fahrer helfen beim Ein- und Aussteigen.",
      },
      {
        title: "Für Gruppen",
        text: "Für Familien, Vereine, Feiern und Geschäftsreisen. Größere Gruppen verteilen wir auf mehrere Fahrzeuge.",
      },
      {
        title: "Viel Gepäck, kein Problem",
        text: "Koffer, Kinderwagen, Sportgepäck oder Einkäufe: Im Großraumtaxi ist genug Platz.",
      },
      {
        title: "Transparenter Zuschlag",
        text: "Für das Großraumtaxi gilt ein fester Zuschlag von 6,00 € zum normalen Tarif.",
      },
    ],
    steps: [
      "Sagen Sie uns, wie viele Personen mitfahren, ob ein Rollstuhl dabei ist und wie viel Gepäck Sie haben.",
      "Wir schicken das passende Fahrzeug und bestätigen die Uhrzeit.",
      "Der Fahrer hilft beim Ein- und Aussteigen und verstaut das Gepäck.",
    ],
    faq: [
      {
        q: "Kann ich im Rollstuhl sitzen bleiben?",
        a: "Bitte sagen Sie uns bei der Buchung, ob Sie im Rollstuhl sitzen bleiben oder umsteigen möchten und ob es ein Elektrorollstuhl ist. Dann planen wir das richtige Fahrzeug ein.",
      },
      {
        q: "Was kostet das Großraumtaxi?",
        a: "Es gilt der normale Kasseler Taxitarif plus ein Zuschlag von 6,00 € pro Fahrt.",
      },
      {
        q: "Übernimmt die Krankenkasse das Rollstuhltaxi?",
        a: "Bei einer Krankenfahrt mit Verordnung oft ja. Mehr dazu auf unserer Seite zu Krankenfahrten.",
      },
    ],
  },
  {
    slug: "kurierfahrten",
    photo: "herkules",
    name: "Kurierfahrten",
    metaTitle: "Kurierfahrten in Kassel – direkt und am selben Tag | Taxikules",
    metaDescription:
      "Kurierfahrten in und ab Kassel: Dokumente, Schlüssel, Ersatzteile und Pakete direkt von A nach B, ohne Umwege. Rund um die Uhr: 0561 43083015.",
    eyebrow: "Kurierfahrten",
    title: "Eilig? Wir bringen es direkt hin.",
    lead:
      "Dokumente, Schlüssel, Medikamente oder ein Ersatzteil: Wir holen Ihre Sendung ab und fahren sie ohne Umweg zum Empfänger, in Kassel, in der Region oder auch weiter.",
    bookingNote: "Kurierfahrt, Sendung: … , Empfänger: …",
    highlights: [
      {
        title: "Direkt, ohne Umweg",
        text: "Ihre Sendung bleibt die ganze Zeit im selben Fahrzeug und wird nicht umgeladen.",
      },
      {
        title: "Am selben Tag",
        text: "Wir fahren sofort los, wenn ein Wagen frei ist, auch abends, nachts und am Wochenende.",
      },
      {
        title: "Persönliche Übergabe",
        text: "Der Fahrer übergibt die Sendung persönlich und gibt Ihnen Bescheid, sobald sie angekommen ist.",
      },
      {
        title: "Für Firmen und Privat",
        text: "Für Kanzleien, Praxen, Werkstätten und alle, die etwas schnell von A nach B bringen müssen.",
      },
    ],
    steps: [
      "Abholadresse, Zieladresse und Art der Sendung nennen.",
      "Wir nennen Ihnen den Preis und die voraussichtliche Ankunftszeit.",
      "Abholung, direkte Fahrt und persönliche Übergabe an den Empfänger.",
    ],
    faq: [
      {
        q: "Was kann ich verschicken?",
        a: "Alles, was in ein Auto passt und erlaubt ist: Briefe, Verträge, Schlüssel, Pakete, Ersatzteile oder vergessene Sachen.",
      },
      {
        q: "Was kostet eine Kurierfahrt?",
        a: "Innerhalb von Kassel gilt der normale Taxitarif. Für längere Strecken nennen wir Ihnen vorab einen Festpreis.",
      },
      {
        q: "Fahren Sie auch in andere Städte?",
        a: "Ja, auch weite Strecken sind möglich. Rufen Sie uns an, dann planen wir die Fahrt.",
      },
    ],
  },
];

export const servicePageBySlug = Object.fromEntries(servicePages.map((p) => [p.slug, p]));
