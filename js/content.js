/* =====================================================================
   CEBU CARITAS, INC. — SITE CONTENT
   ---------------------------------------------------------------------
   Edit this file to update the website. No other code changes needed.

   Content status markers used below:
     verified: true   → taken from the current Cebu Caritas site or
                        published news coverage (source noted).
     TODO             → information still needed from the office.
   Do not add statistics, testimonials or partners unless confirmed.
   ===================================================================== */

window.SITE = {
  org: {
    name: "Cebu Caritas, Inc.",
    shortName: "Cebu Caritas",
    tagline: "Realizing the Church for the Poor",
    parent: "Roman Catholic Archdiocese of Cebu",
  },

  contact: {
    address: "Cebu Caritas Bldg., P. Burgos St., Brgy. Sto. Niño, Cebu City",
    phoneDisplay: "(032) 255-8835",
    phoneHref: "+63322558835",
    email: "cebucaritas@gmail.com",
    hours: "Monday – Friday, 8:00 AM – 5:00 PM",
    serviceArea: "Metro Cebu, the Province of Cebu, and the Archdiocese of Cebu, Central Visayas",
    mapQuery: "Cebu Caritas Inc, P. Burgos St, Cebu City",
  },

  /* Handles @cebucaritascci reported by SunStar Cebu (Sept. 2021).
     TODO: confirm each URL with the office; add TikTok/YouTube if official. */
  social: [
    { name: "Facebook",  url: "https://www.facebook.com/cebucaritascci",  icon: "facebook" },
    { name: "Instagram", url: "https://www.instagram.com/cebucaritascci", icon: "instagram" },
    { name: "X (Twitter)", url: "https://x.com/cebucaritascci",           icon: "x" },
  ],

  /* FORMS
     Leave formEndpoint empty to use the email-draft fallback: the visitor's
     email app opens with the message pre-filled and NOTHING is stored.
     To store submissions, create a form at a service such as Formspree,
     Getform or Basin and paste its POST endpoint (accepts JSON) here.   */
  forms: {
    formEndpoint: "",
  },

  pillars: [
    {
      id: "humanitarian",
      name: "Humanitarian Ministry",
      theme: "Immediate Mercy",
      icon: "heart-hand",
      color: "red",
      text: "Emergency medical care, medicines, food packs, burial aid and shelter for families hit by illness, death, typhoons, fires or displacement.",
      programs: ["buhat-sa-kalooy", "rerr", "balay-sa-kabus"],
    },
    {
      id: "development",
      name: "Development Ministry",
      theme: "Long-Term Empowerment",
      icon: "sprout",
      color: "gold",
      text: "Sustainable farming, linking parish farmers directly to consumers, and college support for deserving young people.",
      programs: ["balik-uma", "tabo", "yslep"],
    },
    {
      id: "advocacy",
      name: "Advocacy & Formation",
      theme: "Justice & Stewardship",
      icon: "book",
      color: "blue",
      text: "Catholic Social Teachings, Parish Social Action Ministries, public health awareness, care for creation and defending the dignity of the poor.",
      programs: ["cst-formation", "hiv-tb"],
    },
  ],

  /* image: path to an ACTUAL Cebu Caritas photo, or null.
     When null, the card shows an illustrated panel instead of a stock photo. */
  programs: [
    {
      id: "buhat-sa-kalooy",
      name: "Archbishop Teofilo Camomot Buhat sa Kalooy",
      short: "Buhat sa Kalooy",
      pillar: "humanitarian",
      icon: "stethoscope",
      image: "assets/img/medical-consultation.webp",
      imageAlt: "A Cebu Caritas health worker consulting with an elderly man at an outreach table",
      summary: "Free clinic consultations, medicines and medical missions, with emergency aid for families in crisis.",
      description: "Named after the Venerable Archbishop Teofilo Camomot, this works-of-mercy program brings free clinics, consultations, medicines, medical missions and laboratory referrals to people who cannot afford care. It also extends direct help for food, travel fare, clothing and burial when a family is in crisis.",
      objectives: [
        "Provide free consultations and basic medicines",
        "Conduct medical missions in communities and parishes",
        "Refer indigent patients for diagnostic and laboratory services",
        "Give crisis aid for food, travel fare, clothing and burial",
      ],
      beneficiaries: "Indigent patients and poor families facing illness, death or sudden crisis.",
    },
    {
      id: "rerr",
      name: "Relief, Emergency Response and Rehabilitation (RERR)",
      short: "RERR",
      pillar: "humanitarian",
      icon: "lifebuoy",
      image: "assets/img/relief-distribution.webp",
      imageAlt: "A Cebu Caritas volunteer handing a relief bag to a young man",
      summary: "Parish-based disaster response to typhoons, fires and earthquakes — from relief to recovery.",
      description: "When typhoons, fires or earthquakes strike, RERR mobilizes the parish network to respond quickly with food packs and clean water, and stays on through rehabilitation so families can recover.",
      objectives: [
        "Deliver food packs and clean water during emergencies",
        "Coordinate response through parishes on the ground",
        "Support rehabilitation and recovery after disasters",
      ],
      beneficiaries: "Families and communities affected by typhoons, fires, earthquakes and displacement.",
    },
    {
      id: "balay-sa-kabus",
      name: "Balay sa Kabus",
      short: "Balay sa Kabus",
      pillar: "humanitarian",
      icon: "house",
      image: null,
      summary: "Housing recovery for poor families who lost their homes.",
      description: "“House of the Poor.” Balay sa Kabus helps families rebuild a safe place to live, often as part of recovery after disasters, so that relief becomes lasting shelter.",
      objectives: [
        "Help displaced families recover safe housing",
        "Link shelter support to the wider disaster-recovery effort",
      ],
      beneficiaries: "Poor families whose homes were lost or damaged.",
    },
    {
      id: "balik-uma",
      name: "CAIFDP: Balik Uma",
      short: "Balik Uma",
      pillar: "development",
      icon: "sprout",
      image: null,
      summary: "Organic and sustainable farming training for rural parish farmers.",
      description: "“Back to the farm.” Under the CAIFDP, Balik Uma trains small farmers in organic, sustainable agriculture so that farming families can earn a fair and dignified living while caring for the land.",
      objectives: [
        "Train farmers in organic and sustainable farming",
        "Strengthen farmers' groups within parishes",
        "Promote care for creation through agriculture",
      ],
      beneficiaries: "Small farming families in rural parishes of the Archdiocese.",
    },
    {
      id: "tabo",
      name: "Tabo sa Abot sa Parokya",
      short: "Tabo sa Parokya",
      pillar: "development",
      icon: "basket",
      image: null,
      summary: "Parish farmers' markets that connect growers directly with buyers.",
      description: "“A market of the harvest in the parish.” Tabo brings farmers' produce straight to parish communities, cutting out middlemen so that rural farmers receive a fairer income.",
      objectives: [
        "Link parish farmers directly to consumers",
        "Secure fairer income for rural farming families",
        "Build solidarity between urban and rural parishes",
      ],
      beneficiaries: "Rural farmers and the parish communities who buy from them.",
    },
    {
      id: "yslep",
      name: "Young Servant Leadership Educational Program (YSLEP)",
      short: "YSLEP",
      pillar: "development",
      icon: "cap",
      image: null,
      summary: "College grants, values formation and mentorship for poor but deserving youth.",
      description: "YSLEP supports young people through college while forming them as servant leaders — combining financial help with values formation and mentorship.",
      objectives: [
        "Provide college educational grants",
        "Form scholars in Christian values and servant leadership",
        "Offer mentorship throughout their studies",
      ],
      beneficiaries: "Poor but deserving young people pursuing college.",
    },
    {
      id: "cst-formation",
      name: "Catholic Social Teachings and Parish Formation",
      short: "CST & Parish Formation",
      pillar: "advocacy",
      icon: "book",
      image: null,
      summary: "Forming parishes in Catholic Social Teaching and strengthening Parish Social Action Ministries.",
      description: "This program equips parishes to live out the Church for the Poor: forming leaders in Catholic Social Teachings, strengthening Parish Social Action Ministries (PSAM), and offering First Aid and Basic Life Support training.",
      objectives: [
        "Strengthen Parish Social Action Ministries (PSAM)",
        "Form lay leaders in Catholic Social Teachings",
        "Provide First Aid and Basic Life Support training",
        "Advocate for environmental care and the dignity of the poor",
      ],
      beneficiaries: "Parish social action workers, lay leaders and parish communities.",
    },
    {
      id: "hiv-tb",
      name: "HIV/AIDS and Tuberculosis Awareness",
      short: "HIV/AIDS & TB Awareness",
      pillar: "advocacy",
      icon: "ribbon",
      image: null,
      summary: "Public health awareness and prevention for HIV/AIDS and tuberculosis.",
      description: "Through awareness and prevention work in communities and parishes, this program helps reduce stigma and encourages people to seek testing and treatment for HIV/AIDS and tuberculosis.",
      objectives: [
        "Raise awareness on HIV/AIDS and TB prevention",
        "Reduce stigma within communities and parishes",
        "Encourage early testing and treatment",
      ],
      beneficiaries: "Communities and vulnerable sectors across the Archdiocese.",
    },
  ],

  /* Only confirmed figures. Source: current Cebu Caritas partners page. */
  stats: [
    { value: "113+", label: "Parish Caritas Units across the Archdiocese", source: "Cebu Caritas partners page" },
    { value: "3", label: "Pillars of the Alay Kapwa Tripod" },
    { value: "8", label: "Programs serving the poor" },
  ],

  /* Partners as listed on the current Cebu Caritas partners page.
     TODO: replace text tiles with official logos once files are provided. */
  partners: [
    { group: "Church & Parish", items: ["Parish Caritas Units of the Archdiocese of Cebu", "Caritas Philippines", "Caritas Germany"] },
    { group: "Academic", items: ["Cebu Technological University", "University of San Carlos – JPIC", "Cebu Institute of Medicine", "Cebu Doctors' University"] },
    { group: "Corporate & Foundations", items: ["GT Foundation", "Metrobank Foundation", "LH Foundation", "PLDT & Smart Communications", "Tanging Yaman Foundation"] },
    { group: "Faith-Based & NGO", items: ["The Church of Jesus Christ of Latter-day Saints", "PhilCHAN-Cebu", "Home of Hope of St. Camillus"] },
    { group: "Government & Legal", items: ["DOJ Parole and Probation Administration – Region 7", "Integrated Bar of the Philippines – Cebu & Cebu City Chapters", "Local government units and barangays"] },
  ],

  /* Published coverage of Cebu Caritas. Each links to its source.
     Add official announcements here (newest first is automatic). */
  news: [
    { date: "2026-04-07", category: "Stewardship", title: "Church, partners install artificial reefs off Cebu to boost fish stocks", source: "CBCP News via Interaksyon", url: "https://interaksyon.philstar.com/tag/cebu-caritas-inc/", summary: "The Church in Cebu and its partners, including Cebu Caritas, placed artificial reefs to help restore fish stocks for coastal communities." },
    { date: "2025-11-06", category: "Disaster Response", title: "Cebu archbishop urges help for victims of Typhoon ‘Tino’", source: "Interaksyon", url: "https://interaksyon.philstar.com/tag/cebu-caritas/", summary: "An appeal for support for families affected by the deadly typhoon that struck Cebu." },
    { date: "2025-10-03", dateLabel: "October 2025", category: "Disaster Response", title: "Church brings aid and hope after major earthquake", source: "EWTN News", url: "https://www.ewtnnews.com/world/asia-pacific/church-brings-aid-hope-after-major-earthquake-in-philippines", summary: "Caritas Cebu sent an assessment team to the hardest-hit areas as the Archdiocese and LH Foundation launched “Hatag Paglaum” humanitarian aid." },
    { date: "2023-04-14", category: "Rehabilitation", title: "Cebu Caritas turns over transitional shelters to 65 families", source: "CBCP News via Interaksyon", url: "https://interaksyon.philstar.com/tag/cebu-caritas/", summary: "Transitional shelters were handed over to families rebuilding their lives after disaster." },
    { date: "2023-02-17", category: "Rehabilitation", title: "Cebu Caritas turns over housing units to ‘Odette’ victims", source: "CBCP News via Interaksyon", url: "https://interaksyon.philstar.com/tag/cebu-caritas/", summary: "Housing units were turned over to survivors of Typhoon Odette as part of long-term recovery." },
    { date: "2021-09-01", category: "Organization", title: "Caritas unveils new logo and social media accounts", source: "SunStar Cebu", url: "https://www.sunstar.com.ph/cebu/local-news/caritas-unveils-new-logo-social-media-accounts", summary: "Cebu Caritas introduced its new logo and relaunched its official social media pages." },
  ],

  /* Upcoming events. Leave empty to show the "follow us" message.
     Example: { date: "2027-02-14", title: "Alay Kapwa launch", place: "Cebu Metropolitan Cathedral", url: "" } */
  events: [],

  volunteer: {
    areas: [
      { id: "medical", label: "Medical missions", text: "Assist at clinics and medical missions — health professionals and support volunteers welcome.", icon: "stethoscope" },
      { id: "relief", label: "Relief & disaster response", text: "Help pack and distribute relief goods when emergencies strike.", icon: "lifebuoy" },
      { id: "parish", label: "Parish social action", text: "Serve through your parish's Social Action Ministry and Parish Caritas.", icon: "church" },
      { id: "farmers", label: "Farmers' markets", text: "Support Tabo sa Parokya markets and Balik Uma farming activities.", icon: "basket" },
      { id: "youth", label: "Youth & formation", text: "Join formation, awareness and advocacy activities for young people.", icon: "spark" },
      { id: "skills", label: "Share your skills", text: "Photography, writing, design, IT, teaching — skills that help the mission grow.", icon: "camera" },
    ],
  },
};
