/* All landing page text, in English and Amharic. The two objects must keep
   the same shape. Titles are arrays: one entry per line.

   What the page promises follows the supplier flow in the backend
   (backend/src/rental-service/supplier and rental-request): Wheellol reviews
   each car, agrees the price with the owner and the customer, signs the
   contract with the customer, and cars go out with a driver. */

const en = {
  nav: {
    label: "Main",
    home: "Wheellol home",
    how: "How it works",
    owners: "Why list",
    papers: "What you need",
    rent: "Rent a car",
    faq: "Questions",
    cta: "List your car",
    language: "Language",
  },
  badges: {
    play: "Get Wheellol on Google Play",
    apple: "Download Wheellol on the App Store",
  },
  follow: "Follow us",
  hero: {
    kicker: "For car owners in Ethiopia",
    title: ["Put your car", "to work."],
    lede: "List it on Wheellol. We find the customers, agree the price with you and take care of the contract. You follow every trip, and what it earned, in the app.",
    renter: "Need a car instead? See how renting works",
    facts: [
      { label: "Every car", text: "Checked by our team first" },
      { label: "Price", text: "Agreed with you, in birr" },
      { label: "Availability", text: "Hide your car any time" },
      { label: "Earnings", text: "Each trip listed in the app" },
    ],
  },
  how: {
    kicker: "How it works",
    title: ["From parked", "to paid."],
    lede: "You need a supplier account in the Wheellol app and a car in good condition.",
    steps: [
      {
        title: "Add your car",
        text: "Create a supplier account, then enter the make, model, year and plate number. The app shows you which photos to take and which papers to upload.",
      },
      {
        title: "We check it",
        text: "Our team goes through the details, photos and papers. Customers only see your car once it's approved.",
      },
      {
        title: "We bring the trip",
        text: "A customer sends their dates and destinations. We speak to them, agree the price for your car with you and prepare the contract.",
      },
      {
        title: "Follow the trip and your earnings",
        text: "The app shows the dates, the route, the number of days and your amount for every rental.",
      },
    ],
  },
  owners: {
    kicker: "Why list with us",
    title: ["Less chasing.", "More driving."],
    lede: "Finding customers, talking prices and writing contracts takes time. That part is our job.",
    cta: "List your car",
    points: [
      {
        title: "We deal with the customer",
        text: "Calls, questions and paperwork come to Wheellol. The customer signs a rental contract before the trip.",
      },
      {
        title: "You decide when it's available",
        text: "Using the car yourself this month? Hide it in the app, and show it again when it's free.",
      },
      {
        title: "You can see the numbers",
        text: "Your report lists what each car has earned and what's coming up, trip by trip. Got several cars? They're all in one account.",
      },
    ],
  },
  cars: {
    kicker: "Cars on Wheellol",
    title: ["Have one", "like these?"],
    lede: "These are some of the models on Wheellol. The photos show the model; in the app, each listing has photos of the actual car.",
    cta: "List yours",
    more: "Own a different model? You can list that too.",
    items: {
      lc76: { type: "4x4 wagon", text: "Five doors and room for luggage, for long trips on rough roads." },
      lc79: { type: "4x4 pickup", text: "An open bed for gear, supplies and work trips." },
      lc78: { type: "Troop carrier", text: "A long body with seats for a group and their bags." },
      prado: { type: "4x4 SUV", text: "Comfortable on the highway and capable off it." },
      hilux: { type: "Double-cab pickup", text: "Four doors, five seats and an open bed at the back." },
    },
  },
  papers: {
    kicker: "What you need",
    title: ["Get these ready", "before you start."],
    lede: "With everything in one place, you can add your car in one go. If something is missing, you can still add it later.",
    noteTitle: "Changed something?",
    note: "When you edit a listing, we check it again before customers see it.",
    sheet: "Your car's file",
    photo: "Photo",
    paper: "Paper",
    stamp: "Approved",
    items: [
      { label: "The car from all four sides, and both plates", kind: "photo" },
      { label: "Doors, seats, dashboard and boot", kind: "photo" },
      { label: "Libre (ownership book)", kind: "paper" },
      { label: "Bolo (yearly inspection)", kind: "paper" },
      { label: "Insurance", kind: "paper" },
      { label: "Driver's licence, front and back", kind: "paper" },
      { label: "Business licence and VAT certificate, if you have them", kind: "paper" },
    ],
  },
  rent: {
    kicker: "Need a car?",
    title: ["Rent one,", "with a driver."],
    lede: "For field work, business travel or a long trip between cities. It's the same Wheellol app.",
    steps: [
      { title: "Send a request", text: "Choose the cars you want, your pickup city, destinations and dates." },
      { title: "Agree the price", text: "Our team calls you to go through the trip and settle the price in birr." },
      { title: "Sign and go", text: "Sign the contract, and the car arrives with its driver." },
    ],
  },
  faq: {
    kicker: "Questions",
    title: ["Before you list."],
    items: [
      {
        q: "Who sets the price?",
        a: "We agree it with you for each rental. It depends on the car, the route and the number of days. Your amount then appears in the app.",
      },
      {
        q: "How does Wheellol make money?",
        a: "The customer pays Wheellol for the rental, and Wheellol keeps the difference between that price and the amount agreed with you.",
      },
      {
        q: "Who drives my car?",
        a: "Cars go out with a driver. The rental contract doesn't allow customers to drive the car themselves. Only a driver supplied or approved by Wheellol may drive it.",
      },
      {
        q: "Can I list more than one car?",
        a: "Yes. Add as many as you own to the same account. The report shows each car separately.",
      },
      {
        q: "Can I take my car off Wheellol?",
        a: "You can hide it from new customers at any time. If it has never been booked, you can also delete it.",
      },
    ],
  },
  contact: {
    title: "Contact us",
    prompt: "Have another question? Call or email us.",
  },
  closing: {
    title: ["Your car is parked.", "Let's change that."],
    lede: "Download Wheellol, create a supplier account and add your car.",
  },
  footer: {
    line: "Car rental from people across Ethiopia.",
    owners: "Car owners",
    renters: "Renters",
    app: "Get the app",
    legal:
      "Google Play and the Google Play logo are trademarks of Google LLC. App Store is a service mark of Apple Inc.",
  },
};

const am = {
  nav: {
    label: "ዋና ማውጫ",
    home: "የWheellol መነሻ ገጽ",
    how: "እንዴት ይሠራል",
    owners: "ለምን Wheellol",
    papers: "የሚያስፈልጉ ነገሮች",
    rent: "መኪና ይከራዩ",
    faq: "ጥያቄዎች",
    cta: "መኪናዎን ያስመዝግቡ",
    language: "ቋንቋ",
  },
  badges: {
    play: "Wheellolን ከGoogle Play ያውርዱ",
    apple: "Wheellolን ከApp Store ያውርዱ",
  },
  follow: "ይከተሉን",
  hero: {
    kicker: "በኢትዮጵያ ላሉ የመኪና ባለቤቶች",
    title: ["መኪናዎን", "ሥራ ላይ ያውሉ።"],
    lede: "መኪናዎን Wheellol ላይ ያስመዝግቡ። ደንበኛ እንፈልጋለን፣ በዋጋው ከእርስዎ ጋር እንስማማለን፣ ውሉንም እናዘጋጃለን። እርስዎ እያንዳንዱን ጉዞና ያስገኘውን ገቢ በመተግበሪያው ይከታተላሉ።",
    renter: "መኪና መከራየት ይፈልጋሉ? እንዴት እንደሚሠራ ይመልከቱ",
    facts: [
      { label: "እያንዳንዱ መኪና", text: "አስቀድሞ በቡድናችን ይታያል" },
      { label: "ዋጋ", text: "ከእርስዎ ጋር በስምምነት፣ በብር" },
      { label: "ዝግጁነት", text: "መኪናዎን በፈለጉ ጊዜ መደበቅ ይችላሉ" },
      { label: "ገቢ", text: "እያንዳንዱ ጉዞ በመተግበሪያው ይታያል" },
    ],
  },
  how: {
    kicker: "እንዴት ይሠራል",
    title: ["ከቆመ መኪና", "ወደ ገቢ።"],
    lede: "የሚያስፈልግዎ በWheellol መተግበሪያ የአቅራቢ አካውንት እና በጥሩ ሁኔታ ላይ ያለ መኪና ነው።",
    steps: [
      {
        title: "መኪናዎን ያስገቡ",
        text: "የአቅራቢ አካውንት ይክፈቱ፤ ከዚያ የመኪናውን ስም፣ ሞዴል፣ የምርት ዓመት እና የሰሌዳ ቁጥር ያስገቡ። የትኞቹን ፎቶዎች ማንሳት እና የትኞቹን ሰነዶች ማስገባት እንዳለብዎ መተግበሪያው ያሳይዎታል።",
      },
      {
        title: "እኛ እናረጋግጣለን",
        text: "ቡድናችን መረጃውን፣ ፎቶዎቹን እና ሰነዶቹን ይመለከታል። ደንበኞች መኪናዎን የሚያዩት ከጸደቀ በኋላ ብቻ ነው።",
      },
      {
        title: "ሥራውን እናመጣለን",
        text: "ደንበኛው የሚፈልግበትን ቀን እና መድረሻ ይልካል። እኛ ደንበኛውን እናነጋግራለን፣ በመኪናዎ ዋጋ ከእርስዎ ጋር እንስማማለን፣ ውሉንም እናዘጋጃለን።",
      },
      {
        title: "ጉዞውን እና ገቢዎን ይከታተሉ",
        text: "መተግበሪያው የእያንዳንዱን ኪራይ ቀን፣ መስመር፣ የቀናት ብዛት እና የእርስዎን ክፍያ ያሳያል።",
      },
    ],
  },
  owners: {
    kicker: "ለምን ከእኛ ጋር",
    title: ["ደንበኛ ፍለጋውን", "ለእኛ ይተዉት።"],
    lede: "ደንበኛ መፈለግ፣ ዋጋ መደራደር እና ውል ማዘጋጀት ጊዜ ይወስዳል። ያ የእኛ ሥራ ነው።",
    cta: "መኪናዎን ያስመዝግቡ",
    points: [
      {
        title: "ደንበኛውን እኛ እናስተናግዳለን",
        text: "ስልክ፣ ጥያቄ እና የወረቀት ሥራ ወደ Wheellol ይመጣል። ደንበኛው ከጉዞው በፊት የኪራይ ውል ይፈርማል።",
      },
      {
        title: "መቼ እንደሚከራይ እርስዎ ይወስናሉ",
        text: "በዚህ ወር መኪናውን ራስዎ ይጠቀሙበታል? በመተግበሪያው ይደብቁት፤ ነፃ ሲሆን መልሰው ያሳዩት።",
      },
      {
        title: "ገቢዎን በግልጽ ያያሉ",
        text: "ሪፖርቱ እያንዳንዱ መኪና ያስገኘውን እና ወደፊት የሚያስገኘውን ገቢ በየጉዞው ያሳያል። ብዙ መኪና አለዎት? ሁሉም በአንድ አካውንት ውስጥ ይሆናሉ።",
      },
    ],
  },
  cars: {
    kicker: "Wheellol ላይ ያሉ መኪኖች",
    title: ["እንደነዚህ ያለ", "መኪና አለዎት?"],
    lede: "እነዚህ Wheellol ላይ ካሉ ሞዴሎች ጥቂቶቹ ናቸው። ፎቶዎቹ ሞዴሉን ብቻ ያሳያሉ፤ በመተግበሪያው ውስጥ ግን የእያንዳንዱ መኪና የራሱ ፎቶ አለ።",
    cta: "የእርስዎን ያስመዝግቡ",
    more: "ሌላ ሞዴል አለዎት? እሱንም ማስመዝገብ ይችላሉ።",
    items: {
      lc76: { type: "4x4 ዋገን", text: "አምስት በር እና ሰፊ የሻንጣ ቦታ ያለው፤ ለረጅምና ለአስቸጋሪ መንገድ።" },
      lc79: { type: "4x4 ፒክአፕ", text: "ለዕቃ፣ ለአቅርቦት እና ለሥራ ጉዞ የሚሆን ክፍት የጭነት ቦታ ያለው።" },
      lc78: { type: "የቡድን መኪና", text: "ለቡድን እና ለሻንጣቸው የሚበቃ ረጅም መኪና።" },
      prado: { type: "4x4 SUV", text: "በአስፋልት ላይ ምቹ፣ ከአስፋልት ውጭም ብርቱ።" },
      hilux: { type: "ደብል ካቢን ፒክአፕ", text: "አራት በር፣ አምስት መቀመጫ እና ከኋላ ክፍት የጭነት ቦታ።" },
    },
  },
  papers: {
    kicker: "የሚያስፈልጉ ነገሮች",
    title: ["ከመጀመርዎ በፊት", "እነዚህን ያዘጋጁ።"],
    lede: "ሁሉም ከተዘጋጀ መኪናዎን በአንድ ጊዜ አስገብተው መጨረስ ይችላሉ። የጎደለ ነገር ካለ በኋላም መጨመር ይችላሉ።",
    noteTitle: "የቀየሩት ነገር አለ?",
    note: "የመኪናዎን መረጃ ሲያስተካክሉ፣ ደንበኞች ከማየታቸው በፊት እንደገና እናረጋግጣለን።",
    sheet: "የመኪናዎ ፋይል",
    photo: "ፎቶ",
    paper: "ሰነድ",
    stamp: "ጸድቋል",
    items: [
      { label: "መኪናው ከአራቱም አቅጣጫ፣ ሁለቱም ሰሌዳዎች", kind: "photo" },
      { label: "በሮች፣ መቀመጫዎች፣ ዳሽቦርድ እና የዕቃ ቦታ", kind: "photo" },
      { label: "ሊብሬ", kind: "paper" },
      { label: "ቦሎ (ዓመታዊ ምርመራ)", kind: "paper" },
      { label: "ኢንሹራንስ", kind: "paper" },
      { label: "መንጃ ፈቃድ፣ የፊት እና የኋላ ገጽ", kind: "paper" },
      { label: "ንግድ ፈቃድ እና የቫት ምዝገባ ሰርተፍኬት፣ ካለዎት", kind: "paper" },
    ],
  },
  rent: {
    kicker: "መኪና ይፈልጋሉ?",
    title: ["ከሾፌር ጋር", "ይከራዩ።"],
    lede: "ለመስክ ሥራ፣ ለሥራ ጉዞ ወይም ከከተማ ወደ ከተማ ለሚደረግ ረጅም ጉዞ። መተግበሪያው ያው Wheellol ነው።",
    steps: [
      { title: "ጥያቄ ይላኩ", text: "የሚፈልጓቸውን መኪኖች፣ የሚነሱበትን ከተማ፣ መድረሻዎን እና ቀኑን ይምረጡ።" },
      { title: "በዋጋው ይስማሙ", text: "ቡድናችን ደውሎልዎ ስለ ጉዞው ይነጋገራል፤ ዋጋውም በብር ይወሰናል።" },
      { title: "ፈርመው ይጓዙ", text: "ውሉን ይፈርሙ፤ መኪናው ከነሾፌሩ ይመጣል።" },
    ],
  },
  faq: {
    kicker: "ጥያቄዎች",
    title: ["ከማስመዝገብዎ በፊት።"],
    items: [
      {
        q: "ዋጋውን የሚወስነው ማን ነው?",
        a: "ለእያንዳንዱ ኪራይ ከእርስዎ ጋር ተነጋግረን እንስማማለን። ዋጋው እንደ መኪናው፣ እንደ መስመሩ እና እንደ ቀናቱ ብዛት ይለያያል። ከዚያ የእርስዎ ክፍያ በመተግበሪያው ይታያል።",
      },
      {
        q: "Wheellol ገቢ የሚያገኘው እንዴት ነው?",
        a: "ደንበኛው የኪራዩን ክፍያ ለWheellol ይከፍላል። ደንበኛው በሚከፍለው ዋጋ እና ከእርስዎ ጋር በተስማማነው ክፍያ መካከል ያለው ልዩነት የWheellol ነው።",
      },
      {
        q: "መኪናዬን የሚነዳው ማን ነው?",
        a: "መኪኖች የሚወጡት ከሾፌር ጋር ነው። በኪራይ ውሉ መሠረት ደንበኛው ራሱ መንዳት አይችልም። መኪናውን መንዳት የሚችለው Wheellol ያቀረበው ወይም የፈቀደለት ሾፌር ብቻ ነው።",
      },
      {
        q: "ከአንድ በላይ መኪና ማስመዝገብ እችላለሁ?",
        a: "አዎ። ያለዎትን መኪኖች ሁሉ በአንድ አካውንት ማስገባት ይችላሉ። ሪፖርቱ እያንዳንዱን መኪና ለየብቻ ያሳያል።",
      },
      {
        q: "መኪናዬን ከWheellol ማውጣት እችላለሁ?",
        a: "በማንኛውም ጊዜ ከአዳዲስ ደንበኞች መደበቅ ይችላሉ። ተከራይቶ የማያውቅ ከሆነ መሰረዝም ይችላሉ።",
      },
    ],
  },
  contact: {
    title: "ያግኙን",
    prompt: "ሌላ ጥያቄ አለዎት? ይደውሉልን ወይም ኢሜይል ይላኩልን።",
  },
  closing: {
    title: ["መኪናዎ ቆሟል?", "ሥራ እናስይዘው።"],
    lede: "Wheellolን ያውርዱ፣ የአቅራቢ አካውንት ይክፈቱ እና መኪናዎን ያስገቡ።",
  },
  footer: {
    line: "በመላው ኢትዮጵያ ካሉ ባለቤቶች የመኪና ኪራይ።",
    owners: "ለመኪና ባለቤቶች",
    renters: "ለተከራዮች",
    app: "መተግበሪያውን ያውርዱ",
    legal: en.footer.legal,
  },
};

export const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "am", label: "አማ", name: "አማርኛ" },
];

export const CONTENT = { en, am };
