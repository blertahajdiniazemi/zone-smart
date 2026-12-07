/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP SMART & AUTOMATION — SKEDARI I PËRMBAJTJES
   ---------------------------------------------------------------------
   Ky është skedari juaj. Gjithçka që lexon vizitori jeton këtu:
   numri i telefonit, teksti, shërbimet, skenarët, hapat e punës.

   Nëse doni të ndryshoni një fjalë në faqe, ndryshoni atë këtu —
   jo në index.html, jo në style.css.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. KONTAKTI
   DISPLAY_PHONE  — ashtu si shfaqet në faqe. Formatojeni si të doni.
   CALL_PHONE     — ai që telefonohet vërtet: kodi i shtetit + shifrat,
                    pa hapësira. Mos e prekni përveçse kur ndërron numri.
   WHATSAPP       — vetëm shifrat, pa "+" dhe pa hapësira.
   EMAIL          — ku shkojnë kërkesat e dërguara me email.
   --------------------------------------------------------------------- */
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const WHATSAPP      = "38349588211";
const EMAIL         = "info@zonegroup-ks.com";

const REGION       = "Kosovë";
const LAST_UPDATED = "Gusht 2026";

/* ---------------------------------------------------------------------
   2. NAVIGIMI
   Çdo zë lidhet me një seksion të faqes. "id" duhet të përputhet me
   id-në e seksionit në index.html. "rail" është emri i shkurtër që
   shfaqet në shiritin e statusit në anën e djathtë (vetëm desktop).
   --------------------------------------------------------------------- */
const NAV = [
  { id: "krye",       label: "Ballina",        rail: "BALLINA" },
  { id: "zgjidhjet",  label: "Zgjidhjet",      rail: "ZGJIDHJET" },
  { id: "integrimi",  label: "Integrimi",      rail: "INTEGRIMI" },
  { id: "shtepia",    label: "Smart Home",     rail: "SHTËPIA" },
  { id: "ndertesa",   label: "Ndërtesa & BMS", rail: "NDËRTESA" },
  { id: "energjia",   label: "Energjia",       rail: "ENERGJIA" },
  { id: "procesi",    label: "Si funksionon",  rail: "PROCESI" },
  { id: "oferta",     label: "Kërko ofertë",   rail: "OFERTA" }
];

/* ---------------------------------------------------------------------
   3. HERO — pjesa e parë që sheh vizitori
   --------------------------------------------------------------------- */
const HERO = {
  eyebrow: "Sisteme inteligjente për shtëpi dhe ndërtesa",
  titleTop: "Hapësira që",
  titleFlow: "mendojnë për ju.",
  tagline:
    "Shtëpi dhe ndërtesa inteligjente, BMS, automatizim, IoT dhe integrim " +
    "profesional i sistemeve — të gjitha të bashkuara në një platformë të " +
    "vetme kontrolli.",
  ctaPrimary:   { label: "Kërko ofertë",   href: "#oferta" },
  ctaSecondary: { label: "Shiko zgjidhjet", href: "#zgjidhjet" },

  /* Tri fakte përshkruese nën hero. Mbajini të vërteta dhe të thjeshta. */
  facts: [
    { label: "Objekte",  value: "Shtëpi · Ndërtesa · Biznese" },
    { label: "Sisteme",  value: "Nëntë fusha integrimi" },
    { label: "Kontroll", value: "Telefon · Panel · BMS" }
  ]
};

/* ---------------------------------------------------------------------
   4. SKENARËT
   Përdoren në dy vende: paneli i kontrollit në hero dhe dhoma
   interaktive te seksioni Smart Home. Të njëjtat të dhëna, dy pamje.

   light   0–100  ndriçimi
   blind   0–100  sa të hapura janë perdet (100 = plotësisht të hapura)
   temp    numër  temperatura në °C
   warmth  0–100  ngjyra e dritës (0 = e ftohtë, 100 = e ngrohtë)
   secure  true/false  a është aktiv sistemi i sigurisë
   --------------------------------------------------------------------- */
const SCENARIOS = [
  {
    key: "mengjes",
    name: "Mirëmëngjes",
    time: "07:00",
    note: "Perdet hapen ngadalë, klima ngrohet para se të zgjoheni dhe ndriçimi ndizet i butë.",
    steps: ["Hapen perdet", "Klima shkon në 21.5°", "Ndriçim i butë 40%"],
    light: 40, blind: 100, temp: 21.5, warmth: 55, secure: false
  },
  {
    key: "dalje",
    name: "Dalje nga shtëpia",
    time: "08:30",
    note: "Një prekje para se të dilni: gjithçka fiket, konsumi bie dhe siguria aktivizohet.",
    steps: ["Fiken dritat", "Klima në kursim", "Aktivizohet siguria"],
    light: 0, blind: 45, temp: 18, warmth: 50, secure: true
  },
  {
    key: "mbremje",
    name: "Mbrëmje",
    time: "20:15",
    note: "Ndriçimi bëhet i ngrohtë, perdet mbyllen dhe klima kthehet në temperaturën tuaj.",
    steps: ["Ndriçim i ngrohtë 65%", "Mbyllen perdet", "Klima në 22.5°"],
    light: 65, blind: 10, temp: 22.5, warmth: 90, secure: false
  },
  {
    key: "nate",
    name: "Natën",
    time: "23:40",
    note: "Dritat fiken përveç atyre orientuese, perdet mbyllen dhe siguria kalon në gjendje nate.",
    steps: ["Ndriçim orientues 8%", "Perdet mbyllen", "Siguria në gjendje nate"],
    light: 8, blind: 0, temp: 20, warmth: 100, secure: true
  }
];

/* ---------------------------------------------------------------------
   5. ZGJIDHJET — kartelat e shërbimeve
   "code" është etiketa e vogël me shkronja monospace në kartelë.
   "icon" zgjedh vizatimin: home, building, bms, iot, auto, energy,
   light, hvac, integrate.
   --------------------------------------------------------------------- */
const SERVICES = [
  {
    code: "SH-01", icon: "home", title: "Smart Home",
    text: "Ndriçimi, klima, perdet, siguria dhe pajisjet shtëpiake bashkohen në një sistem të vetëm, që kontrollohet nga telefoni, tableti ose paneli në mur.",
    tags: ["Ndriçim", "Klimë", "Perde", "Skenarë", "Siguri"]
  },
  {
    code: "SB-02", icon: "building", title: "Smart Building",
    text: "Sistemet teknike të një ndërtese të tërë — ngrohja, ventilimi, ndriçimi, qasja dhe siguria — lidhen dhe menaxhohen nga një pikë e vetme.",
    tags: ["HVAC", "Qasje", "Ventilim", "Hijëzim", "Monitorim"]
  },
  {
    code: "BMS-03", icon: "bms", title: "BMS",
    text: "Një platformë qendrore për monitorimin, kontrollin dhe optimizimin e sistemeve teknike të ndërtesës, në kohë reale dhe nga një ekran i vetëm.",
    tags: ["Monitorim", "Alarme", "Raporte", "Kontroll qendror"]
  },
  {
    code: "IOT-04", icon: "iot", title: "IoT",
    text: "Sensorë dhe pajisje që komunikojnë mes vete: matin, njoftojnë dhe reagojnë pa pasur nevojë që dikush t'i kujtojë.",
    tags: ["Sensorë", "Njoftime", "Të dhëna", "Reagim automatik"]
  },
  {
    code: "AUT-05", icon: "auto", title: "Automatizim",
    text: "Skenarë që ekzekutohen vetë sipas orarit, prezencës, temperaturës ose dritës natyrale. Ju vendosni rregullën një herë; sistemi e mban.",
    tags: ["Orar", "Prezencë", "Skenarë", "Kushte ambienti"]
  },
  {
    code: "NRG-06", icon: "energy", title: "Menaxhim energjie",
    text: "Monitorim i konsumit sipas zonave dhe ndalje automatike e pajisjeve që punojnë pa nevojë, në orët kur askush nuk është aty.",
    tags: ["Konsum sipas zonave", "Kontroll automatik", "Optimizim HVAC"]
  },
  {
    code: "LGT-07", icon: "light", title: "Ndriçim inteligjent",
    text: "Dimming, sensorë prezence, skenarë dhe kontroll sipas orarit — nga çelësi në mur, nga paneli ose nga aplikacioni.",
    tags: ["Dimming", "Sensorë prezence", "Skenarë", "Orar"]
  },
  {
    code: "HVC-08", icon: "hvac", title: "HVAC dhe klimë",
    text: "Ngrohja, ftohja, ventilimi, termostatet dhe fan coil-at punojnë të koordinuara, dhomë për dhomë dhe zonë për zonë.",
    tags: ["Ngrohje", "Ftohje", "Ventilim", "Fan coil", "Termostate"]
  },
  {
    code: "INT-09", icon: "integrate", title: "Integrim sistemesh",
    text: "Pajisje nga prodhues të ndryshëm nuk mjaftojnë vetëm të instalohen — ato duhet të flasin me njëra-tjetrën. Kjo është puna jonë kryesore.",
    tags: ["Protokolle", "Programim", "Testim", "Një ndërfaqe"]
  }
];

/* ---------------------------------------------------------------------
   6. DIAGRAMI I INTEGRIMIT — "Një sistem. Kontroll i plotë."
   Sistemet hyrëse lart, platforma në mes, ndërfaqet poshtë.
   --------------------------------------------------------------------- */
const INTEGRATION = {
  eyebrow: "Integrimi",
  title: "Një sistem. Kontroll i plotë.",
  text:
    "Shumica e objekteve kanë tashmë ndriçim, klimë, perde dhe siguri — " +
    "por secila punon vetëm. Ne i lidhim ato në një platformë të vetme, ku " +
    "flasin me njëra-tjetrën dhe kontrollohen nga i njëjti vend.",
  sources: [
    { icon: "light",    label: "Ndriçimi" },
    { icon: "hvac",     label: "Klima" },
    { icon: "blind",    label: "Perdet" },
    { icon: "shield",   label: "Siguria" },
    { icon: "energy",   label: "Energjia" },
    { icon: "sensor",   label: "Sensorët" }
  ],
  hubTitle: "ZONE SMART CONTROL",
  hubNote: "Një platformë",
  outputs: [
    { icon: "phone",  label: "Telefon" },
    { icon: "tablet", label: "Tablet" },
    { icon: "panel",  label: "Panel" },
    { icon: "bms",    label: "BMS" }
  ]
};

/* ---------------------------------------------------------------------
   7. SMART HOME
   --------------------------------------------------------------------- */
const SMART_HOME = {
  eyebrow: "Smart Home",
  title: "Shtëpia juaj, në kontrollin tuaj.",
  text:
    "Integrim dhe automatizim i ndriçimit, klimës, perdeve, sigurisë dhe " +
    "pajisjeve të tjera në një sistem të vetëm inteligjent. Zgjidhni një " +
    "skenar më poshtë dhe shikoni se çfarë ndodh në dhomë.",
  features: [
    "Kontroll nga telefoni dhe tableti",
    "Panele me prekje në mur",
    "Ndriçim inteligjent dhe dimming",
    "Kontroll i temperaturës dhomë për dhomë",
    "Perde dhe roleta automatike",
    "Skenarë të personalizuar",
    "Monitorim nga distanca",
    "Integrim me sistemet e sigurisë"
  ]
};

/* ---------------------------------------------------------------------
   8. NDËRTESA & BMS
   --------------------------------------------------------------------- */
const BUILDING = {
  eyebrow: "Smart Building & BMS",
  title: "Një ndërtesë e tërë, nga një ekran i vetëm.",
  text:
    "Për hotele, zyra, qendra tregtare dhe objekte publike, sistemet teknike " +
    "nuk mund të mbahen me mend. BMS-i i mbledh të gjitha në një pamje: çfarë " +
    "po punon, sa po harxhon dhe çfarë ka dalë jashtë parametrave.",
  objects: [
    "Hotele", "Zyra", "Ndërtesa kolektive", "Qendra tregtare",
    "Restorante", "Objekte industriale", "Ndërtesa publike", "Modernizim objektesh"
  ],
  /* Pikat që monitoron një BMS. "state" vetëm për pamje: ok | watch */
  points: [
    { label: "HVAC",             value: "Në punë",     state: "ok" },
    { label: "Temperatura",      value: "21.8 °C",     state: "ok" },
    { label: "Ventilimi",        value: "Zona 1–4",    state: "ok" },
    { label: "Ndriçimi",         value: "62 %",        state: "ok" },
    { label: "Konsumi",          value: "Në monitorim", state: "ok" },
    { label: "Alarmet teknike",  value: "Asnjë aktiv", state: "ok" },
    { label: "Kontrolli i qasjes", value: "Aktiv",     state: "ok" },
    { label: "Pompat",           value: "2 nga 2",     state: "ok" },
    { label: "Filtrat",          value: "Servisim së shpejti", state: "watch" }
  ],
  benefits: [
    "Kontroll i centralizuar i të gjitha sistemeve",
    "Monitorim në kohë reale",
    "Identifikim më i shpejtë i problemeve",
    "Automatizim i proceseve të përditshme",
    "Menaxhim më i lehtë për stafin teknik",
    "Sisteme që zgjerohen me objektin"
  ]
};

/* ---------------------------------------------------------------------
   9. ENERGJIA
   Shifrat e mëposhtme janë një SHEMBULL ILUSTRUES i ndarjes së konsumit
   në një objekt zyre. Nuk janë premtim kursimi. Nëse keni të dhëna
   reale nga një projekt, zëvendësojini këtu.
   --------------------------------------------------------------------- */
const ENERGY = {
  eyebrow: "Efikasiteti",
  title: "Nuk mund të menaxhoni atë që nuk e matni.",
  text:
    "Hapi i parë nuk është kursimi — është pamja. Kur shihni sa harxhon " +
    "secila zonë dhe në cilat orë, bëhet e qartë ku po humbet energjia. " +
    "Pastaj automatizimi e ndalon atë humbje pa e vënë re askush.",
  disclaimer:
    "Ndarja e mëposhtme është një shembull ilustrues i konsumit në një objekt " +
    "zyre. Vlerat reale maten gjithmonë në objektin tuaj.",
  zones: [
    { label: "HVAC dhe ventilim", share: 46 },
    { label: "Ndriçim",           share: 24 },
    { label: "Pajisje dhe priza", share: 18 },
    { label: "Uji i ngrohtë",     share: 8  },
    { label: "Të tjera",          share: 4  }
  ],
  levers: [
    "Monitorim i konsumit sipas zonave",
    "Ndalje automatike jashtë orarit",
    "Optimizim i punës së HVAC",
    "Ndriçim sipas prezencës dhe dritës natyrale",
    "Raporte periodike të konsumit"
  ]
};

/* ---------------------------------------------------------------------
   10. PSE ZONE SMART & AUTOMATION
   --------------------------------------------------------------------- */
const WHY = {
  eyebrow: "Pse ne",
  title: "Integrues sistemesh, jo shitës pajisjesh.",
  text:
    "Një pajisje inteligjente e blerë veç është vetëm një pajisje. Vlera vjen " +
    "kur disa sisteme punojnë bashkë, dhe kjo kërkon projektim, programim dhe " +
    "testim — jo vetëm instalim.",
  items: [
    { title: "Integrim profesional",   text: "Sisteme nga prodhues të ndryshëm të lidhura në një ndërfaqe të vetme." },
    { title: "Projektim sipas objektit", text: "Zgjidhja niset nga objekti dhe nevoja juaj, jo nga një katalog i gatshëm." },
    { title: "Teknologji moderne",     text: "Pajisje dhe protokolle të provuara, që mbështeten edhe pas viteve." },
    { title: "Kontroll i centralizuar", text: "Një vend nga ku shihet dhe kontrollohet gjithçka." },
    { title: "Sisteme të shkallëzueshme", text: "Filloni me një zonë dhe zgjerohuni më vonë pa e ndërruar bazën." },
    { title: "Automatizim inteligjent", text: "Skenarë që i përshtaten mënyrës si përdoret vërtet hapësira." },
    { title: "Efikasitet energjetik",  text: "Konsumi bëhet i dukshëm dhe i kontrollueshëm, zonë për zonë." },
    { title: "Mbështetje teknike",     text: "Nuk mbaron me instalimin: mirëmbajtje, ndryshime dhe ndihmë kur duhet." }
  ]
};

/* ---------------------------------------------------------------------
   11. SI FUNKSIONON — procesi
   --------------------------------------------------------------------- */
const PROCESS = {
  eyebrow: "Procesi",
  title: "Nga një telefonatë te një sistem që punon.",
  steps: [
    { title: "Na kontaktoni",                text: "Një telefonatë ose një kërkesë e shkurtër me atë që keni në mendje." },
    { title: "Analizojmë objektin",          text: "Shohim objektin, instalimet ekzistuese dhe si përdoret hapësira." },
    { title: "Projektojmë sistemin",         text: "Përcaktojmë zonat, funksionet dhe mënyrën si do të lidhen sistemet." },
    { title: "Përcaktojmë pajisjet",         text: "Zgjedhim pajisjet dhe integrimet e duhura, me ofertë të qartë." },
    { title: "Instalojmë dhe programojmë",   text: "Montimi, konfigurimi dhe programimi i skenarëve sipas marrëveshjes." },
    { title: "Testojmë sistemin",            text: "Provojmë çdo funksion dhe ju tregojmë si përdoret, pa terma të komplikuar." },
    { title: "Mbështetje dhe mirëmbajtje",   text: "Mbetemi në dispozicion për ndryshime, zgjerime dhe mirëmbajtje." }
  ]
};

/* ---------------------------------------------------------------------
   12. FORMA E OFERTËS
   Faqja nuk ka server. Forma e përgatit mesazhin dhe e dërgon në
   WhatsApp ose në email — ju e merrni gjithsesi.
   --------------------------------------------------------------------- */
const QUOTE = {
  eyebrow: "Kërko ofertë",
  title: "Na tregoni objektin. Ne kthehemi me një zgjidhje.",
  text:
    "Plotësoni sa më poshtë dhe dërgojeni në WhatsApp ose me email. " +
    "Nëse ju del më shpejt, telefononi drejtpërdrejt — flisni me ne, jo me një formular.",
  interests: [
    "Smart Home", "Smart Building", "BMS", "IoT", "Automatizim",
    "Ndriçim", "HVAC", "Menaxhim energjie", "Integrim sistemesh"
  ],
  objectTypes: [
    "Shtëpi ose vilë", "Banesë", "Ndërtesë kolektive", "Zyra", "Hotel",
    "Restorant", "Qendër tregtare", "Objekt industrial", "Objekt publik", "Tjetër"
  ],
  stages: ["Projekt i ri", "Në ndërtim", "Objekt ekzistues", "Vetëm po informohem"]
};

/* ---------------------------------------------------------------------
   13. TEKSTET E NDËRFAQES
   Etiketat, butonat dhe mesazhet e vogla. Ndryshojini vetëm nëse doni
   fjalorth tjetër në tërë faqen.
   --------------------------------------------------------------------- */
const TEXT = {
  brandTop: "ZONE",
  brandBottom: "SMART & AUTOMATION",
  menuOpen: "Hap menynë",
  menuClose: "Mbyll menynë",
  callLabel: "Telefono direkt",
  quoteCta: "Kërko ofertë",

  panelTitle: "Paneli i kontrollit",
  panelRoom: "Dhoma e ndenjes",
  panelLight: "Ndriçimi",
  panelClimate: "Klima",
  panelBlinds: "Perdet",
  panelSecurity: "Siguria",
  panelOn: "Aktive",
  panelOff: "Joaktive",
  panelScenarios: "Skenarët",
  panelHint: "Prekni një skenar",

  roomLabel: "Pamje e dhomës",
  scenarioAt: "në orën",

  formName: "Emri dhe mbiemri",
  formNamePh: "Emri dhe mbiemri",
  formPhone: "Numri i telefonit",
  formPhonePh: "+383 4X XXX XXX",
  formEmail: "Email (opsional)",
  formEmailPh: "emri@kompania.com",
  formObject: "Lloji i objektit",
  formObjectPh: "Zgjidhni një opsion",
  formStage: "Në cilën fazë jeni?",
  formLocation: "Qyteti ose vendndodhja",
  formLocationPh: "p.sh. Prishtinë",
  formInterests: "Çfarë ju intereson?",
  formInterestsHint: "Zgjidhni një ose disa",
  formMessage: "Diçka që duhet ta dimë (opsional)",
  formMessagePh: "Sipërfaqja, numri i dhomave, afati, ose çfarëdo detaji tjetër.",
  formSendWhatsapp: "Dërgo në WhatsApp",
  formSendEmail: "Dërgo me email",
  formOrCall: "ose telefononi",
  formNote: "Nuk ruajmë asgjë në faqe. Mesazhi hapet në WhatsApp ose në emailin tuaj dhe e dërgoni ju.",

  errName: "Shkruani emrin që t'ju drejtohemi si duhet.",
  errPhone: "Na duhet një numër ku t'ju kthejmë përgjigje.",
  errPhoneShort: "Ky numër duket i shkurtër — kontrollojeni edhe një herë.",
  errInterest: "Zgjidhni së paku një fushë që ju intereson.",
  errEmail: "Kjo adresë email nuk duket e plotë.",

  msgIntro: "Kërkesë për ofertë — Zone Smart & Automation",
  msgName: "Emri",
  msgPhone: "Telefoni",
  msgEmail: "Email",
  msgObject: "Objekti",
  msgStage: "Faza",
  msgLocation: "Vendndodhja",
  msgInterests: "Interesat",
  msgMessage: "Shënim",

  footerNote:
    "Zone Smart & Automation është pjesë e Zone Group. Ndërtojmë sisteme " +
    "inteligjente për shtëpi, ndërtesa dhe objekte komerciale në gjithë Kosovën.",
  footerSister: "Kërkoni pronë? Vizitoni Zone Real Estate",
  footerSisterUrl: "https://realestate.zonegroup-ks.com",
  footerRights: "Të gjitha të drejtat e rezervuara."
};

window.ZONE_SMART = {
  DISPLAY_PHONE, CALL_PHONE, WHATSAPP, EMAIL, REGION, LAST_UPDATED,
  NAV, HERO, SCENARIOS, SERVICES, INTEGRATION, SMART_HOME, BUILDING,
  ENERGY, WHY, PROCESS, QUOTE, TEXT
};
