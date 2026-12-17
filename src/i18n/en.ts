import type de from "./de";

const en: typeof de = {
  meta: {
    title: "Taxi Kassel 1a – Taxikules | Taxi in Kassel, 24/7",
    description:
      "Taxikules – your taxi in Kassel, around the clock. Airport transfers, hospital and medical trips, wheelchair and large taxis. Call now: +49 561 43083015.",
  },
  slogan: "Kassel's first choice. Punctual and fair.",
  skipLink: "Skip to content",
  header: {
    navLabel: "Main navigation",
    nav: { services: "Services", prices: "Prices", about: "About us", book: "Book" },
    menuOpen: "Open menu",
    menuClose: "Close menu",
    language: "Language",
  },
  hero: {
    title: "A taxi in Kassel, whenever you need one.",
    lead: "Comfortable and reliable. City ride, airport or doctor's appointment: we are here for you around the clock.",
    call: "Call",
    reserve: "Book ahead",
    direct: "or directly:",
    chipsLabel: "At a glance",
    chips: ["Available 24/7", "Card payment", "Medical trips", "Airport transfer"],
    badge: "Kassel and surroundings",
  },
  services: {
    eyebrow: "Services",
    title: "Where would you like to go?",
    lead: "To the doctor, to the airport or simply home: we get you there safely, in Kassel and far beyond.",
    items: [
      {
        title: "Medical trips",
        slug: "krankenfahrten",
        description:
          "To the doctor, hospital, dialysis or rehab. With a prescription we bill your German health insurance directly.",
      },
      {
        title: "Airport transfer",
        slug: "flughafentransfer",
        description: "To every airport in Germany, at a fixed price and even in the middle of the night.",
      },
      {
        title: "Wheelchair taxi",
        slug: "rollstuhl-und-grossraumtaxi",
        description: "Barrier-free travel, with help getting in and out.",
      },
      {
        title: "Large taxi and groups",
        slug: "rollstuhl-und-grossraumtaxi",
        description: "For families, clubs, celebrations and anyone travelling with lots of luggage.",
      },
      {
        title: "Courier trips",
        slug: "kurierfahrten",
        description: "Documents, keys and parcels taken straight from A to B, no detours.",
      },
      {
        title: "Business trips",
        description: "On time for your meeting, the trade fair or Kassel-Wilhelmshöhe station.",
      },
      {
        title: "City tours",
        description: "Discover Kassel, from the Hercules monument to the city centre, with drivers who know the city.",
      },
      { title: "Around the clock", description: "Day and night, at weekends and on public holidays too." },
      { title: "Cash or card", description: "Pay whichever way suits you best." },
    ],
  },
  pricing: {
    eyebrow: "Prices",
    title: "Kassel taxi fares",
    lead: "You pay by taximeter, with no hidden costs. For trips further afield we offer affordable fixed prices.",
    tariff: {
      base: "Base fare",
      perKm: "per kilometre",
      waitingPerHour: "Waiting time per hour",
      largeTaxi: "Large taxi surcharge",
    },
    notes: [
      {
        title: "Fixed prices for longer trips",
        text: "For trips further afield we offer affordable fixed prices. We tell you the price before you travel.",
      },
      {
        title: "Trips outside Kassel",
        text: "For trips beyond the city limits you get up to 20 % off.",
      },
      {
        title: "Airport transfer",
        text: "Fixed price on request, around the clock. You know the price before the trip.",
      },
      {
        title: "Medical trips",
        text: "With a prescription we bill your German health insurance directly. You only pay the statutory co-payment.",
      },
    ],
  },
  about: {
    eyebrow: "About us",
    title: "Your taxi from Kassel",
    lead: "Taxikules is a taxi company based in Kassel. We drive you around the clock, on time and at fair prices, through the city, around the region and, if need be, right across Europe.",
    reasonsTitle: "Why Taxikules?",
    reasons: [
      "Punctual: we are there when we say we will be",
      "Fair taximeter fares, affordable fixed prices for longer trips",
      "Medical trips billed directly to your health insurance",
      "Airport transfers to every airport in Germany",
      "Well-kept, comfortable vehicles",
      "Long distances too, even to other European countries",
    ],
    extra:
      "Only with us: you control the music and lighting in the car yourself via iPad. And on request, our premium drivers show you Kassel like a tour guide.",
    photoCaption: "View of Kassel from the Hercules monument",
    appEyebrow: "Coming soon",
    appTitle: "The Taxikules app is coming",
    appText: "Soon you will be able to order your taxi with a few taps in the Taxikules app.",
    citiesTitle: "Taxikules is growing",
    citiesText: "Soon we will also drive in:",
    cities: { wien: "Vienna", berlin: "Berlin", frankfurt: "Frankfurt", duesseldorf: "Düsseldorf", muenchen: "Munich" },
  },
  photoAlts: {
    herkules: "The Hercules monument and Wilhelmshöhe Palace in Kassel at night",
    kasselView: "View over Kassel from the Hercules monument",
    treppenstrasse: "Treppenstraße in Kassel city centre",
    airport: "Departure hall in Terminal 1 of Frankfurt Airport",
    berlin: "Brandenburg Gate in Berlin",
    frankfurt: "Frankfurt am Main skyline at night",
    duesseldorf: "Düsseldorf's Media Harbour with the Rhine Tower",
    muenchen: "The Frauenkirche in Munich",
    wien: "St. Stephen's Cathedral in Vienna",
  },
  booking: {
    eyebrow: "Book ahead",
    title: "Book your ride in advance",
    lead: "Send us your trip and we will confirm it by phone or e-mail. If you need a taxi right now, it is best to call us directly.",
    legendTrip: "Your trip",
    pickup: "Pick-up address",
    destination: "Destination",
    date: "Date",
    time: "Time",
    passengers: "Passengers",
    legendContact: "Your contact details",
    name: "Name",
    phone: "Phone",
    email: "E-mail",
    message: "Message",
    messagePlaceholder: "e.g. lots of luggage, child seat, wheelchair",
    consent: "I agree that my details may be used to process this request. More in the",
    privacyLink: "privacy policy (in German)",
    submit: "Send request",
    sending: "Sending …",
    required: "Required field",
    successTitle: "Thank you, we have received your request!",
    successText: "We will be in touch shortly to confirm your trip. In a hurry? Call us:",
    errors: {
      abholadresse: "Please enter a pick-up address.",
      termin: "Please choose a date (today or later).",
      zeit: "Please choose a time.",
      name: "Please enter your name.",
      telefon: "Please enter a phone number so we can reach you.",
      email: "Please check the e-mail address.",
      passagiere: "Please enter between 1 and 16 passengers.",
      consent: "Please confirm that you agree to the processing of your data.",
      generic: "Please check your details.",
      send: "Sorry, that did not work. Please call us or send us a WhatsApp message.",
    },
  },
  footer: {
    servicesHeading: "Services",
    moreSites: "More websites",
    legalLabel: "Legal",
    imprint: "Legal notice",
    privacy: "Privacy policy",
    cookieSettings: "Cookie settings",
    credits: "Photo credits",
    germanOnly: "(in German)",
  },
  callbar: { label: "Quick contact", call: "Call", whatsapp: "WhatsApp", book: "Book" },
  consent: {
    title: "May we measure how our website is used?",
    text: "With your consent we use Google Analytics to see which pages are read. This sets cookies and sends data to Google, including to the USA. The website works just the same without your consent. More in the",
    link: "privacy policy (in German)",
    deny: "Decline",
    accept: "Accept",
  },
  servicePage: {
    crumbsLabel: "Breadcrumb",
    home: "Home",
    services: "Services",
    call: "Call",
    reserve: "Book ahead",
    highlightsTitle: "What you can rely on",
    stepsTitle: "How it works",
    faqTitle: "Frequently asked questions",
    moreTitle: "More services",
  },
  servicePages: {
    krankenfahrten: {
      name: "Medical trips",
      metaTitle: "Medical trips in Kassel – billed to your health insurance | Taxikules",
      metaDescription:
        "Medical trips in Kassel to the doctor, hospital, dialysis or rehab. With a prescription we bill your German health insurance directly. 24/7: +49 561 43083015.",
      eyebrow: "Medical trips",
      title: "Safely to the doctor, hospital and therapy.",
      lead: "We drive you to treatments in Kassel and the surrounding area and pick you up again afterwards. With a doctor's prescription we bill your German health insurance directly, and you only pay the statutory co-payment.",
      bookingNote: "Medical trip, prescription available: yes / no",
      highlights: [
        {
          title: "Direct billing",
          text: "With a prescription (and approval, where required) we bill your health insurance directly. Nothing to pay up front, no paperwork for you.",
        },
        {
          title: "There and back",
          text: "We take you there and pick you up again, even if the treatment takes longer.",
        },
        {
          title: "Regular trips",
          text: "For dialysis, chemotherapy or radiotherapy we schedule fixed appointments so you don't have to worry about a thing.",
        },
        {
          title: "Help getting in and out",
          text: "Our drivers take their time, help you into the car and carry your bags to the door.",
        },
      ],
      steps: [
        "Get a prescription for patient transport from your doctor (form 4, “Muster 4”).",
        "If your health insurance requires it, get approval. We are happy to tell you whether this is needed.",
        "Book the trip by phone or using the form.",
        "Give the prescription to the driver on your first trip. We handle the rest with your insurer.",
      ],
      faq: [
        {
          q: "How much does a medical trip cost me?",
          a: "If your health insurance covers the trip, you only pay the statutory co-payment: 10 % of the fare, at least €5 and at most €10 per trip. If you are exempt from co-payments, you pay nothing.",
        },
        {
          q: "When does health insurance cover the trip?",
          a: "For example for trips to inpatient treatment, dialysis, chemotherapy or radiotherapy, and for people with care level 3 to 5 or the disability markers aG, Bl or H. For outpatient trips many insurers require approval in advance.",
        },
        {
          q: "Can I travel without a prescription?",
          a: "Yes. Then you travel at the normal taxi fare and pay in cash or by card.",
        },
        {
          q: "Do you take wheelchair users?",
          a: "Yes, with our wheelchair taxi. When booking, let us know whether you would like to stay seated in your wheelchair.",
        },
      ],
    },
    flughafentransfer: {
      name: "Airport transfer",
      metaTitle: "Airport transfer from Kassel – Frankfurt, Hanover, Paderborn | Taxikules",
      metaDescription:
        "Airport transfers from Kassel to every airport in Germany, e.g. Frankfurt, Hanover, Paderborn and Kassel-Calden. Fixed price on request, at night too.",
      eyebrow: "Airport transfer",
      title: "Relaxed to the airport, at a fixed price.",
      lead: "We take you from your front door in Kassel to any airport in Germany and pick you up again after you land. We agree the price beforehand, so there are no surprises on the way.",
      bookingNote: "Airport transfer to: … / Flight number: …",
      highlights: [
        {
          title: "Fixed price in advance",
          text: "You know the price before you get in. Traffic jams or detours don't change it.",
        },
        {
          title: "Even in the middle of the night",
          text: "Early departure or late landing: we drive around the clock, every day of the year.",
        },
        {
          title: "Pick-up with flight tracking",
          text: "Give us your flight number and we will go by the actual landing time.",
        },
        {
          title: "Room for luggage",
          text: "Lots of luggage or a larger group? Then we come with the large taxi.",
        },
      ],
      steps: [
        "Tell us the airport, pick-up address, date and departure or landing time.",
        "We send you the fixed price and confirm the trip.",
        "The driver picks you up on time and helps with your luggage.",
      ],
      faq: [
        {
          q: "Which airports do you go to?",
          a: "Every airport in Germany. We go most often to Frankfurt, Hanover, Paderborn/Lippstadt, Dortmund and Kassel Airport in Calden.",
        },
        {
          q: "How much is a ride to the airport?",
          a: "That depends on the airport and the number of passengers. Send us a request or give us a call and we will give you a fixed price.",
        },
        {
          q: "How early should I book?",
          a: "Ideally one to two days ahead, and earlier for very early flights. We still try to make short-notice trips possible.",
        },
        {
          q: "What happens if my flight is delayed?",
          a: "If you give us your flight number, we adjust the pick-up to the actual landing time.",
        },
      ],
    },
    "rollstuhl-und-grossraumtaxi": {
      name: "Wheelchair and large taxi",
      metaTitle: "Wheelchair taxi and large taxi in Kassel | Taxikules",
      metaDescription:
        "Barrier-free wheelchair taxi and large taxi for groups and lots of luggage in Kassel. Bookable around the clock: +49 561 43083015.",
      eyebrow: "Wheelchair and large taxi",
      title: "Room for everyone, and everything.",
      lead: "Whether you use a wheelchair, travel with the whole family or have lots of luggage: with our large vehicles everyone arrives together and in comfort.",
      bookingNote: "Wheelchair taxi / large taxi, number of people: … , luggage: …",
      highlights: [
        {
          title: "Barrier-free travel",
          text: "In the wheelchair taxi you travel in comfort, and our drivers help you get in and out.",
        },
        {
          title: "For groups",
          text: "For families, clubs, celebrations and business trips. We split larger groups across several vehicles.",
        },
        {
          title: "Lots of luggage, no problem",
          text: "Suitcases, prams, sports equipment or shopping: the large taxi has plenty of room.",
        },
        {
          title: "Transparent surcharge",
          text: "The large taxi costs a fixed surcharge of €6.00 on top of the normal fare.",
        },
      ],
      steps: [
        "Tell us how many people are travelling, whether there is a wheelchair and how much luggage you have.",
        "We send the right vehicle and confirm the time.",
        "The driver helps you get in and out and stows the luggage.",
      ],
      faq: [
        {
          q: "Can I stay seated in my wheelchair?",
          a: "When booking, please tell us whether you would like to stay in your wheelchair or transfer to a seat, and whether it is an electric wheelchair. Then we plan the right vehicle.",
        },
        {
          q: "How much is the large taxi?",
          a: "The normal Kassel taxi fare applies plus a surcharge of €6.00 per trip.",
        },
        {
          q: "Does health insurance cover the wheelchair taxi?",
          a: "For a medical trip with a prescription, often yes. More on our medical trips page.",
        },
      ],
    },
    kurierfahrten: {
      name: "Courier trips",
      metaTitle: "Courier trips in Kassel – direct and same day | Taxikules",
      metaDescription:
        "Courier trips in and from Kassel: documents, keys, spare parts and parcels taken straight from A to B, no detours. 24/7: +49 561 43083015.",
      eyebrow: "Courier trips",
      title: "In a hurry? We take it straight there.",
      lead: "Documents, keys, medicines or a spare part: we collect your item and drive it straight to the recipient, in Kassel, around the region or further afield.",
      bookingNote: "Courier trip, item: … , recipient: …",
      highlights: [
        {
          title: "Direct, no detours",
          text: "Your item stays in the same vehicle the whole time and is never transferred.",
        },
        {
          title: "Same day",
          text: "We set off as soon as a car is free, in the evening, at night and at weekends too.",
        },
        {
          title: "Personal handover",
          text: "The driver hands the item over in person and lets you know as soon as it has arrived.",
        },
        {
          title: "For businesses and private customers",
          text: "For law firms, medical practices, workshops and anyone who needs to get something from A to B quickly.",
        },
      ],
      steps: [
        "Tell us the pick-up address, destination and type of item.",
        "We give you the price and the expected arrival time.",
        "Pick-up, direct drive and personal handover to the recipient.",
      ],
      faq: [
        {
          q: "What can I send?",
          a: "Anything that fits in a car and is permitted: letters, contracts, keys, parcels, spare parts or things you left behind.",
        },
        {
          q: "How much does a courier trip cost?",
          a: "Within Kassel the normal taxi fare applies. For longer distances we give you a fixed price in advance.",
        },
        {
          q: "Do you also go to other cities?",
          a: "Yes, long distances are possible too. Give us a call and we will plan the trip.",
        },
      ],
    },
  },
  notFound: {
    title: "Page not found",
    description: "This page does not exist.",
    text: "Sorry, this page does not exist (any more).",
    home: "Go to the home page",
    orCall: "or call us directly:",
  },
};

export default en;
