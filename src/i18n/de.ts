// German wording (the original). The other language files have exactly the same shape.
// Phone numbers, prices and the address come from src/data/business.ts.

const de = {
  meta: {
    title: "Taxi Kassel 1a – Taxikules | Taxi in Kassel, 24/7",
    description:
      "Taxikules – Ihr Taxi in Kassel, rund um die Uhr. Flughafentransfer, Krankenfahrten, Großraum- und Rollstuhltaxi. Jetzt anrufen: 0561 43083015.",
  },
  slogan: "Kassels erste Wahl. Pünktlich und fair.",
  skipLink: "Zum Inhalt springen",
  header: {
    navLabel: "Hauptnavigation",
    nav: { services: "Leistungen", prices: "Preise", about: "Über uns", book: "Buchen" },
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    language: "Sprache",
  },
  hero: {
    title: "Taxi in Kassel, wann immer Sie es brauchen.",
    lead: "Komfortabel und zuverlässig. Ob Stadtfahrt, Flughafen oder Arzttermin: Wir sind rund um die Uhr für Sie da.",
    call: "Anrufen",
    reserve: "Reservieren",
    direct: "oder direkt:",
    chipsLabel: "Auf einen Blick",
    chips: ["24/7 erreichbar", "Kartenzahlung", "Krankenfahrten", "Flughafentransfer"],
    badge: "Kassel und Umgebung",
  },
  services: {
    eyebrow: "Leistungen",
    title: "Wohin darf es gehen?",
    lead: "Ob zum Arzt, zum Flughafen oder einfach nach Hause: Wir bringen Sie sicher ans Ziel, in Kassel und weit darüber hinaus.",
    items: [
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
      { title: "Geschäftsfahrten", description: "Pünktlich zum Termin, zur Messe oder zum Bahnhof Kassel-Wilhelmshöhe." },
      {
        title: "Stadtrundfahrten",
        description: "Kassel entdecken, vom Herkules bis zur Innenstadt, mit Fahrern, die sich hier auskennen.",
      },
      { title: "Rund um die Uhr", description: "Tag und Nacht, auch an Wochenenden und Feiertagen." },
      { title: "Bar oder mit Karte", description: "Bezahlen Sie so, wie es Ihnen am liebsten ist." },
    ] as { title: string; description: string; slug?: string }[],
  },
  pricing: {
    eyebrow: "Preise",
    title: "Tarif Kassel",
    lead: "Sie zahlen nach Taxameter, ohne versteckte Kosten. Für Fahrten, die weiter weg führen, haben wir günstige Festpreise.",
    tariff: {
      base: "Grundgebühr",
      perKm: "pro Kilometer",
      waitingPerHour: "Wartezeit pro Stunde",
      largeTaxi: "Zuschlag Großraumtaxi",
    },
    notes: [
      {
        title: "Weite Fahrten zum Festpreis",
        text: "Für Fahrten, die weiter weg führen, bieten wir günstige Festpreise. Den Preis nennen wir Ihnen vorab.",
      },
      {
        title: "Fahrten außerhalb von Kassel",
        text: "Für Fahrten über das Stadtgebiet hinaus bekommen Sie bis zu 20 % Rabatt.",
      },
      {
        title: "Flughafentransfer",
        text: "Festpreis auf Anfrage, rund um die Uhr. Den Preis kennen Sie vor der Fahrt.",
      },
      {
        title: "Krankenfahrten",
        text: "Mit Verordnung rechnen wir direkt mit Ihrer Krankenkasse ab. Sie zahlen nur die gesetzliche Zuzahlung.",
      },
    ],
  },
  about: {
    eyebrow: "Über uns",
    title: "Ihr Taxi aus Kassel",
    lead: "Taxikules ist ein Taxiunternehmen aus Kassel. Wir fahren Sie rund um die Uhr, pünktlich und zu fairen Preisen, durch die Stadt, in die Region und, wenn es sein muss, quer durch Europa.",
    reasonsTitle: "Warum Taxikules?",
    reasons: [
      "Pünktlich: Wir sind da, wenn wir es zusagen",
      "Faire Preise nach Taxameter, günstige Festpreise für weite Fahrten",
      "Krankenfahrten mit direkter Abrechnung über die Krankenkasse",
      "Flughafentransfer zu allen deutschen Flughäfen",
      "Gepflegte, komfortable Fahrzeuge",
      "Auch lange Strecken, bis ins europäische Ausland",
    ],
    extra:
      "Das gibt es nur bei uns: Musik und Licht im Wagen steuern Sie selbst per iPad. Und unsere Premium-Fahrer zeigen Ihnen Kassel auf Wunsch wie ein Stadtführer.",
    photoCaption: "Blick vom Herkules auf Kassel",
    appEyebrow: "Demnächst",
    appTitle: "Die Taxikules-App kommt",
    appText: "Bald bestellen Sie Ihr Taxi mit wenigen Fingertipps in der Taxikules-App.",
    citiesTitle: "Taxikules wächst",
    citiesText: "Demnächst fahren wir auch in:",
    cities: { wien: "Wien", berlin: "Berlin", frankfurt: "Frankfurt", duesseldorf: "Düsseldorf", muenchen: "München" },
  },
  photoAlts: {
    herkules: "Der Herkules und Schloss Wilhelmshöhe in Kassel bei Nacht",
    kasselView: "Blick vom Herkules über Kassel",
    treppenstrasse: "Die Treppenstraße in der Kasseler Innenstadt",
    airport: "Abflughalle im Terminal 1 des Frankfurter Flughafens",
    berlin: "Brandenburger Tor in Berlin",
    frankfurt: "Skyline von Frankfurt am Main bei Nacht",
    duesseldorf: "Der Medienhafen in Düsseldorf mit dem Rheinturm",
    muenchen: "Die Frauenkirche in München",
    wien: "Der Stephansdom in Wien",
  },
  booking: {
    eyebrow: "Reservieren",
    title: "Fahrt im Voraus buchen",
    lead: "Schicken Sie uns Ihre Fahrt, wir bestätigen sie telefonisch oder per E-Mail. Für sofortige Fahrten rufen Sie uns am besten direkt an.",
    legendTrip: "Ihre Fahrt",
    pickup: "Abholadresse",
    destination: "Zieladresse",
    date: "Datum",
    time: "Uhrzeit",
    passengers: "Fahrgäste",
    legendContact: "Ihre Kontaktdaten",
    name: "Name",
    phone: "Telefon",
    email: "E-Mail",
    message: "Nachricht",
    messagePlaceholder: "z. B. viel Gepäck, Kindersitz, Rollstuhl",
    consent: "Ich bin einverstanden, dass meine Angaben zur Bearbeitung der Anfrage verwendet werden. Mehr in der",
    privacyLink: "Datenschutzerklärung",
    submit: "Anfrage senden",
    sending: "Wird gesendet …",
    required: "Pflichtfeld",
    successTitle: "Danke, Ihre Anfrage ist da!",
    successText: "Wir melden uns in Kürze, um Ihre Fahrt zu bestätigen. Eilig? Rufen Sie uns an:",
    errors: {
      abholadresse: "Bitte geben Sie eine Abholadresse an.",
      termin: "Bitte wählen Sie ein Datum (heute oder später).",
      zeit: "Bitte wählen Sie eine Uhrzeit.",
      name: "Bitte geben Sie Ihren Namen an.",
      telefon: "Bitte geben Sie eine Telefonnummer an, damit wir Sie erreichen.",
      email: "Bitte prüfen Sie die E-Mail-Adresse.",
      passagiere: "Bitte geben Sie zwischen 1 und 16 Fahrgäste an.",
      consent: "Bitte bestätigen Sie die Einwilligung zur Datenverarbeitung.",
      generic: "Bitte prüfen Sie Ihre Angaben.",
      send: "Das hat leider nicht geklappt. Bitte rufen Sie uns an oder schreiben Sie uns per WhatsApp.",
    },
  },
  footer: {
    servicesHeading: "Leistungen",
    moreSites: "Weitere Seiten",
    legalLabel: "Rechtliches",
    imprint: "Impressum",
    privacy: "Datenschutz",
    cookieSettings: "Cookie-Einstellungen",
    credits: "Bildnachweise",
    /** Shown next to links to pages that only exist in German. Empty in German. */
    germanOnly: "",
  },
  callbar: { label: "Schnellkontakt", call: "Anrufen", whatsapp: "WhatsApp", book: "Buchen" },
  consent: {
    title: "Dürfen wir messen, wie unsere Website genutzt wird?",
    text: "Mit Ihrer Zustimmung nutzen wir Google Analytics, um zu sehen, welche Seiten gelesen werden. Dabei werden Cookies gesetzt und Daten an Google übermittelt, auch in die USA. Ohne Zustimmung funktioniert die Website genauso. Mehr in der",
    link: "Datenschutzerklärung",
    deny: "Ablehnen",
    accept: "Akzeptieren",
  },
  servicePage: {
    crumbsLabel: "Brotkrümelnavigation",
    home: "Startseite",
    services: "Leistungen",
    call: "Anrufen",
    reserve: "Reservieren",
    highlightsTitle: "Darauf können Sie sich verlassen",
    stepsTitle: "So einfach geht's",
    faqTitle: "Häufige Fragen",
    moreTitle: "Weitere Leistungen",
  },
  servicePages: {
    krankenfahrten: {
      name: "Krankenfahrten",
      metaTitle: "Krankenfahrten in Kassel – Abrechnung mit der Krankenkasse | Taxikules",
      metaDescription:
        "Krankenfahrten in Kassel zu Arzt, Klinik, Dialyse oder Reha. Mit Verordnung rechnen wir direkt mit Ihrer Krankenkasse ab. Rund um die Uhr: 0561 43083015.",
      eyebrow: "Krankenfahrten",
      title: "Sicher zum Arzt, zur Klinik und zur Therapie.",
      lead: "Wir fahren Sie zu Behandlungen in Kassel und Umgebung und holen Sie danach wieder ab. Mit ärztlicher Verordnung rechnen wir direkt mit Ihrer Krankenkasse ab, Sie zahlen nur die gesetzliche Zuzahlung.",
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
    flughafentransfer: {
      name: "Flughafentransfer",
      metaTitle: "Flughafentransfer ab Kassel – Frankfurt, Hannover, Paderborn | Taxikules",
      metaDescription:
        "Flughafentransfer ab Kassel zu allen deutschen Flughäfen, z. B. Frankfurt, Hannover, Paderborn und Kassel-Calden. Festpreis auf Anfrage, auch nachts.",
      eyebrow: "Flughafentransfer",
      title: "Entspannt zum Flughafen, zum Festpreis.",
      lead: "Wir bringen Sie von Ihrer Haustür in Kassel zu jedem deutschen Flughafen und holen Sie nach der Landung wieder ab. Den Preis vereinbaren wir vorher, damit es unterwegs keine Überraschungen gibt.",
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
    "rollstuhl-und-grossraumtaxi": {
      name: "Rollstuhl- und Großraumtaxi",
      metaTitle: "Rollstuhltaxi und Großraumtaxi in Kassel | Taxikules",
      metaDescription:
        "Barrierefreies Rollstuhltaxi und Großraumtaxi für Gruppen und viel Gepäck in Kassel. Rund um die Uhr buchbar: 0561 43083015.",
      eyebrow: "Rollstuhl- und Großraumtaxi",
      title: "Platz für alle, und für alles.",
      lead: "Ob Sie im Rollstuhl sitzen, mit der ganzen Familie reisen oder viel Gepäck dabeihaben: Mit unseren großen Fahrzeugen kommen alle gemeinsam und bequem ans Ziel.",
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
    kurierfahrten: {
      name: "Kurierfahrten",
      metaTitle: "Kurierfahrten in Kassel – direkt und am selben Tag | Taxikules",
      metaDescription:
        "Kurierfahrten in und ab Kassel: Dokumente, Schlüssel, Ersatzteile und Pakete direkt von A nach B, ohne Umwege. Rund um die Uhr: 0561 43083015.",
      eyebrow: "Kurierfahrten",
      title: "Eilig? Wir bringen es direkt hin.",
      lead: "Dokumente, Schlüssel, Medikamente oder ein Ersatzteil: Wir holen Ihre Sendung ab und fahren sie ohne Umweg zum Empfänger, in Kassel, in der Region oder auch weiter.",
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
  },
  notFound: {
    title: "Seite nicht gefunden",
    description: "Diese Seite gibt es nicht.",
    text: "Diese Seite gibt es leider nicht (mehr).",
    home: "Zur Startseite",
    orCall: "oder direkt anrufen:",
  },
};

export default de;
