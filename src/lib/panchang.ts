export const PANCHANG_CITIES = [
  "Mumbai", "Delhi", "Kolkata", "Bangalore", "Chennai", "Hyderabad",
  "Ahmedabad", "Surat", "Pune", "Jaipur", "Lucknow", "Kanpur",
  "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam", "Patna",
  "Vadodara", "Ghaziabad", "Ludhiana", "Agra", "Nashik", "Faridabad",
  "Meerut", "Rajkot", "Varanasi", "Ujjain", "Ayodhya", "Haridwar",
];

const TITHIS = [
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
  "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima",
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
  "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Amavasya",
];

const NAKSHATRAS = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
  "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
  "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
  "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishtha",
  "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
];

const YOGAS = [
  "Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda",
  "Sukarma", "Dhriti", "Shoola", "Ganda", "Vriddhi", "Dhruva",
  "Vyaghata", "Harshana", "Vajra", "Siddhi", "Vyatipata", "Variyan",
  "Parigha", "Shiva", "Siddha", "Sadhya", "Shubha", "Shukla",
  "Brahma", "Indra", "Vaidhriti",
];

const KARANAS = [
  "Bava", "Balava", "Kaulava", "Taitila", "Garaja", "Vanija", "Vishti",
  "Shakuni", "Chatushpada", "Naga", "Kimstughna",
];

const RAHU_KAAL_BY_DAY = [
  "04:30 PM – 06:00 PM", // Sun
  "07:30 AM – 09:00 AM", // Mon
  "03:00 PM – 04:30 PM", // Tue
  "12:00 PM – 01:30 PM", // Wed
  "01:30 PM – 03:00 PM", // Thu
  "10:30 AM – 12:00 PM", // Fri
  "09:00 AM – 10:30 AM", // Sat
];

const VAAR_NAMES = [
  "Ravivar (Sunday)", "Somvar (Monday)", "Mangalvar (Tuesday)",
  "Budhvar (Wednesday)", "Guruvar (Thursday)", "Shukravar (Friday)", "Shanivar (Saturday)",
];

const MONTH_OFFSET: Record<string, number> = {
  Mumbai: 18, Delhi: 0, Kolkata: -42, Bangalore: 10, Chennai: -2,
  Hyderabad: 4, Ahmedabad: 24, Pune: 15, Jaipur: 6, Varanasi: -18,
  Ujjain: 10, Ayodhya: -14, Haridwar: -4,
};

export interface PanchangInfo {
  dateLabel: string;
  vaar: string;
  paksha: "Shukla Paksha" | "Krishna Paksha";
  tithi: string;
  nakshatra: string;
  yoga: string;
  karana: string;
  sunrise: string;
  sunset: string;
  rahuKaal: string;
  abhijitMuhurat: string;
  city: string;
}

export function computePanchang(date: Date, city: string): PanchangInfo {
  // Approximate lunar cycle reference (synodic month = 29.530588 days)
  const refNewMoon = Date.UTC(2026, 0, 18, 19, 52, 0);
  const diffDays = (date.getTime() - refNewMoon) / 86400000;
  const lunarAge = ((diffDays % 29.530588) + 29.530588) % 29.530588;
  const tithiIndex = Math.floor((lunarAge / 29.530588) * 30) % 30;
  const siderealOffset = Math.floor(((diffDays % 27.32166) + 27.32166) % 27.32166);
  const yogaIndex = Math.floor(Math.abs(diffDays * 1.07)) % 27;
  const karanaIndex = (tithiIndex * 2) % KARANAS.length;
  const offsetMin = MONTH_OFFSET[city] ?? 0;

  const fmtTime = (baseH: number, baseM: number) => {
    const total = baseH * 60 + baseM + offsetMin;
    const h24 = Math.floor(((total % 1440) + 1440) % 1440 / 60);
    const m = ((total % 60) + 60) % 60;
    const period = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 || 12;
    return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${period}`;
  };

  return {
    dateLabel: date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    vaar: VAAR_NAMES[date.getDay()],
    paksha: tithiIndex < 15 ? "Shukla Paksha" : "Krishna Paksha",
    tithi: TITHIS[tithiIndex],
    nakshatra: NAKSHATRAS[siderealOffset % 27],
    yoga: YOGAS[yogaIndex],
    karana: KARANAS[karanaIndex],
    sunrise: fmtTime(6, 38),
    sunset: fmtTime(18, 12),
    rahuKaal: RAHU_KAAL_BY_DAY[date.getDay()],
    abhijitMuhurat: `${fmtTime(11, 52)} – ${fmtTime(12, 40)}`,
    city,
  };
}

export interface RashiItem {
  id: string;
  sanskrit: string;
  english: string;
  symbol: string;
  dates: string;
  luckyColor: string;
  luckyNumber: number;
  prediction: string;
  remedy: string;
}

export const RASHIFAL_LIST: RashiItem[] = [
  {
    id: "mesha", sanskrit: "मेष", english: "Aries (Mesha)", symbol: "♈", dates: "Mar 21 – Apr 19",
    luckyColor: "Sindoori Red", luckyNumber: 9,
    prediction: "Auspicious energy favors new initiatives and spiritual discipline. Morning prayers bring clarity in key family decisions.",
    remedy: "Offer red flowers to Hanuman Ji and chant Om Namah Shivaya 11 times.",
  },
  {
    id: "vrishabha", sanskrit: "वृषभ", english: "Taurus (Vrishabha)", symbol: "♉", dates: "Apr 20 – May 20",
    luckyColor: "Ivory White", luckyNumber: 6,
    prediction: "Financial stability and harmony at home are highlighted. Avoid hurried commitments during Rahu Kaal.",
    remedy: "Light a ghee diya in the evening and offer white sweets to Maa Lakshmi.",
  },
  {
    id: "mithuna", sanskrit: "मिथुन", english: "Gemini (Mithuna)", symbol: "♊", dates: "May 21 – Jun 20",
    luckyColor: "Emerald Green", luckyNumber: 5,
    prediction: "Thoughtful communication resolves a lingering matter. Good day for learning scriptures or attending a satsang.",
    remedy: "Chant Vishnu Sahasranama or offer Tulsi leaves to Lord Vishnu.",
  },
  {
    id: "karka", sanskrit: "कर्क", english: "Cancer (Karka)", symbol: "♋", dates: "Jun 21 – Jul 22",
    luckyColor: "Pearl Silver", luckyNumber: 2,
    prediction: "Emotional peace grows through devotion and gratitude. Family gatherings carry warmth and blessings.",
    remedy: "Perform simple Jal Abhishek on a Shivling and meditate for 5 minutes.",
  },
  {
    id: "simha", sanskrit: "सिंह", english: "Leo (Simha)", symbol: "♌", dates: "Jul 23 – Aug 22",
    luckyColor: "Saffron Gold", luckyNumber: 1,
    prediction: "Confidence and leadership shine today. Respect elders and start important tasks during Abhijit Muhurat.",
    remedy: "Offer Arghya to Surya Dev at sunrise with a copper vessel.",
  },
  {
    id: "kanya", sanskrit: "कन्या", english: "Virgo (Kanya)", symbol: "♍", dates: "Aug 23 – Sep 22",
    luckyColor: "Forest Green", luckyNumber: 4,
    prediction: "Attention to detail pays off in work and sacred duties. Practicing seva brings inner stillness.",
    remedy: "Feed birds or cows and recite the Ganesh Atharvashirsha.",
  },
  {
    id: "tula", sanskrit: "तुला", english: "Libra (Tula)", symbol: "♎", dates: "Sep 23 – Oct 22",
    luckyColor: "Cream Gold", luckyNumber: 7,
    prediction: "Balance returns to partnerships and daily routines. A thoughtful offering strengthens positive energy.",
    remedy: "Chant Mahalakshmi Ashtakam during Sandhya Aarti.",
  },
  {
    id: "vrishchika", sanskrit: "वृश्चिक", english: "Scorpio (Vrishchika)", symbol: "♏", dates: "Oct 23 – Nov 21",
    luckyColor: "Deep Maroon", luckyNumber: 8,
    prediction: "Deep focus supports spiritual growth and resolving complex plans. Trust patience over haste.",
    remedy: "Light a mustard oil diya in the evening and pray for protection.",
  },
  {
    id: "dhanu", sanskrit: "धनु", english: "Sagittarius (Dhanu)", symbol: "♐", dates: "Nov 22 – Dec 21",
    luckyColor: "Turmeric Yellow", luckyNumber: 3,
    prediction: "Wisdom, pilgrimage plans, and higher learning receive strong support. Good fortune flows from generosity.",
    remedy: "Offer yellow flowers to Lord Brihaspati or Vishnu Ji.",
  },
  {
    id: "makara", sanskrit: "मकर", english: "Capricorn (Makara)", symbol: "♑", dates: "Dec 22 – Jan 19",
    luckyColor: "Royal Blue", luckyNumber: 8,
    prediction: "Steady effort yields lasting progress. Remember consistency in prayer and duty.",
    remedy: "Recite Shani Chalisa or Hanuman Chalisa on Saturday evening.",
  },
  {
    id: "kumbha", sanskrit: "कुम्भ", english: "Aquarius (Kumbha)", symbol: "♒", dates: "Jan 20 – Feb 18",
    luckyColor: "Indigo", luckyNumber: 11,
    prediction: "Community seva and shared devotion bring unexpected joy. New ideas flourish when grounded in calm.",
    remedy: "Offer water to a Peepal tree and meditate quietly.",
  },
  {
    id: "meena", sanskrit: "मीन", english: "Pisces (Meena)", symbol: "♓", dates: "Feb 19 – Mar 20",
    luckyColor: "Sacred Gold", luckyNumber: 12,
    prediction: "Intuition and bhakti run deep today. A peaceful day for mantra japa, reading, and temple darshan.",
    remedy: "Chant Om Namo Bhagavate Vasudevaya 108 times.",
  },
];

export interface StoreProduct {
  id: string;
  name: string;
  category: "Rudraksha" | "Yantra" | "Prasad" | "Samagri";
  priceRupees: number;
  description: string;
  badge?: string;
}

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: "rudraksha-5mukhi",
    name: "Energized 5 Mukhi Nepali Rudraksha Mala (108 Beads)",
    category: "Rudraksha",
    priceRupees: 799,
    description: "Lab-verified 5 Mukhi Rudraksha beads hand-knotted with maroon silk thread, energized with Vedic mantras.",
    badge: "Bestseller",
  },
  {
    id: "shree-yantra-brass",
    name: "Prana Pratishthit Brass Shree Yantra (3 Inch)",
    category: "Yantra",
    priceRupees: 1199,
    description: "Solid antique brass Shree Yantra consecrated for harmony, clarity, and abundance in home or workspace.",
    badge: "Energized",
  },
  {
    id: "kashi-prasad-box",
    name: "Sacred Temple Prasad & Vibhuti Box",
    category: "Prasad",
    priceRupees: 351,
    description: "Includes temple Kumkum, Sandalwood Chandan, Bhasma/Vibhuti, Kalava sacred thread, and blessed dry-fruit prasad.",
  },
  {
    id: "havan-samagri-kit",
    name: "Pure Vedic Havan Samagri & Cow Ghee Kit",
    category: "Samagri",
    priceRupees: 549,
    description: "Natural herbal samagri blend with pure A2 cow ghee, camphor, loban, and cotton wicks for daily puja.",
    badge: "Pure",
  },
  {
    id: "kuber-yantra",
    name: "Gold-Plated Vyapar & Kuber Yantra",
    category: "Yantra",
    priceRupees: 649,
    description: "Pocket and altar edition Kuber Yantra blessed on Friday for auspicious beginnings and enterprise.",
  },
  {
    id: "brass-diya-set",
    name: "Handcrafted Akhand Brass Diya (Pair)",
    category: "Samagri",
    priceRupees: 899,
    description: "Traditional deep-bowl brass lamps designed for long, steady evening Sandhya Aarti flames.",
  },
];
