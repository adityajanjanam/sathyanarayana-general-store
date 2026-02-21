import React from 'react';
import { ShoppingCart, ShoppingBag, Bike, Flame, Home } from 'lucide-react';

export const CONTENT = {
  en: {
    hero: {
      title: "Sathyanarayana General Store",
      subtitle: "Excellence in Every Purchase Since 1999",
      tagline: "🏪 Your Village's Premier Hub for Quality & Service 🌟",
      desc: "All daily needs and repair services available at one place. Visit us in 1st Line, Weavers Colony, Thotavaripalem for fresh vegetables, stationery, footwear, cycle and bike puncture services, gas stove repair, and local real estate support.",
      cta_call: "Call Now",
      cta_wa: "WhatsApp Chat",
      cta_order: "Quick Order"
    },
    nav: {
      home: "Home",
      services: "Products & Services",
      about: "About",
      contact: "Contact",
      pay: "Pay via UPI/Cash/Wallets"
    },
    highlights: [
      { id: 1, title: "🌱 Farm Fresh Daily", desc: "Hand-picked vegetables and premium groceries sourced fresh every morning for your family's health." },
      { id: 2, title: "🔧 Complete Solutions", desc: "From stationery to bike repairs, gas stove services - your one-stop destination for all needs." },
      { id: 3, title: "🏡 Community Partner", desc: "Trusted local guidance for real estate, rentals, and neighborhood services for over two decades." },
      { id: 4, title: "🛒 A–Z Essentials", desc: "Groceries, pulses, oils, FMCG, homemade snacks & sweets — everything your household needs under one roof." },
      { id: 5, title: "⭐ Special Highlight", desc: "All daily needs and repair services available at one place." }
    ],
    stats: [
      { id: 1, label: "Years of Trust", value: "35+", icon: "🏆" },
      { id: 2, label: "Happy Families", value: "5000+", icon: "😊" },
      { id: 3, label: "Products Available", value: "1000+", icon: "🛍️" },
      { id: 4, label: "Daily Service", value: "14hrs", icon: "⏰" }
    ],
    about: {
      title: "About Us",
      familyLine: "Family-run since 2004",
      p1: "Since 2004, our grocery store has been committed to providing top-quality products at affordable prices. Backed by the store owner's 35+ years of experience, we offer a wide selection of daily needs and provisions, ensuring quality and quantity in every purchase.",
      p2: "To save you time, we carry various ready-made products and have implemented convenient online payment options, including Khata Book, Google Pay, PhonePe, and BharatPe, for a seamless, contactless experience. Your satisfaction is our priority, and we're dedicated to offering value and convenience for all your shopping needs.",
      p3: "Founded by Sri. Sathyanarayana Janjanam and his wife, Smt. Bhulakshmi Janjanam (Late), who worked day and night to grow the business, SGS remains a family-run store. Smt. Bhulakshmi Janjanam (Late) contributed to the foundation and development of the store for more than 20 years. Today Sri. Sathyanarayana leads the shop with the same hands-on care and commitment to customers that built our reputation — a local business born of hard work and community service.",
      p4: "Our store has all required licenses and business proofs, including FSSAI, Thotavaripalem Panchayati Trade License, and Mee Seva license documents.",
      readyTitle: "Ready for you",
      legacyTitle: "Our Legacy",
      paymentPartners: ['Khata Book', 'Google Pay', 'PhonePe', 'BharatPe'],
      founderName: "Sri. Sathyanarayana Janjanam",
      founderRole: "Founder & Proprietor",
      founderQuote: "Built with hard work, honesty, and service to every family."
    },
    ui: {
      founderLabel: "Founder",
      memorialLine: "In loving memory of Smt. Bhulakshmi Janjanam (Late)",
      trustYearsLabel: "Years of Trusted Experience",
      reviewsCtaText: "Join our happy customers!",
      reviewsCtaBtn: "Share Your Experience",
      payDescription: "We accept all types of UPI apps, wallet and cash payments, with special discounts for bulk, party, event, and regular customers.",
      paytmCta: "Pay with Paytm",
      paytmHint: "Secure checkout powered by Paytm Payment Gateway",
      paytmNotConfigured: "Paytm is not configured yet. Please contact store support.",
      paytmError: "Unable to start Paytm checkout right now. Please try again.",
      paytmStatusTitle: "Payment Status",
      paytmStatusSuccess: "Payment successful",
      paytmStatusFailed: "Payment failed",
      paytmStatusPending: "Payment pending",
      paytmStatusUnknown: "Payment status received",
      paytmVerified: "Checksum verified",
      paytmNotVerified: "Checksum not verified",
      paytmBackHome: "Back to Home",
      scanLabel: "Scan for Reviews",
      paymentMethods: ['All UPI Apps', 'Google Pay', 'PhonePe', 'Paytm', 'BharatPe', 'Wallet Payments', 'Cash Payments'],
      supportTitle: "SGS SUPPORT",
      supportLive: "Live now",
      licensedBadge: "Licensed & Verified",
      licensedBadgeDetail: "FSSAI • Panchayati Trade License • Mee Seva",
      callNow: "Call now",
      whatsapp: "WhatsApp",
      contactBusinessHint: "Business inquiries",
      openMap: "Open map",
      footerBlurb: "Your trusted hub for daily needs and repair services in Weavers Colony, Thotavaripalem. Serving the community with excellence since 1999.",
      quickLinksTitle: "Quick Links",
      quickLinks: ["Our Products & Services", "About Us", "Pay via UPI", "Contact Info"],
      contactInfoTitle: "Contact Info",
      callOrWhatsapp: "Call or WhatsApp",
      businessHours: "Business Hours",
      footerRights: "© 2026 Sathyanarayana General Store. All rights reserved.",
      footerAvailability: "Always Available on Phone Calls",
      footerTrust: "Trusted Since 1999"
    },
    services: [
      { id: 1, title: '🥬 Fresh Vegetables', desc: 'Daily fresh vegetables, seasonal vegetables, green leafy vegetables, and local farm vegetables.', points: ['Daily fresh vegetables', 'Seasonal vegetables', 'Green leafy vegetables', 'Local farm vegetables'], icon: <ShoppingCart className="w-6 h-6" />, popular: true },
      { id: 2, title: '✏️ Stationery Items', desc: 'Notebooks, pens & pencils, erasers & sharpeners, school supplies, and office stationery.', points: ['Notebooks', 'Pens & pencils', 'Erasers & sharpeners', 'School supplies', 'Office stationery'], icon: <ShoppingBag className="w-6 h-6" /> },
      { id: 3, title: '👣 Slippers & Footwear', desc: 'Men slippers, women slippers, kids slippers, and affordable daily wear footwear.', points: ['Men slippers', 'Women slippers', 'Kids slippers', 'Affordable daily wear footwear'], icon: <ShoppingBag className="w-6 h-6" /> },
      { id: 4, title: '🔧 Cycle Services', desc: 'Cycle puncture repair, tube replacement, air filling, and basic cycle repairs.', points: ['Cycle puncture repair', 'Tube replacement', 'Air filling', 'Basic cycle repairs'], icon: <Bike className="w-6 h-6" />, featured: true },
      { id: 5, title: '🏍 Bike Puncture Services', desc: 'Bike puncture repair, tube change, air filling, and quick roadside support.', points: ['Bike puncture repair', 'Tube change', 'Air filling', 'Quick roadside support'], icon: <Bike className="w-6 h-6" /> },
      { id: 6, title: '🔥 Gas Stove Services', desc: 'Gas stove repair, burner cleaning, gas leakage check, and general stove servicing.', points: ['Gas stove repair', 'Burner cleaning', 'Gas leakage check', 'General stove servicing'], icon: <Flame className="w-6 h-6" />, featured: true },
      { id: 7, title: '🏡 Real Estate Services', desc: 'Open plots for sale, houses for sale, rental houses, property buying & selling support, and local property guidance.', points: ['Open plots for sale', 'Houses for sale', 'Rental houses', 'Property buying & selling support', 'Local property guidance'], icon: <Home className="w-6 h-6" />, featured: true }
    ],
    contact: {
      title: "📞 Get in Touch",
      subtitle: "All daily needs and repair services available at one place.",
      phone: "Phone / WhatsApp",
      address: "Our Location",
      loc: "1st Line, Weavers Colony, Thotavaripalem, Andhra Pradesh 523166",
      email: "Email Us",
      hours: "Mon-Sun: 7:00 AM - 1:00 PM, 5:00 PM - 9:00 PM",
      availability: "Always available on Calls for urgent needs!"
    }
  },
    te: {
    hero: {
      title: "సత్యనారాయణ జనరల్ స్టోర్",
      subtitle: "1999 నుండి ప్రతి కొనుగోలులో ఉత్కృష్టత",
      tagline: "🏪 మీ గ్రామానికి ప్రీమియం హబ్ - నాణ్యత & సేవలు 🌟",
      desc: "మీ రోజువారీ అవసరాలు మరియు రిపేర్ సేవలు ఒకే చోట లభిస్తాయి. వీవర్స్ కాలనీ, తొటవరి పాలెంలో తాజా కూరగాయలు, స్టేషనరీ వస్తువులు, స్లిప్పర్లు & ఫుట్‌వేర్, సైకిల్ మరియు బైక్ పంక్చర్ సేవలు, గ్యాస్ స్టవ్ రిపేర్, రియల్ ఎస్టేట్ గైడెన్స్ అందుబాటులో ఉన్నాయి.",
      cta_call: "📞 కాల్ చేయండి",
      cta_wa: "💬 వాట్సాప్ చాట్",
      cta_order: "🛒 క్విక్ ఆర్డర్"
    },
    nav: {
      home: "హోమ్",
      services: "ఉత్పత్తులు & సేవలు",
      about: "మా గురించి",
      contact: "సంప్రదించండి",
      pay: "UPI చెల్లింపు"
    },
    highlights: [
      { id: 1, title: "తాజా & నమ్మకమైన", desc: "స్వచ్ఛమైన కూరగాయలు మరియు రోజువారీ వస్తువులు." },
      { id: 2, title: "మల్టీ సర్వీస్ స్టోర్", desc: "స్టేషనరీ నుండి రిపేర్ సర్వీసుల వరకు అన్నీ ఒకే చోట." },
      { id: 3, title: "స్థానిక మద్దతు", desc: "రియల్ ఎస్టేట్ మరియు ఇతర స్థానిక అవసరాలకు సహాయం." },
      { id: 4, title: "A–Z అవసరాలు", desc: "గ్రోసరీలు, పప్పులు, నూనెలు, FMCG, ఇంటి తయారీ స్నాక్స్ & స్వీట్‌లు — ఒకే చోటే." },
      { id: 5, title: "⭐ ప్రత్యేక హైలైట్", desc: "మీ రోజువారీ అవసరాలు మరియు రిపేర్ సేవలు ఒకే చోట లభిస్తాయి." }
    ],
    stats: [
      { id: 1, label: "అనుభవం", value: "35+" },
      { id: 2, label: "వస్తువులు", value: "1000+" },
      { id: 3, label: "సేవ", value: "24/7" }
    ],
    about: {
      title: "మా గురించి",
      familyLine: "2004 నుండి కుటుంబం నడిపే దుకాణం",
      p1: "2004 నుండి, మా గ్రోసరీ స్టోర్ ఉత్తమ నాణ్యత గల ఉత్పత్తులను తక్కువ ధరలకు అందించడంలో నిబద్ధతగా ఉంది. దుకాణ యజమాని 35+ సంవత్సరాల అనుభవంతో, ప్రతి కొనుగోలులో నాణ్యత మరియు పరిమాణాన్ని నిర్ధారిస్తూ సేవలు అందిస్తున్నాము.",
      p2: "మీ సమయాన్ని ఆదా చేసేందుకుగాను, వివిధ రెడీమేడ్ ఉత్పత్తులతో పాటు ఖాతా బుక్, గూగుల్ పే, ఫోన్ పే, భారత్ పే వంటి ఆన్‌లైన్ చెల్లింపు సదుపాయాలను కలిగి ఉన్నాము. మీ సంతృప్తి మా ప్రాధాన్యత.",
      p3: "ఈ వ్యాపారాన్ని స్థాపించారు శ్రీ. సత్యనారాయణ జంజానం గారు మరియు ఆయన భార్య శ్రీమతి భూలక్ష్మి జంజానం గారు (దివంగత) — వారు రాత్రిపగలు కష్టపడి దుకాణాన్ని పెంపొందించారు. శ్రీమతి భూలక్ష్మి జంజానం గారు (దివంగత) 20 సంవత్సరాలకుపైగా ఈ దుకాణం అభివృద్ధి మరియు పునాది నిర్మాణంలో ముఖ్యమైన పాత్ర పోషించారు. ప్రస్తుతం శ్రీ. సత్యనారాయణ గారు దుకాణాన్ని నడిపిస్తూ ఆ కుటుంబ సంప్రదాయాన్ని, పరిచయాన్ని మరియు సేవను కొనసాగిస్తున్నారు.",
      p4: "మా దుకాణంలో అవసరమైన అన్ని లైసెన్సులు మరియు వ్యాపార ఆధారాలు ఉన్నాయి. అందులో FSSAI, తొటవరి పాలెం పంచాయతి ట్రేడ్ లైసెన్స్, మరియు మీ సేవా లైసెన్స్ పత్రాలు ఉన్నాయి.",
      readyTitle: "మీ కోసం సిద్ధంగా",
      legacyTitle: "మా వారసత్వం",
      paymentPartners: ['Khata Book', 'Google Pay', 'PhonePe', 'BharatPe'],
      founderName: "శ్రీ. సత్యనారాయణ జంజానం",
      founderRole: "స్థాపకులు & యజమాని",
      founderQuote: "కష్టపడి, నిజాయితీగా, ప్రతి కుటుంబానికి సేవ చేయడం మా మార్గం."
    },
    services: [
      { id: 1, title: '🥬 తాజా కూరగాయలు', desc: 'రోజూ తాజా కూరగాయలు, సీజనల్ కూరగాయలు, ఆకుకూరలు, మరియు స్థానిక ఫారం కూరగాయలు.', points: ['రోజూ తాజా కూరగాయలు', 'సీజనల్ కూరగాయలు', 'ఆకుకూరలు', 'స్థానిక ఫారం కూరగాయలు'], icon: <ShoppingCart className="w-6 h-6" />, popular: true },
      { id: 2, title: '✏️ స్టేషనరీ వస్తువులు', desc: 'నోట్‌బుక్స్, పెన్స్ & పెన్సిల్స్, ఈరేసర్స్ & షార్పెనర్స్, స్కూల్ సరఫరాలు, ఆఫీస్ స్టేషనరీ.', points: ['నోట్‌బుక్స్', 'పెన్స్ & పెన్సిల్స్', 'ఈరేసర్స్ & షార్పెనర్స్', 'స్కూల్ సరఫరాలు', 'ఆఫీస్ స్టేషనరీ'], icon: <ShoppingBag className="w-6 h-6" /> },
      { id: 3, title: '👣 స్లిప్పర్లు & ఫుట్‌వేర్', desc: 'పురుషులు, మహిళలు, పిల్లల కోసం సరసమైన రోజువారీ వాడుక ఫుట్‌వేర్.', points: ['పురుషుల స్లిప్పర్లు', 'మహిళల స్లిప్పర్లు', 'పిల్లల స్లిప్పర్లు', 'సరసమైన రోజువారీ వాడుక ఫుట్‌వేర్'], icon: <ShoppingBag className="w-6 h-6" /> },
      { id: 4, title: '🔧 సైకిల్ సర్వీసులు', desc: 'సైకిల్ పంక్చర్ రిపేర్, ట్యూబ్ రీప్లేస్‌మెంట్, ఎయిర్ ఫిల్లింగ్, బేసిక్ సైకిల్ రిపేర్లు.', points: ['సైకిల్ పంక్చర్ రిపేర్', 'ట్యూబ్ రీప్లేస్‌మెంట్', 'ఎయిర్ ఫిల్లింగ్', 'బేసిక్ సైకిల్ రిపేర్లు'], icon: <Bike className="w-6 h-6" />, featured: true },
      { id: 5, title: '🏍 బైక్ పంక్చర్ సర్వీసులు', desc: 'బైక్ పంక్చర్ రిపేర్, ట్యూబ్ చేంజ్, ఎయిర్ ఫిల్లింగ్, త్వరిత రోడ్సైడ్ సపోర్ట్.', points: ['బైక్ పంక్చర్ రిపేర్', 'ట్యూబ్ చేంజ్', 'ఎయిర్ ఫిల్లింగ్', 'త్వరిత రోడ్సైడ్ సపోర్ట్'], icon: <Bike className="w-6 h-6" /> },
      { id: 6, title: '🔥 గ్యాస్ స్టవ్ సర్వీసులు', desc: 'గ్యాస్ స్టవ్ రిపేర్, బర్నర్ క్లీనింగ్, గ్యాస్ లీకేజ్ చెక్, జనరల్ స్టవ్ సర్వీసింగ్.', points: ['గ్యాస్ స్టవ్ రిపేర్', 'బర్నర్ క్లీనింగ్', 'గ్యాస్ లీకేజ్ చెక్', 'జనరల్ స్టవ్ సర్వీసింగ్'], icon: <Flame className="w-6 h-6" />, featured: true },
      { id: 7, title: '🏡 రియల్ ఎస్టేట్ సర్వీసులు', desc: 'అమ్మకానికి ప్లాట్లు, అమ్మకానికి ఇళ్లు, అద్దె ఇళ్లు, కొనుగోలు & అమ్మకాల సపోర్ట్, స్థానిక గైడెన్స్.', points: ['అమ్మకానికి ప్లాట్లు', 'అమ్మకానికి ఇళ్లు', 'అద్దె ఇళ్లు', 'కొనుగోలు & అమ్మకాల సపోర్ట్', 'స్థానిక గైడెన్స్'], icon: <Home className="w-6 h-6" />, featured: true }
    ],
    contact: {
      title: "సంప్రదించండి",
      subtitle: "మీ రోజువారీ అవసరాలు మరియు రిపేర్ సేవలు ఒకే చోట లభిస్తాయి.",
      phone: "ఫోన్ / వాట్సాప్",
      address: "చిరునామా",
      loc: "వీవర్స్ కాలనీ, తొటవరి పాలెం, ఆంధ్రప్రదేశ్ 523166",
      email: "ఇమెయిల్",
      hours: "సోమ - ఆది: ఉదయం 7:00 - మధ్యాహ్నం 1:00, సాయంత్రం 5:00 - రాత్రి 9:00",
      availability: "అత్యవసర అవసరాల కోసం కాల్‌లో ఎల్లప్పుడూ అందుబాటులో ఉంటాం!"
    },
    ui: {
      founderLabel: "స్థాపకులు",
      memorialLine: "దివంగత శ్రీమతి భూలక్ష్మి జంజానం గారి స్మృతికి అంకితం",
      trustYearsLabel: "నమ్మకానికి 35 సంవత్సరాలు",
      reviewsCtaText: "మా సంతోషకరమైన కస్టమర్లలో మీరు కూడా చేరండి!",
      reviewsCtaBtn: "మీ అభిప్రాయం తెలియజేయండి",
      payDescription: "అన్ని రకాల UPI యాప్స్, వాలెట్ మరియు నగదు చెల్లింపులు స్వీకరిస్తాము. బల్క్, పార్టీ, ఈవెంట్ మరియు రెగ్యులర్ కస్టమర్లకు ప్రత్యేక తగ్గింపులు ఉన్నాయి.",
      paytmCta: "Paytm ద్వారా చెల్లించండి",
      paytmHint: "Paytm Payment Gateway ద్వారా సురక్షిత చెకౌట్",
      paytmNotConfigured: "Paytm ఇంకా సెటప్ కాలేదు. దయచేసి స్టోర్ సపోర్ట్‌ను సంప్రదించండి.",
      paytmError: "ఇప్పుడే Paytm చెకౌట్ ప్రారంభించలేకపోయాం. దయచేసి మళ్లీ ప్రయత్నించండి.",
      paytmStatusTitle: "చెల్లింపు స్థితి",
      paytmStatusSuccess: "చెల్లింపు విజయవంతమైంది",
      paytmStatusFailed: "చెల్లింపు విఫలమైంది",
      paytmStatusPending: "చెల్లింపు పెండింగ్‌లో ఉంది",
      paytmStatusUnknown: "చెల్లింపు స్థితి అందింది",
      paytmVerified: "Checksum ధృవీకరించబడింది",
      paytmNotVerified: "Checksum ధృవీకరించబడలేదు",
      paytmBackHome: "హోమ్‌కు వెళ్లండి",
      scanLabel: "రివ్యూల కోసం స్కాన్ చేయండి",
      paymentMethods: ['అన్ని UPI యాప్స్', 'Google Pay', 'PhonePe', 'Paytm', 'BharatPe', 'వాలెట్ చెల్లింపులు', 'నగదు చెల్లింపులు'],
      supportTitle: "SGS సపోర్ట్",
      supportLive: "ఇప్పుడే అందుబాటులో",
      licensedBadge: "లైసెన్స్ పొందిన & ధృవీకరించిన",
      licensedBadgeDetail: "FSSAI • పంచాయతి ట్రేడ్ లైసెన్స్ • మీ సేవా",
      callNow: "ఇప్పుడు కాల్ చేయండి",
      whatsapp: "వాట్సాప్",
      contactBusinessHint: "వ్యాపార వివరాల కోసం",
      openMap: "మ్యాప్ తెరవండి",
      footerBlurb: "వీవర్స్ కాలనీ, తొటవరి పాలెంలో రోజువారీ అవసరాలు మరియు రిపేర్ సేవల కోసం మీ నమ్మకమైన స్థలం. 1999 నుండి విశ్వసనీయ సేవలు అందిస్తున్నాం.",
      quickLinksTitle: "త్వరిత లింకులు",
      quickLinks: ["ఉత్పత్తులు & సేవలు", "మా గురించి", "UPI చెల్లింపు", "సంప్రదింపు వివరాలు"],
      contactInfoTitle: "సంప్రదింపు వివరాలు",
      callOrWhatsapp: "కాల్ లేదా వాట్సాప్",
      businessHours: "వ్యాపార సమయం",
      footerRights: "© 2026 సత్యనారాయణ జనరల్ స్టోర్. అన్ని హక్కులు కలవు.",
      footerAvailability: "ఫోన్ కాల్స్‌కు ఎల్లప్పుడూ అందుబాటులో",
      footerTrust: "1999 నుండి నమ్మకం"
    }
  }
};

