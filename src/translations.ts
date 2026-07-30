export type Language = 'en' | 'sw';

export interface TranslationSchema {
  // Navigation
  home: string;
  about: string;
  menu: string;
  buildMeal: string;
  gallery: string;
  chefs: string;
  testimonials: string;
  reservations: string;
  blog: string;
  contact: string;

  // Hero Section
  heroSubtitle: string;
  heroTitle: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroTagline: string;
  heroBtnReserve: string;
  heroBtnMenu: string;
  heroBtnPlay: string;

  // Hero Feature Highlights
  heroFeatureFresh: string;
  heroFeatureDelivery: string;
  heroFeatureReturns: string;
  heroFeatureSecure: string;

  // Promo Card
  promoBadge: string;
  promoTitle: string;
  promoDesc: string;
  promoBtn: string;

  // Quick Info & Features
  specialsTitle: string;
  specialsSubtitle: string;
  specialsBtnAdd: string;
  statsDinners: string;
  statsChefs: string;
  statsIngredients: string;
  statsYears: string;
  featurePristineTitle: string;
  featurePristineDesc: string;
  featureAuthenticTitle: string;
  featureAuthenticDesc: string;
  featureDeliveryTitle: string;
  featureDeliveryDesc: string;

  // About Section
  aboutHeading: string;
  aboutTitle: string;
  aboutPara1: string;
  aboutPara2: string;
  aboutPara3: string;
  aboutSignatureTitle: string;

  // Menu Section
  menuHeading: string;
  menuTitle: string;
  menuPara: string;
  menuSearchPlaceholder: string;
  menuBtnAll: string;
  menuRating: string;
  menuPrice: string;
  menuBtnAddCart: string;

  // Meal Builder Section
  builderHeading: string;
  builderTitle: string;
  builderPara: string;
  builderStep1: string;
  builderStep1Desc: string;
  builderStep2: string;
  builderStep2Desc: string;
  builderStep3: string;
  builderStep3Desc: string;
  builderStep4: string;
  builderStep4Desc: string;
  builderStep5: string;
  builderStep5Desc: string;
  builderSelected: string;
  builderCustomMealTotal: string;
  builderBtnAddCart: string;
  builderQty: string;

  // Gallery Section
  galleryHeading: string;
  galleryTitle: string;
  galleryPara: string;
  galleryExpand: string;

  // Chefs Section
  chefsHeading: string;
  chefsTitle: string;
  chefsPara: string;
  chefsExp: string;
  chefsSpecialty: string;

  // Testimonials Section
  testiHeading: string;
  testiTitle: string;
  testiPatron: string;

  // Reservations Section
  resHeading: string;
  resTitle: string;
  resPara: string;
  resSubtitle: string;
  resInfoPara: string;
  resLunch: string;
  resDinner: string;
  resPrivateBoardroom: string;
  resCallUs: string;
  resFormName: string;
  resFormPhone: string;
  resFormEmail: string;
  resFormDate: string;
  resFormTime: string;
  resFormGuests: string;
  resFormOccasion: string;
  resFormRequests: string;
  resBtnConfirm: string;
  resBookingSuccess: string;
  resReceiptSummary: string;
  resReceiptGuest: string;
  resReceiptDate: string;
  resReceiptTime: string;
  resReceiptGuests: string;
  resReceiptOccasion: string;
  resReceiptEmailAlert: string;
  resReceiptClose: string;

  // Blog Section
  blogHeading: string;
  blogTitle: string;
  blogPara: string;
  blogReadMore: string;

  // Contact Section
  contactHeading: string;
  contactTitle: string;
  contactHq: string;
  contactAddressLabel: string;
  contactPhoneLabel: string;
  contactEmailLabel: string;
  contactHoursTitle: string;
  contactFormTitle: string;
  contactFormBtnSend: string;
  contactMapLabel: string;
  contactMapPreview: string;

  // Footer Section
  footerDesc: string;
  footerGazette: string;
  footerGazetteDesc: string;
  footerSubscribed: string;
  footerNewsletterPlaceholder: string;
  footerGetInTouch: string;
  footerRights: string;
  footerCraftedWith: string;

  // Cart Drawer
  cartTitle: string;
  cartClear: string;
  cartEmptyTitle: string;
  cartEmptyDesc: string;
  cartBtnBrowse: string;
  cartSelectedDishes: string;
  cartUnitCustomPlate: string;
  cartDetailsHeading: string;
  cartOrderFulfilment: string;
  cartSpecialInstructions: string;
  cartTotalLabel: string;
  cartBtnCheckout: string;

  // Order Page
  orderNav: string;
  orderTitle: string;
  orderPara: string;
  orderFormName: string;
  orderFormEmail: string;
  orderFormPhone: string;
  orderFormDelivery: string;
  orderFormPickup: string;
  orderFormAddress: string;
  orderFormItems: string;
  orderFormInstructions: string;
  orderBtnSubmit: string;
  orderBtnSending: string;
  orderWhatsappBtn: string;
  orderSuccess: string;

  // Admin Dashboard
  adminNav: string;
  adminTitle: string;
  adminReservations: string;
  adminOrders: string;
  adminStatsTotalRes: string;
  adminStatsTodayRes: string;
  adminStatsTotalOrders: string;
  adminStatsPending: string;
  adminStatsCompleted: string;
  adminSearch: string;
  adminFilterDate: string;
  adminFilterStatus: string;
  adminStatusPending: string;
  adminStatusConfirmed: string;
  adminStatusCompleted: string;
  adminStatusNew: string;
  adminStatusPreparing: string;
  adminStatusReady: string;
  adminStatusDelivered: string;
  adminTableCustomer: string;
  adminTablePhone: string;
  adminTableEmail: string;
  adminTableDate: string;
  adminTableTime: string;
  adminTableGuests: string;
  adminTableItems: string;
  adminTableAddress: string;
  adminTableStatus: string;
  adminNoData: string;
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    home: 'Home',
    about: 'About Us',
    menu: 'Savor Menu',
    buildMeal: 'Build Meal',
    gallery: 'Gallery',
    chefs: 'Our Chefs',
    testimonials: 'Testimonials',
    reservations: 'Reservations',
    blog: 'Blog',
    contact: 'Contact Us',

    heroSubtitle: 'The Kingstone Difference',
    heroTitle: 'Authentic Taste, Hand-Crafted Luxury',
    heroTitleLine1: 'Authentic Taste,',
    heroTitleLine2: 'Hand-Crafted Luxury',
    heroTagline: 'Indulge in ancestral wood-smoked delicacies, rich Swahili spices, and crisp organic highlands greens, crafted by master chefs in the heart of Nairobi.',
    heroBtnReserve: 'Reserve Table',
    heroBtnMenu: 'Explore Menu',
    heroBtnPlay: 'Our Kitchen Story',

    heroFeatureFresh: 'Fresh Products',
    heroFeatureDelivery: 'Fast Delivery',
    heroFeatureReturns: 'Easy Returns',
    heroFeatureSecure: 'Secure Payments',

    promoBadge: 'Special Offer',
    promoTitle: '10% Off First Order',
    promoDesc: 'Use code KINGSTONE10',
    promoBtn: 'Claim Offer',

    specialsTitle: 'Today’s Chef Specials',
    specialsSubtitle: 'Savor the masterfully curated signature tastes of the day.',
    specialsBtnAdd: 'Add to Basket',
    statsDinners: 'Memorable Dinners',
    statsChefs: 'Culinary Artists',
    statsIngredients: 'Organic Sourced',
    statsYears: 'Combined Legacy',
    featurePristineTitle: 'Pristine Open Kitchen',
    featurePristineDesc: 'Observe our highly trained chefs orchestrating traditional meals under ultra-strict safety standards.',
    featureAuthenticTitle: 'Authentic Legacy Recipes',
    featureAuthenticDesc: 'We preserve original tribal preparation steps, hand-grinding our masalas daily.',
    featureDeliveryTitle: 'Express Local Delivery',
    featureDeliveryDesc: 'Direct transit from our premium grills to your residential address via secure WhatsApp integration.',

    aboutHeading: 'The Imperial Legacy',
    aboutTitle: 'Preserving the Soul of Kenyan Gastronomy',
    aboutPara1: 'Kingstone Restaurant was founded to serve as a cultural sanctuary, where the vast geographical flavors of Kenya converge. We honor the rich soils of our land by sourcing our traditional greens from cooperative farming groups in Limuru and organic beef from the golden plains of Laikipia.',
    aboutPara2: 'From the smoky wood fires of our grandmother’s homestead to the high-pressure modern kitchens of the capital, our journey represents an uncompromised path of culinary perfection. Every plate is structured to carry a chapter of history, seasoned with genuine warmth.',
    aboutPara3: 'We welcome you to dine with royalty. It is more than a meal; it is a sacred sensory connection to the beautiful valleys, fresh lakes, and majestic coastal paths of our ancestral home.',
    aboutSignatureTitle: 'Founder & Culinary Director',

    menuHeading: 'The Royal Banquet',
    menuTitle: 'Savor Our Curated Menu',
    menuPara: 'Filter through our wide culinary spectrum, from hot, fluffy traditional breakfast delicacies to Lake Victoria whole fish and premium charcoal-grilled Nyama Choma.',
    menuSearchPlaceholder: 'Search dishes... (e.g. Ugali, Pilau, Samosa, Juice)',
    menuBtnAll: 'All Categories',
    menuRating: 'Rating',
    menuPrice: 'KSh',
    menuBtnAddCart: 'Add to Basket',

    builderHeading: 'The Custom Plate Maker',
    builderTitle: 'Step-by-Step Customizer',
    builderPara: 'Select your preferred starch base, protein main, fresh traditional vegetable side, extra toppings, and cold beverage. We bundle them in a pristine, compartmentalized dining box.',
    builderStep1: 'Step 1: Starch Base',
    builderStep1Desc: 'Choose your premium energy grain.',
    builderStep2: 'Step 2: Rich Protein',
    builderStep2Desc: 'Choose your tender main meat or legume.',
    builderStep3: 'Step 3: Traditional Greens',
    builderStep3Desc: 'Fresh, organic nutrient greens.',
    builderStep4: 'Step 4: Flavor Enhancer (Optional)',
    builderStep4Desc: 'Add dynamic toppings.',
    builderStep5: 'Step 5: Chilled Drink',
    builderStep5Desc: 'Complement your meal with a cool beverage.',
    builderSelected: 'Selected',
    builderCustomMealTotal: 'Custom Plate Total',
    builderBtnAddCart: 'Add Custom Plate to Basket',
    builderQty: 'Quantity',

    galleryHeading: 'The Visual Journal',
    galleryTitle: 'Kingstone Dining Moments',
    galleryPara: 'Take a sensory walkthrough of our pristine open kitchens, luxurious dining rooms, cultural banquet events, and premium curated dishes. Click any photo to expand.',
    galleryExpand: 'Expand Photo',

    chefsHeading: 'The Culinary Masters',
    chefsTitle: 'Meet Our Master Chefs',
    chefsPara: 'Representing Kenya’s diverse regional cultures, our executive team brings centuries-old wood-smoking, seaside coconut simmer, and spiced pilau secrets together in modern, pristine synergy.',
    chefsExp: 'Years Exp',
    chefsSpecialty: 'Specialty',

    testiHeading: 'The Voice of Diners',
    testiTitle: 'Loved by Kenyans, Praised by All',
    testiPatron: 'Patron',

    resHeading: 'The Sovereign Table',
    resTitle: 'Reserve Your Fine Table',
    resPara: 'Secure a premium space for family dinners, cozy couples retreats, corporate events, or friendly reunions. Your seat at the Kingstone table awaits.',
    resSubtitle: 'Dine with Majesty',
    resInfoPara: 'We accommodate up to 150 guests simultaneously. If you have extremely complex needs (large wedding banquets, exclusive corporate events), please reach out directly via our hotlines.',
    resLunch: 'Lunch: 11:30 AM — 3:00 PM',
    resDinner: 'Dinner: 5:30 PM — 11:00 PM',
    resPrivateBoardroom: 'Private Boardroom Available',
    resCallUs: '• Call: +254 141 930 750',
    resFormName: 'Full Name *',
    resFormPhone: 'Phone Number *',
    resFormEmail: 'Email Address *',
    resFormDate: 'Date *',
    resFormTime: 'Time *',
    resFormGuests: 'Number of Guests *',
    resFormOccasion: 'Special Occasion',
    resFormRequests: 'Special Requests (Optional)',
    resBtnConfirm: 'Confirm Table Booking',
    resBookingSuccess: 'Table Booked successfully!',
    resReceiptSummary: 'Habari! Your booking with Kingstone Restaurant has been successfully scheduled. Here is your receipt summary:',
    resReceiptGuest: 'Guest:',
    resReceiptDate: 'Date:',
    resReceiptTime: 'Time:',
    resReceiptGuests: 'Guests count:',
    resReceiptOccasion: 'Occasion:',
    resReceiptEmailAlert: 'A verification email was sent. If you need to cancel, please call at least 2 hours prior.',
    resReceiptClose: 'Dine Again / Close Window',

    blogHeading: 'The Sovereign Chronicle',
    blogTitle: 'Our Food Stories & Blog',
    blogPara: 'Delve deeper into Kenya’s complex culinary geography. Explore ancestral spicing guides, nutritional breakdowns of indigenous greens, and behind-the-scenes farm cooperative interviews.',
    blogReadMore: 'Read More',

    contactHeading: 'The Sanctuary Gates',
    contactTitle: 'Connect With Us',
    contactHq: 'Corporate Headquarters',
    contactAddressLabel: 'Our Address',
    contactPhoneLabel: 'Hotlines',
    contactEmailLabel: 'E-mail Support',
    contactHoursTitle: 'Operating Hours',
    contactFormTitle: 'Send Direct Inquiry',
    contactFormBtnSend: 'Send Direct Inquiry',
    contactMapLabel: 'Live Google Maps Coordinates',
    contactMapPreview: 'Interactive Map Preview',

    footerDesc: 'Kingstone is dedicated to preserving the deep, genuine soul of traditional Kenyan recipes, serving them in an elegant, modern, high-end fine dining ambiance in Nairobi.',
    footerGazette: 'The Royal Gazette',
    footerGazetteDesc: 'Subscribe to receive updates on weekend live jazz bands, newly curated seasonal menus, and exclusive chef tables.',
    footerSubscribed: 'Enrolled Successfully!',
    footerNewsletterPlaceholder: 'Your Email Address',
    footerGetInTouch: 'Get in Touch',
    footerRights: '2026 Kingstone Restaurant. All Rights Reserved. Kenya.',
    footerCraftedWith: 'Crafted with for Authentic Flavours.',

    cartTitle: 'Your Order Basket',
    cartClear: 'Clear',
    cartEmptyTitle: 'Your basket is empty',
    cartEmptyDesc: 'Return to our Savor Menu or try our step-by-step custom meal builder to add delicious dishes.',
    cartBtnBrowse: 'Continue Browsing',
    cartSelectedDishes: 'Selected Dishes',
    cartUnitCustomPlate: 'Custom Meal Plate',
    cartDetailsHeading: 'Delivery details',
    cartOrderFulfilment: 'Order Fulfilment Type *',
    cartSpecialInstructions: 'Special Instructions (Optional)',
    cartTotalLabel: 'Estimated Order Total:',
    cartBtnCheckout: 'Order via WhatsApp',

    orderNav: 'Order Now',
    orderTitle: 'Place Your Order',
    orderPara: 'Fill in your details and let us know what you\'d like. We\'ll confirm your order shortly.',
    orderFormName: 'Full Name',
    orderFormEmail: 'Email Address',
    orderFormPhone: 'Phone Number',
    orderFormDelivery: 'Delivery',
    orderFormPickup: 'Pickup',
    orderFormAddress: 'Delivery Address',
    orderFormItems: 'Ordered Items',
    orderFormInstructions: 'Special Instructions',
    orderBtnSubmit: 'Submit Order',
    orderBtnSending: 'Submitting Order...',
    orderWhatsappBtn: 'Continue to WhatsApp',
    orderSuccess: 'Order placed successfully.',

    adminNav: 'Admin',
    adminTitle: 'Admin Dashboard',
    adminReservations: 'Reservations',
    adminOrders: 'Orders',
    adminStatsTotalRes: 'Total Reservations',
    adminStatsTodayRes: 'Today\'s Reservations',
    adminStatsTotalOrders: 'Total Orders',
    adminStatsPending: 'Pending Orders',
    adminStatsCompleted: 'Completed Orders',
    adminSearch: 'Search',
    adminFilterDate: 'Filter by Date',
    adminFilterStatus: 'Filter by Status',
    adminStatusPending: 'Pending',
    adminStatusConfirmed: 'Confirmed',
    adminStatusCompleted: 'Completed',
    adminStatusNew: 'New',
    adminStatusPreparing: 'Preparing',
    adminStatusReady: 'Ready',
    adminStatusDelivered: 'Delivered',
    adminTableCustomer: 'Customer',
    adminTablePhone: 'Phone',
    adminTableEmail: 'Email',
    adminTableDate: 'Date',
    adminTableTime: 'Time',
    adminTableGuests: 'Guests',
    adminTableItems: 'Items',
    adminTableAddress: 'Address',
    adminTableStatus: 'Status',
    adminNoData: 'No data available.',
  },
  sw: {
    home: 'Nyumbani',
    about: 'Kuhusu',
    menu: 'Menyu',
    buildMeal: 'Unda Sahani',
    gallery: 'Picha',
    chefs: 'Wapishi',
    testimonials: 'Ushuhuda',
    reservations: 'Weka Meza',
    blog: 'Blogu',
    contact: 'Mawasiliano',

    heroSubtitle: 'UHURU WA UKWELI WA MAPISHI',
    heroTitle: 'Urithi Halisi wa Kenya Ukikutana na Anasa ya Kisasa',
    heroTitleLine1: 'Urithi Halisi wa Kenya',
    heroTitleLine2: 'Anasa ya Kisasa',
    heroTagline: 'Furahia vyakula vya asili vya moshi wa kuni, viungo tajiri vya Waswahili, na mboga safi za asili za nyanda za juu, vilivyotayarishwa na wapishi wataalamu katikati ya jiji la Nairobi.',
    heroBtnReserve: 'Hifadhi Meza',
    heroBtnMenu: 'Chunguza Menyu',
    heroBtnPlay: 'Hadithi ya Jiko Letu',

    heroFeatureFresh: 'Bidhaa Safi',
    heroFeatureDelivery: 'Uwasilishaji Haraka',
    heroFeatureReturns: 'Kurudisha Rahisi',
    heroFeatureSecure: 'Malipo Salama',

    promoBadge: 'Ofa Maalum',
    promoTitle: 'Punguzo 10% Agizo la Kwanza',
    promoDesc: 'Tumia neno KINGSTONE10',
    promoBtn: 'Dai Ofa',

    specialsTitle: 'Maalum ya Mpishi Leo',
    specialsSubtitle: 'Onja ladha maalum zilizoratibiwa kwa ustadi za siku.',
    specialsBtnAdd: 'Ongeza kwenye Kikapu',
    statsDinners: 'Chakula cha Kumbukumbu',
    statsChefs: 'Wasanii wa Mapishi',
    statsIngredients: 'Viungo Asilia',
    statsYears: 'Urithi wa Pamoja',
    featurePristineTitle: 'Jiko Wazi Safi',
    featurePristineDesc: 'Tazama wapishi wetu waliofunzwa sana wakiandaa vyakula vya asili chini ya viwango thabiti vya usalama.',
    featureAuthenticTitle: 'Mapishi ya Urithi Halisi',
    featureAuthenticDesc: 'Tunahifadhi hatua asili za maandalizi ya kikabila, tukisaga masanduku yetu ya viungo kila siku.',
    featureDeliveryTitle: 'Uwasilishaji wa Haraka',
    featureDeliveryDesc: 'Usafirishaji wa moja kwa moja kutoka kwa jiko letu la nyama choma hadi anwani yako ya makazi kupitia WhatsApp.',

    aboutHeading: 'Urithi wa Kifalme',
    aboutTitle: 'Kuhifadhi Nafsi ya Mapishi ya Kenya',
    aboutPara1: 'Kingstone Restaurant ilianzishwa ili kutumika kama patakatifu pa kitamaduni, ambapo ladha kubwa za kijiografia za Kenya zinakutana. Tunaheshimu udongo wenye utajiri wa ardhi yetu kwa kupata mboga zetu za asili kutoka kwa vikundi vya wakulima vya ushirika huko Limuru na nyama ya ng\'ombe ya asili kutoka nchi tambarare za dhahabu za Laikipia.',
    aboutPara2: 'Kutoka kwa moto wa kuni wenye moshi wa nyumba ya nyanya yetu hadi jikoni zenye shinikizo kubwa za kisasa za jiji kuu, safari yetu inawakilisha njia isiyo na maelezo ya ukamilifu wa mapishi. Kila sahani imeundwa kubeba sura ya historia, iliyotiwa ladha ya joto la kweli.',
    aboutPara3: 'Tunakukaribisha kula na kifalme. Ni zaidi ya chakula; ni muunganisho mtakatifu wa hisia kwa mabonde mazuri, maziwa safi, na njia nzuri za pwani za nyumba yetu ya asili.',
    aboutSignatureTitle: 'Mwanzilishi na Mkurugenzi wa Culinary',

    menuHeading: 'Karamu ya Kifalme',
    menuTitle: 'Furahia Menyu Yetu Iliyoratibiwa',
    menuPara: 'Chuja kupitia wigo wetu mpana wa mapishi, kutoka kwa vyakula vya asili vya kiamsha kinywa vyenye joto hadi samaki mzima wa Ziwa Victoria na nyama choma ya kwanza.',
    menuSearchPlaceholder: 'Tafuta vyakula... (k.m. Ugali, Pilau, Sambusa, Juisi)',
    menuBtnAll: 'Kundi Zote',
    menuRating: 'Ukadiriaji',
    menuPrice: 'KSh',
    menuBtnAddCart: 'Ongeza kwenye Kikapu',

    builderHeading: 'Mjenzi wa Sahani yako',
    builderTitle: 'Hatua kwa Hatua ya Sahani yako',
    builderPara: 'Chagua wanga uupendao, protini, mboga za asili, viungo vya ziada, na kinywaji baridi. Tunaviweka pamoja katika sanduku safi la chakula.',
    builderStep1: 'Hatua ya 1: Chakula cha Wanga',
    builderStep1Desc: 'Chagua wanga wako wa hali ya juu.',
    builderStep2: 'Hatua ya 2: Protini Tajiri',
    builderStep2Desc: 'Chagua nyama yako laini au kunde.',
    builderStep3: 'Hatua ya 3: Mboga za Asili',
    builderStep3Desc: 'Mboga safi, zenye virutubisho vya asili.',
    builderStep4: 'Hatua ya 4: Ongeza Ladha (Hiari)',
    builderStep4Desc: 'Ongeza viungo vya juu vya kuvutia.',
    builderStep5: 'Hatua ya 5: Kinywaji Baridi',
    builderStep5Desc: 'Kamilisha mlo wako kwa kinywaji baridi.',
    builderSelected: 'Ilichaguliwa',
    builderCustomMealTotal: 'Jumla ya Sahani Maalum',
    builderBtnAddCart: 'Ongeza Sahani kwenye Kikapu',
    builderQty: 'Idadi',

    galleryHeading: 'Visual Journal yetu',
    galleryTitle: 'Nyakati za Kula Kingstone',
    galleryPara: 'Chukua matembezi ya hisia ya jikoni zetu safi zilizofunguliwa, vyumba vya kulia vya kifahari, hafla za karamu za kitamaduni, na sahani zilizoratibiwa vizuri. Bonyeza picha yoyote ili kuikuza.',
    galleryExpand: 'Kuza Picha',

    chefsHeading: 'Mabwana wa Mapishi',
    chefsTitle: 'Kutana na Wapishi Wetu Wakuu',
    chefsPara: 'Wakiwakilisha tamaduni mbalimbali za kikanda za Kenya, timu yetu ya watendaji inaleta mbinu za karne nyingi za kuvuta moshi wa kuni, mchuzi wa nazi wa pwani, na siri za pilau za viungo pamoja katika harakati za kisasa.',
    chefsExp: 'Miaka ya Uzoefu',
    chefsSpecialty: 'Utaalam',

    testiHeading: 'Sauti za Walaji',
    testiTitle: 'Inapendwa na Wakenya, Inasifiwa na Wote',
    testiPatron: 'Mteja wetu',

    resHeading: 'Meza Kuu ya Kifalme',
    resTitle: 'Hifadhi Meza Yako Bora',
    resPara: 'Weka nafasi ya kipekee kwa chakula cha jioni cha familia, mapumziko ya wanandoa, hafla za ushirika, na marafiki zenu. Kiti chako kwenye meza ya Kingstone kinakusubiri.',
    resSubtitle: 'Kula kwa Utukufu',
    resInfoPara: 'Tunaweza kubeba hadi wageni 150 kwa wakati mmoja. Ikiwa una mahitaji makubwa zaidi (karamu za harusi, hafla za kibinafsi), tafadhali wasiliana nasi moja kwa moja kupitia simu.',
    resLunch: 'Chakula cha Mchana: 11:30 AM — 3:00 PM',
    resDinner: 'Chakula cha Jioni: 5:30 PM — 11:00 PM',
    resPrivateBoardroom: 'Chumba cha Kibinafsi cha Mkutano Kipo',
    resCallUs: '• Simu: +254 141 930 750',
    resFormName: 'Jina Kamili *',
    resFormPhone: 'Nambari ya Simu *',
    resFormEmail: 'Barua Pepe *',
    resFormDate: 'Tarehe *',
    resFormTime: 'Saa *',
    resFormGuests: 'Idadi ya Wageni *',
    resFormOccasion: 'Tukio Maalum',
    resFormRequests: 'Maombi Maalum (Hiari)',
    resBtnConfirm: 'Thibitisha Uhifadhi wa Meza',
    resBookingSuccess: 'Meza Imehifadhiwa kwa Mafanikio!',
    resReceiptSummary: 'Habari! Uhifadhi wako kwenye Hoteli ya Kingstone umepangwa vizuri sana. Huu hapa muhtasari wako wa risiti:',
    resReceiptGuest: 'Mgeni:',
    resReceiptDate: 'Tarehe:',
    resReceiptTime: 'Saa:',
    resReceiptGuests: 'Idadi ya Wageni:',
    resReceiptOccasion: 'Tukio:',
    resReceiptEmailAlert: 'Barua pepe ya uthibitisho imetumwa kwako. Kama unataka kufuta, piga simu masaa 2 kabla.',
    resReceiptClose: 'Funga Dirisha / Hifadhi Tena',

    blogHeading: 'Sovereign Chronicle wetu',
    blogTitle: 'Hadithi Zetu za Chakula na Blogu',
    blogPara: 'Chunguza kwa undani zaidi jiografia changamano ya chakula ya Kenya. Gundua miongozo ya viungo vya asili vya mababu, muhtasari wa lishe wa mboga za kienyeji, na mahojiano jikoni.',
    blogReadMore: 'Soma Zaidi',

    contactHeading: 'Lango la Sanctuary',
    contactTitle: 'Wasiliana Nasi',
    contactHq: 'Makao Makuu ya Kampuni',
    contactAddressLabel: 'Anwani Yetu',
    contactPhoneLabel: 'Simu za Dharura',
    contactEmailLabel: 'Msaada wa Barua Pepe',
    contactHoursTitle: 'Masaa ya Kazi',
    contactFormTitle: 'Tuma Ujumbe wa Moja kwa Moja',
    contactFormBtnSend: 'Tuma Ujumbe',
    contactMapLabel: 'Ramani ya Google Co-ordinates za Moja kwa Moja',
    contactMapPreview: 'Uhakiki wa Ramani ya Moja kwa Moja',

    footerDesc: 'Kingstone imejitolea kuhifadhi roho ya kweli na ya asili ya mapishi ya kienyeji ya Kenya, ikiwahudumia katika mazingira ya kifahari ya kisasa na ya kiwango cha juu huko Nairobi.',
    footerGazette: 'Royal Gazette yetu',
    footerGazetteDesc: 'Jiandikishe ili kupokea habari kuhusu bendi za live jazz za wikendi, menyu mpya za msimu, na meza maalum za mpishi.',
    footerSubscribed: 'Umejiunga kwa Mafanikio!',
    footerNewsletterPlaceholder: 'Barua Pepe Yako',
    footerGetInTouch: 'Wasiliana Nasi',
    footerRights: '2026 Kingstone Restaurant. Haki zote zimehifadhiwa. Kenya.',
    footerCraftedWith: 'Imetengenezwa kwa kwa ajili ya Ladha Halisi.',

    cartTitle: 'Kikapu chako cha Agizo',
    cartClear: 'Futa',
    cartEmptyTitle: 'Kikapu chako kiko tupu',
    cartEmptyDesc: 'Rudi kwenye Menyu yetu au jaribu mjenzi wa sahani yako ya hatua kwa hatua ili kuongeza vyakula vitamu.',
    cartBtnBrowse: 'Endelea Kuvinjari',
    cartSelectedDishes: 'Vyakula Vilivyochaguliwa',
    cartUnitCustomPlate: 'Sahani Maalum ya Chakula',
    cartDetailsHeading: 'Maelezo ya Uwasilishaji',
    cartOrderFulfilment: 'Aina ya Uwasilishaji wa Agizo *',
    cartSpecialInstructions: 'Maagizo Maalum (Hiari)',
    cartTotalLabel: 'Jumla ya Makadirio ya Agizo:',
    cartBtnCheckout: 'Agiza kupitia WhatsApp',

    orderNav: 'Agiza Mtandaoni',
    orderTitle: 'Weka Agizo Lako',
    orderPara: 'Jaza maelezo yako na utujulishe unachotaka. Tutathibitisha agizo lako hivi punde.',
    orderFormName: 'Jina Kamili',
    orderFormEmail: 'Anwani ya Barua Pepe',
    orderFormPhone: 'Nambari ya Simu',
    orderFormDelivery: 'Usafirishaji',
    orderFormPickup: 'Kuchukua',
    orderFormAddress: 'Anwani ya Usafirishaji',
    orderFormItems: 'Vitu Vilivyoagizwa',
    orderFormInstructions: 'Maelekezo Maalum',
    orderBtnSubmit: 'Wasilisha Agizo',
    orderBtnSending: 'Inawasilisha Agizo...',
    orderWhatsappBtn: 'Endelea kwa WhatsApp',
    orderSuccess: 'Agizo limesajiliwa kwa mafanikio.',

    adminNav: 'Wasimamizi',
    adminTitle: 'Dashibodi ya Wasimamizi',
    adminReservations: 'Uhifadhi',
    adminOrders: 'Maagizo',
    adminStatsTotalRes: 'Jumla ya Uhifadhi',
    adminStatsTodayRes: 'Uhifadhi wa Leo',
    adminStatsTotalOrders: 'Jumla ya Maagizo',
    adminStatsPending: 'Maagizo Yanasubiri',
    adminStatsCompleted: 'Maagizo Yamekamilika',
    adminSearch: 'Tafuta',
    adminFilterDate: 'Chuja kwa Tarehe',
    adminFilterStatus: 'Chuja kwa Hali',
    adminStatusPending: 'Inasubiri',
    adminStatusConfirmed: 'Imethibitishwa',
    adminStatusCompleted: 'Imekamilika',
    adminStatusNew: 'Mpya',
    adminStatusPreparing: 'Inaandaliwa',
    adminStatusReady: 'Iko Tayari',
    adminStatusDelivered: 'Imewasilishwa',
    adminTableCustomer: 'Mteja',
    adminTablePhone: 'Simu',
    adminTableEmail: 'Barua Pepe',
    adminTableDate: 'Tarehe',
    adminTableTime: 'Saa',
    adminTableGuests: 'Wageni',
    adminTableItems: 'Vitu',
    adminTableAddress: 'Anwani',
    adminTableStatus: 'Hali',
    adminNoData: 'Hakuna data inayopatikana.',
  }
};

// Simple dynamic translator helper for dynamically rendered items
export const translateItem = (lang: Language, item: any, field: 'name' | 'description' | 'title' | 'position' | 'specialty' | 'bio' | 'excerpt' | 'category' | 'role'): string => {
  const enValue = item[field] || '';
  if (lang === 'en') return enValue;

  // Let's create a mapper dictionary for key Swahili outputs
  const swahiliMapping: Record<string, string> = {
    // Categories
    'Breakfast': 'Kiamsha Kinywa',
    'Traditional Meals': 'Vyakula vya Kiasili',
    'Nyama Choma': 'Nyama Choma (Grilled)',
    'Fish': 'Samaki',
    'Chicken': 'Kuku',
    'Beef': 'Nyama ya Ng\'ombe',
    'Goat': 'Nyama ya Mbuzi',
    'Snacks': 'Vitafunio',
    'Fast Food': 'Vyakula vya Haraka',
    'Desserts': 'Vitindamlo',
    'Drinks': 'Vinywaji',

    // Item Names
    'Classic Mandazi': 'Mandazi ya Kawaida',
    'Soft layered Chapati': 'Chapati ya Kusukuma',
    'Golden Pancakes': 'Pancake za Dhahabu',
    'Kingstone Spanish Omelette': 'Omelette ya Kihispania ya Kingstone',
    'Boiled Eggs with Kachumbari': 'Mayai ya Chemsha na Kachumbari',
    'Farmers Sausages (Pair)': 'Soseji za Wakulima (Jozi)',
    'Kenyan Mixed Tea (Chai)': 'Chai ya Maziwa ya Kenya (Chai)',
    'House Coffee': 'Kahawa ya Nyumbani',
    'Nutritious Millet Porridge': 'Uji wa Mtama wenye Lishe',
    'White Cornmeal Ugali': 'Ugali wa Mahindi ya Nyeupe',
    'Sukuma Wiki (Collard Greens)': 'Sukuma Wiki',
    'Traditional Managu': 'Managu ya Kienyeji',
    'Sautéed Terere (Amaranth)': 'Terere ya Kukaangwa',
    'Mrenda (Jute Mallow)': 'Mrenda',
    'Traditional Mukimo': 'Mukimo ya Kiasili',
    'Classic Githeri': 'Githeri ya Kawaida',
    'Savory Irio': 'Irio ya Ladha',
    'Authentic Swahili Beef Pilau': 'Pilau ya Swahili ya Nyama',
    'Coastal Swahili Chicken Biryani': 'Biryani ya Kuku ya Swahili',
    'Green Bananas Matoke Stew': 'Mchuzi wa Matoke ya Ndizi',
    'Wali wa Nazi (Coconut Rice)': 'Wali wa Nazi',
    'Premium Nyama Choma (500g)': 'Nyama Choma ya Kwanza (500g)',
    'Mbuzi Choma (Goat Ribs 500g)': 'Mbuzi Choma (500g)',
    'Kuku Choma (Half Chicken)': 'Kuku Choma (Nusu Kuku)',
    'Pork Choma (500g)': 'Pork Choma (500g)',
    'Grilled Beef Ribeye Steak': 'Steki ya Ribeye ya Ng\'ombe',
    'Honey Glazed Goat Ribs': 'Mbuzi Choma wa Asali',
    'Whole Fried Tilapia': 'Tilapia Mzima wa Kukaangwa',
    'Nile Perch Fillet': 'Fillet ya Nile Perch',
    'Samaki wa Kupaka (Coastal Fish)': 'Samaki wa Kupaka',
    'Crispy Fish Fingers': 'Fish Fingers za Kukaangwa',
    'Deep Fried Southern Chicken (Quarter)': 'Kuku wa Kukaangwa (Robo)',
    'Grilled Herb Chicken': 'Kuku wa Kuchoma na Viungo',
    'Rich Swahili Chicken Curry': 'Mchuzi wa Kuku wa Swahili',
    'Homestyle Chicken Stew': 'Mchuzi wa Kuku wa Nyumbani',
    'Wet Fry Kienyeji Chicken (Half)': 'Kuku Kienyeji Wet Fry (Nusu)',
    'Kingstone Beef Stew': 'Mchuzi wa Nyama wa Kingstone',
    'Beef Wet Fry (Karanga)': 'Karanga ya Nyama (Wet Fry)',
    'Goat Meat Wet Fry (Mbuzi Karanga)': 'Mbuzi Wet Fry (Karanga)',
    'Beef Samosas (Pair)': 'Sambusa za Nyama (Jozi)',
    'Spiced Potato Bhajia': 'Bhajia za Viazi',
    'Viazi Karai': 'Viazi Karai',
    'Mega Beef Kebab': 'Kebab Kubwa ya Nyama',
    'Kingstone Deluxe Burger': 'Burger ya Kingstone Deluxe',
    'Nyama Choma Feast Pizza': 'Pizza ya Sikukuu ya Nyama Choma',
    'Chunky Masala Fries': 'Chipsi Masala',
    'Beef Shawarma Roll': 'Shawarma ya Nyama',
    'Fudge Chocolate Brownies': 'Brownies za Chokoleti',
    'Premium Red Velvet Cake Slice': 'Keki ya Red Velvet',
    'Double Scoop Ice Cream': 'Ice Cream ya Vijiko Viwili',
    'Kenyan Tropical Fruit Salad': 'Saladi ya Matunda ya Kitropiki',
    'Fresh Mango Juice': 'Juisi ya Embe Safi',
    'Passion Fruit Juice': 'Juisi ya Pasheni',
    'Freshly Squeezed Orange Juice': 'Juisi ya Chungwa Safi',
    'Classic Lemonade': 'Lemonade ya Kawaida',
    'Thick Chocolate Milkshake': 'Milkshake ya Chokoleti',
    'Chilled Sodas (300ml)': 'Soda Baridi (300ml)',
    'Mineral Water (500ml)': 'Maji ya Chupa (500ml)',
    'Passion-Mint Mocktail': 'Mocktail ya Pasheni na Mint',
    'Stoney Tangawizi': 'Stoney Tangawizi',
    'Coca-Cola Zero Sugar': 'Coca-Cola Zero Isiyo na Sukari',
    'Fanta Passion Fruit': 'Fanta ya Pasheni',
    'Novida Pineapple': 'Novida ya Nanasi',
    'Krest Bitter Lemon': 'Krest ya Ndimu na Uchungu',

    // Item Descriptions
    'Famous local Kenyan ginger soda, strong and intensely spicy ginger flavor.': 'Soda maarufu ya tangawizi ya Kenya, yenye ladha kali na viungo vya tangawizi.',
    'Refreshing classic Coke taste with absolutely zero sugar and zero calories.': 'Ladha ya asili ya Coke yenye kuburudisha bila sukari wala kalori kabisa.',
    'Vibrant and bubbly local Fanta option with a rich tropical passion fruit taste.': 'Fanta ya kienyeji yenye kupendeza na povu yenye ladha ya matunda ya pasheni ya kitropiki.',
    'Premium, non-alcoholic malt beverage with a crisp, refreshing pineapple aroma.': 'Kinywaji cha kwanza cha kimea kisicho na kileo chenye harufu nzuri na ya kuburudisha ya nanasi.',
    'Sharp, bubbly, and pleasantly bitter carbonated soft drink with a zesty lemon bite.': 'Kinywaji chenye ukali, povu, na uchungu wa kupendeza chenye ladha ya limao.',
    'Golden-brown, fluffy Kenyan-style cardamom-infused doughnuts, served warm.': 'Mandazi yenye rangi ya dhahabu ya kahawia, laini na yaliyotiwa iliki, yanayohudumiwa yakiwa ya joto.',
    'Multi-layered, soft, and flaky pan-fried flatbread, a classic Kenyan staple.': 'Chapati laini ya kusukuma ya kukaangwa kwenye kikaango, chakula cha asili cha Kenya.',
    'Three fluffy, home-style sweet pancakes served with organic honey or maple syrup.': 'Pancake tatu tamu za asili zinazohudumiwa na asali ya kikaboni au sharubati.',
    'Fluffy three-egg omelette stuffed with fresh onions, bell peppers, tomatoes, and herbs.': 'Omelette laini ya mayai matatu iliyojaa vitunguu safi, pilipili hoho, nyanya na viungo.',
    'Two organic boiled eggs sliced and topped with fresh, spicy tomato and onion salsa.': 'Mayai mawili ya chemsha yaliyokatwa na kuongezewa kachumbari safi ya nyanya na vitunguu.',
    'Two premium grilled beef or pork sausages, bursting with flavour.': 'Soseji mbili bora za kuchoma za ng\'ombe au nguruwe, zilizojaa ladha nzuri.',
    'Authentic spiced milk tea brewed with locally sourced tea leaves from Kericho and fresh milk.': 'Chai halisi ya maziwa iliyochemshwa na majani ya chai ya ndani kutoka Kericho na maziwa safi.',
    'Rich, aromatic black or white coffee made from premium Kenyan Arabica beans.': 'Kahawa nzuri, yenye harufu nzuri nyeusi au nyeupe iliyotengenezwa kwa kahawa ya Arabica ya Kenya.',
    'Traditional sour or sweet millet porridge, highly nutritious and comforting.': 'Uji wa mtama wa kiasili mchachu au mtamu, wenye lishe bora na faraja.',
    'Classic, freshly cooked Kenyan white cornmeal block, solid and smooth.': 'Ugali mzuri wa mahindi meupe ya asili ya Kenya, mgumu na laini.',
    'Fresh collard greens shredded and sautéed with onions, tomatoes, and light spices.': 'Sukuma wiki iliyokatwa vizuri na kukaangwa kwa vitunguu, nyanya, na viungo vyepesi.',
    'African nightshade greens cooked traditionally with cream or milk for a rich bitter-sweet taste.': 'Mboga za managu zilizopikwa kiasili na krimu au maziwa kwa ladha nzuri ya uchungu na utamu.',
    'Delicious traditional amaranth greens sautéed with garlic and onions.': 'Mboga ladha za terere zilizokaangwa na vitunguu saumu na vitunguu maji.',
    'Traditional Western Kenyan slippery jute mallow greens simmered to perfection.': 'Mrenda wa kiasili wa Magharibi mwa Kenya uliochemshwa vizuri sana.',
    'Mashed potatoes blended with green peas, corn, and traditional greens (kahurura), served hot.': 'Mukimo ya viazi vilivyopondwa na kuchanganywa na njegere, mahindi, na mboga za kiasili (kahurura).',
    'A nutritious, slow-boiled mixture of maize and red kidney beans sautéed with onions and tomatoes.': 'Mchanganyiko wa mahindi na maharagwe ya kuchemshwa na kukaangwa kwa vitunguu na nyanya.',
    'Central Kenyan potato mash mixed with sweet corn and peas, highly flavorful.': 'Irio ya viazi vilivyopondwa kutoka Kati mwa Kenya iliyochanganywa na mahindi na njegere.',
    'Highly fragrant spiced rice dish cooked with tender beef chunks, potatoes, cardamoms, cloves, and cumin. Served with kachumbari.': 'Pilau yenye harufu nzuri iliyopikwa na nyama laini ya ng\'ombe, viazi, iliki, karafuu, na bizari. Inahudumiwa na kachumbari.',
    'Traditional layered aromatic basmati rice cooked with thick, richly-spiced chicken curry gravy.': 'Biryani ya kuku ya asili ya Pwani yenye mchele wa basmati na mchuzi mzito wa curry.',
    'Simmered raw green bananas cooked in a rich beef-tomato broth with bell peppers and coriander.': 'Matoke ya ndizi mbichi zilizochemshwa katika mchuzi mzito wa nyama na nyanya.',
    'Fragrant white rice simmered in fresh, rich coconut milk, a Swahili coast favourite.': 'Wali mtamu uliopikwa kwenye maziwa safi na mazito ya nazi, mlo wa pwani.',
    'Slow-charcoal-grilled premium tender beef short ribs, sliced and served with salt and kachumbari.': 'Beef short ribs za kwanza zilizochomwa polepole kwa mkaa, zilizokatwa na kuhudumiwa na chumvi na kachumbari.',
    'Juicy, marinated goat ribs grilled over hot charcoal, highly tender and deeply seasoned.': 'Mbuzi choma ya kwanza yenye maji na laini iliyochomwa vizuri kwenye mkaa wa moto.',
    'Kenyan-style charcoal-grilled free-range half chicken marinated in local herbs and ginger-garlic.': 'Kuku kienyeji nusu aliyetayarishwa kwa mtindo wa kienyeji na kuchomwa kwa mkaa na tangawizi.',
    'Crispy and glazed roasted pork belly cubes, flame-grilled and tossed in a savory sweet sauce.': 'Pork choma ya vipande vya nguruwe vyenye crispy, vilivyochomwa na mchuzi mtamu.',
    'Mouthwatering 300g grass-fed beef ribeye steak grilled to order, served with mushroom gravy.': 'Steki ya ribeye 300g ya ng\'ombe wa nyasi, iliyochomwa vizuri na kuhudumiwa na gravy.',
    'Charred goat ribs basted with a sweet wild honey and local herb infusion, melt-in-your-mouth.': 'Mbuzi choma uliotiwa asali tamu ya asili na viungo vya kienyeji, inayeyuka mdomoni.',
    'Fresh crispy whole Tilapia from Lake Victoria, pan-fried and served with a side of lemon and chilli.': 'Samaki mzima wa Tilapia safi kutoka Ziwa Victoria, aliyekaangwa na kuhudumiwa na limau na pilipili.',
    'Juicy Lake Victoria Nile Perch fillet, lightly seasoned, grilled, and served with garlic butter sauce.': 'Fillet ya Nile Perch safi ya Ziwa Victoria, iliyochomwa na mchuzi wa siagi ya kitunguu saumu.',
    'Whole grilled snapper fish coated with a rich, creamy, lime-coconut curry glaze. Breathtaking coastal delicacy.': 'Samaki mzima wa snapper aliyetandazwa mchuzi mzito wa nazi na limau. Samaki wa kupaka wa asili.',
    'Strips of white fish fillet breaded in savory crumbs, deep-fried to golden, served with tartar sauce.': 'Vipande vya samaki mweupe vilivyotiwa makombo ya mkate na kukaangwa, vyenye tartar sauce.',
    'Super-crispy seasoned chicken quarter, juicy inside, served with hot honey drizzle.': 'Kuku wa kukaangwa robo mwenye crispy, laini kwa ndani, akitiwa asali kidogo ya moto.',
    'A quarter chicken basted with fresh rosemary, thyme, garlic butter, and char-grilled.': 'Robo kuku aliyekolezwa rosemary, thyme, siagi ya kitunguu saumu, na kuchomwa.',
    'Boneless chicken cubes cooked slowly in a fragrant thick curry gravy of coconut milk, tomatoes, and Swahili spices.': 'Mchuzi wa Kuku wa Swahili wenye ladha ya nazi na viungo vya pwani.',
    'Thick, comforting chicken breast stew cooked with carrots, potatoes, and fresh coriander.': 'Mchuzi wa kuku wa nyumbani uliopikwa na karoti, viazi na iliki.',
    'Traditional tough, highly flavorful free-range chicken wet-fried with rich onions, local spices, and traditional greens.': 'Kuku Kienyeji wet fry (nusu) mzuri sana na mwenye viungo vya asili.',
    'Tender beef chunks slow-stewed in a delicious tomato, red wine, and bell pepper reduction.': 'Mchuzi wa nyama ya ng\'ombe wa Kingstone uliopikwa polepole na nyanya na pilipili hoho.',
    'Dry-roasted tender beef chunks tossed in hot oil with plenty of onions, sweet capsicums, and coriander.': 'Karanga ya nyama ya ng\'ombe wet fry iliyokaangwa na vitunguu na pilipili hoho.',
    'Delectable goat meat diced and stir-fried with traditional green onions, garlic, and hot green chillies.': 'Mbuzi wet fry karanga iliyokaangwa na kitunguu saumu na pilipili ya kijani.',
    'Two crispy golden-brown triangles stuffed with minced beef, spring onions, and local spices.': 'Sambusa mbili za nyama zenye crispy na zilizojaa nyama ya kusaga na viungo.',
    'Crispy, gram-flour battered potato slices seasoned with turmeric, coriander, and fried to perfection.': 'Viazi vya bhajia vyenye crispy vilivyotiwa viungo vya turmeric na iliki.',
    'Coastal-style boiled potatoes dipped in a vibrant orange seasoned gram-flour batter and deep-fried.': 'Viazi karai vya pwani vilivyochovywa kwenye unga wa njano na kukaangwa.',
    'Deeply seasoned, minced beef roll breaded in crispy egg-wash and golden-fried.': 'Kebab kubwa ya nyama iliyotiwa viungo vizuri na kukaangwa.',
    'Thick, grilled 180g beef patty topped with melted cheddar, caramelized onions, crisp lettuce, tomato, and secret burger sauce.': 'Burger kubwa ya nyama ya ng\'ombe ya Kingstone yenye cheese, mboga na sauce maalum.',
    'Hand-stretched wood-fired pizza crust topped with rich tomato sauce, dynamic Nyama Choma strips, kachumbari, mozzarella, and dynamic hot oil.': 'Pizza ya Nyama Choma yenye kachumbari, mozzarella, na mafuta ya pilipili.',
    'Crispy potato fries tossed in a spicy, aromatic, sweet-and-sour thick tomato masala sauce.': 'Chipsi masala zenye viungo vitamu na vyenye viungo vya spicy.',
    'Spiced shredded beef, crisp vegetables, and garlic tahini yogurt wrapped tightly in a toasted pita.': 'Shawarma ya nyama ya ng\'ombe iliyotayarishwa na mboga na kukaangwa kwenye pita.',
    'Warm, gooey double chocolate brownies topped with a scoop of vanilla ice cream.': 'Brownies za chokoleti zenye joto na zinazohudumiwa na scoop ya vanilla.',
    'Moist and rich red velvet cake with luxurious cream cheese frosting layer.': 'Keki ya red velvet yenye krimu ya cheese ya kifahari.',
    'Choice of French Vanilla, Rich Belgian Chocolate, or Sweet Strawberry ice cream.': 'Ice cream ya vijiko viwili ya vanilla, chokoleti, au strawberry.',
    'A vibrant mix of fresh sweet mangoes, pineapples, papaya, watermelon, topped with a dash of passion seeds.': 'Saladi ya matunda ya kienyeji yenye embe, nanasi, papai na tikiti maji.',
    'Cold-pressed thick, pulpy juice made from ripe, sweet Kenyan Tommy Atkins mangoes.': 'Juisi nene ya embe tamu la kienyeji la Kenya.',
    'Tangy and sweet cold-pressed juice of local passion fruits with rich seeds aroma.': 'Juisi ya pasheni ya kienyeji yenye harufu nzuri na ladha nzuri.',
    'A refreshing, classic sweet juice squeezed from local coastal oranges.': 'Juisi safi ya machungwa yaliyofinywa kutoka pwani ya Kenya.',
    'Fresh lemon juice, filtered water, a touch of cane sugar, served ice cold with mint.': 'Juisi safi ya ndimu, maji, na sukuri kidogo iliyohudumiwa na barafu na mint.',
    'Creamy local dairy milk blended with Belgian dark cocoa and premium vanilla gelato.': 'Milkshake nene ya maziwa ya kienyeji na chokoleti ya Belgian.',
    'Coca-Cola, Fanta, Sprite, or Krest, served chilled with a lemon slice.': 'Soda baridi za chupa kama Coca-Cola, Fanta, Sprite.',
    'Refreshing, pure spring water served cold or at room temperature.': 'Maji safi ya chemchem ya chupa baridi au ya kawaida.',
    'A dynamic muddled mix of passion fruit pulp, fresh mint leaves, lime juice, and sparkling tonic.': 'Mchanganyiko wa juisi ya pasheni, mint, na maji ya soda.',

    // Chefs Specialities & Bios
    'Contemporary Kenyan Cuisine & Meat Grills': 'Mapishi ya Kisasa ya Kenya na Nyama Choma',
    'Coastal Seafood & Traditional African Greens': 'Chakula cha Baharini na Mboga za Kiasili',
    'Authentic Pilau, Biryani, andsamaki wa kupaka': 'Pilau Halisi, Biryani, na Samaki wa Kupaka',
    'Tropical Fruit-Infused Confectioneries': 'Vitindamlo Vilivyotiwa Matunda ya Kitropiki',
    'Chef Brian MWangi': 'Mpishi Brian Mwangi',
    'Chef Grace Atieno': 'Mpishi Grace Atieno',
    'Chef Ali Hassan': 'Mpishi Ali Hassan',
    'Chef Mary Wanjiru': 'Mpishi Mary Wanjiru',
    'Executive Head Chef': 'Mpishi Mkuu Mtendaji',
    'Senior Sous Chef': 'Mpishi Sous Mkuu',
    'Master of Swahili Spices': 'Mtaalamu wa Viungo vya Kiswahili',
    'Pastry & Dessert Artisanal Lead': 'Kiongozi wa Vitindamlo',
    'Chef Brian has spearheaded top-tier kitchens in Nairobi and Mombasa. He specializes in blending age-old African open-fire smoking techniques with modern culinary plating.': 'Mpishi Brian ameongoza jikoni za kiwango cha juu huko Nairobi na Mombasa. Ana uzoefu wa kuchanganya mbinu za kitamaduni za moshi na uwasilishaji wa kisasa.',
    'Growing up on the coast of Mombasa, Grace brings authentic maritime secrets and traditional knowledge of medicinal indigenous greens (Managu, Mrenda) to Kingstone.': 'Akikulia pwani ya Mombasa, Grace analeta siri za baharini na maarifa ya kienyeji ya mboga za asili za kienyeji.',
    'Ali is an expert on the intricate Swahili coast spice trade route history. He hand-grinds and ages all the dynamic pilau masalas used in our kitchen daily.': 'Ali ni mtaalamu wa viungo vya pwani ya Waswahili. Anasaga viungo vyote vya pilau kwa mkono jikoni kwetu kila siku.',
    'Mary combines rich Belgian chocolate structures with fresh local tropical outputs, crafting desserts that are uniquely sweet, fresh, and deeply Kenyan.': 'Mary anachanganya chokoleti ya Belgian na matunda mapya ya kitropiki ya Kenya kuunda vitindamlo vitamu.',

    // Blog titles, categories, excerpts
    'The Secrets Behind Masterful Swahili Pilau Spicing': 'Siri za Viungo vya Pilau ya Waswahili',
    'Why Traditional Greens Like Managu & Terere are the Ultimate Superfoods': 'Mbona Mboga kama Managu na Terere ni Superfoods',
    'A Glimpse into Kingstones Dynamic Organic Local Farm Sourcing': 'Kuangalia jinsi Kingstone inavyopata Chakula Mashambani',
    'Uncover the traditional spice ratios of cardamom, cinnamon, cloves, and black pepper that give authentic Swahili Coastal rice its addictive warmth.': 'Gundua uwiano wa viungo vya iliki, mdalasini, karafuu, na pilipili nyeusi zinazofanya wali wa asili wa Pwani uwe mtamu sana.',
    'Our ancestors knew it first. Explore the massive calcium, iron, and antioxidant properties loaded inside African nightshade and amaranth leaves.': 'Wazee wetu walijua kwanza. Gundua madini ya chuma na antioxidants yaliyomo ndani ya Managu na Terere.',
    'Take a beautiful journey to our partner cooperative farms in Limuru, seeing how we secure pesticide-free traditional greens and organic grass-fed beef.': 'Chukua safari hadi mashamba ya Limuru kuona jinsi tunavyopata mboga safi na nyama ya asili.',
    'Kenyan Recipes': 'Mapishi ya Kenya',
    'Healthy Eating': 'Lishe Bora',
    'Restaurant Events': 'Matukio ya Hoteli',

    // Testimonials reviews
    'Nairobi Food Blogger': 'Blogger wa Chakula Nairobi',
    'Local Patron': 'Mteja wa Kawaida',
    'Traveler from UK': 'Msafiri kutoka Uingereza',
    'Tech Operations Director': 'Mkurugenzi wa Teknolojia',
    'The Nyama Choma here is outstanding. The meat is extremely tender, well-salted, and the kachumbari is as fresh as it gets. Kingstone captures the true essence of Kenyan grilling. Absolute luxury!': 'Nyama Choma hapa ni ya kipekee sana. Nyama ni laini sana, ina chumvi ya kutosha, na kachumbari ni safi sana. Kingstone inawakilisha uchomaji halisi wa Kenya. Anasa kabisa!',
    'Their Swahili Pilau transported me straight to Old Town Mombasa! The rich aroma of cloves and cardamom in the rice is masterful. Excellent hospitality and exceptionally clean atmosphere.': 'Pilau yao ya Waswahili ilinipeleka moja kwa moja hadi mji mkongwe wa Mombasa! Harufu nzuri ya karafuu na iliki ni ya kipekee. Huduma nzuri na usafi wa hali ya juu.',
    'As a tourist visiting Kenya, finding a restaurant that serves clean, authentic traditional food with high-end safety and premium taste was amazing. The Managu and soft chapatis are heavenly!': 'Kama mtalii nchini Kenya, kupata hoteli inayohudumia chakula safi na cha kienyeji chenye usalama wa hali ya juu na ladha nzuri kulinifurahisha sana. Managu na chapati zao ni tamu kupita kiasi!',
    'We used their "Build Your Own Meal" feature for a corporate delivery. Extremely intuitive, the prices are very fair for such giant portions, and ordering via WhatsApp is seamless. Highly recommend!': 'Tulitumia kipengele chao cha "Jenga Chakula Chako" kwa ajili ya usafirishaji wa ofisini. Ni rahisi sana, bei ni nzuri kwa chakula kingi namna hii, na kuagiza kwa WhatsApp ni rahisi sana.'
  };

  return swahiliMapping[enValue] || enValue;
};
