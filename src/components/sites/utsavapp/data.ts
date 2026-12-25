export interface PujaItem {
  id: string;
  tag: string;
  isLive: boolean;
  title: string;
  temple: string;
  date: string;
  devotees: string;
  image: string;
  href: string;
}

export interface StepItem {
  step: number;
  title: string;
  description: string;
}

export interface YatraItem {
  title: string;
  description: string;
  href: string;
  icon: "calendar" | "flame" | "book" | "sparkles" | "landmark";
}

export interface TestimonialItem {
  quote: string;
  name: string;
  location: string;
  rating: number;
}

export interface BlogItem {
  title: string;
  readTime: string;
  category: string;
  image: string;
  href: string;
}

export const HERO_BANNER =
  "https://utsav-media.gumlet.io/Banners/1797231163470_1485433_seh655.webp";

export const NAV_LINKS = [
  { label: "Puja", href: "https://utsavapp.in/puja" },
  { label: "Bhet", href: "https://utsavapp.in/bhet" },
  { label: "Siddha Store", href: "https://utsavapp.in/siddha-store" },
  {
    label: "Panchang",
    href: "https://utsavapp.in/panchang",
    children: [
      { label: "Daily Panchang", href: "https://utsavapp.in/panchang" },
      { label: "Monthly Panchang", href: "https://utsavapp.in/panchang/monthly" },
      { label: "Festivals", href: "https://utsavapp.in/festivals" },
    ],
  },
  { label: "Rashifal", href: "https://utsavapp.in/rashifal" },
  { label: "Gyan", href: "https://utsavapp.in/gyan" },
];

export const PUJAS: PujaItem[] = [
  {
    id: "rahu-paithani-1",
    tag: "Puja for Blessings of Wealth, Fame & Power",
    isLive: true,
    title: "18000 Mool Mantra Jaap & Rahu Shanti Maha Hawan",
    temple: "Rahu Paithani Temple, Paithani",
    date: "Sat - Dec 26, 2026 - Shanivar Visesh",
    devotees: "15.3k+ Devotees",
    image: "https://utsav-media.gumlet.io/Banners/1764058516986_1825544_w6smt8.webp",
    href: "https://utsavapp.in/puja/graha-shanti/rahu-pithani-mandir-uttarakhand-puja-for-rahu-dosh-and-dasha",
  },
  {
    id: "navagraha-shani-1",
    tag: "Puja for Wealth Growth & Relief from Rahu-Shani Dosh",
    isLive: true,
    title:
      "2026 Last Saturday Special 18000 Rahu Mool Mantra Jaap & Shani Ashtakam Path",
    temple: "Navagraha Shani Mandir, Ujjain",
    date: "Sat - Dec 26, 2026 - Shanivar Visesh",
    devotees: "6.9k+ Devotees",
    image: "https://utsav-media.gumlet.io/Banners/1791286939184_104517_060q15.webp",
    href: "https://utsavapp.in/puja/graha-shanti/navagraha-shani-mandir-rahu-paithani-rahu-gochar",
  },
  {
    id: "kokilavan-shani",
    tag: "Puja for Relief from Sade Sati, Dhaiya & Shani Dosh",
    isLive: true,
    title:
      "2026 Last Saturday Special Kaal Drishti Nivaran Shani Shanti Havan sahit 21000 Shani Beej Mantra Jaap",
    temple: "Shri Shani Mandir Kokilavan, Mathura",
    date: "Sat - Dec 26, 2026 - Shanivar Visesh",
    devotees: "1.0k+ Devotees",
    image: "https://utsav-media.gumlet.io/Banners/1795701600767_1200211_303gea.webp",
    href: "https://utsavapp.in/puja/shani/shanivar-visesh-shani-mandir-kokilavan-last-saturday-2026",
  },
  {
    id: "rahu-chintpurni",
    tag: "Puja to Seek Rahu Shanti and Relief from Worries.",
    isLive: false,
    title:
      "21000 Rahu Beej Mantra Jaap & Maa Chintpurni Rahu Shanti Maha Anusthan",
    temple: "Rahu Paithani Temple, Paithani",
    date: "Sat - Dec 26, 2026 - Shanivar Visesh",
    devotees: "1.0k+ Devotees",
    image: "https://utsav-media.gumlet.io/Banners/1796131522133_1569231_uzxzse.webp",
    href: "https://utsavapp.in/puja/graha-shanti/mangalvar-visesh-21000-rahu-beej-mantra-jaap-maa-chintpurni-visesh-rahu-shanti-maha-anusthan",
  },
  {
    id: "bhadra-kali",
    tag: "Puja to Seek Relief from Shani's Hard Phases & Protection from Negativity",
    isLive: true,
    title: "23000 Shani Mool Mantra Jaap & Bhadra Kali Tantrik Havan",
    temple: "Bhadra Kali Temple, Sultanpur",
    date: "Sat - Dec 26, 2026 - Shanivar Visesh",
    devotees: "2.7k+ Devotees",
    image: "https://utsav-media.gumlet.io/Banners/1796131836180_1785502_w6zg04.webp",
    href: "https://utsavapp.in/puja/graha-shanti/kali-jayanti-vishesh-bhadrakali-tantra-badha-nivar",
  },
  {
    id: "navagraha-tel-1",
    tag: "Money stuck or owed to you? Seek Shani Dev's blessings this Shanivar and pray for relief from delays, Sade Sati & blocked luck.",
    isLive: true,
    title: "23,000 Shani Mool Mantra Jaap & Shani Shanti Tel Abhishek",
    temple: "Navagraha Shani Mandir, Ujjain",
    date: "Sat - Dec 26, 2026 - Shanivar Visesh",
    devotees: "7.4k+ Devotees",
    image: "https://utsav-media.gumlet.io/Banners/1797230782955_1965604_cn0uks.webp",
    href: "https://utsavapp.in/puja/graha-shanti/navagraha-shani-mandir-ujjain-shivratri-special-graha-shanti-puja",
  },
  {
    id: "navagraha-tel-2",
    tag: "Appease Lord Shani to seek relief from obstacles, career struggles, and financial instability.",
    isLive: false,
    title: "23000 Shani Mool Mantra Jaap & Shani Shanti Tel Til Abhishek",
    temple: "Navagraha Shani Mandir, Ujjain",
    date: "Sat - Dec 26, 2026 - Shanivar Visesh",
    devotees: "6.4k+ Devotees",
    image: "https://utsav-media.gumlet.io/Banners/1797230930130_1573966_hirfw0.webp",
    href: "https://utsavapp.in/puja/graha-shanti/navagraha-shani-mandir-ujjain-shivratri-special-graha-shanti-puja-saturn-in-aries",
  },
  {
    id: "navagraha-neptune",
    tag: "Puja to Seek Relief from Shani's Difficult Phase & Protection from Sudden Losses",
    isLive: true,
    title: "23,000 Shani Mool Mantra Jaap & Shanti Tel Abhishek",
    temple: "Navagraha Shani Mandir, Ujjain",
    date: "Sat - Dec 26, 2026 - Shanivar Visesh",
    devotees: "5.8k+ Devotees",
    image: "https://utsav-media.gumlet.io/Banners/1764058516988_1825544_s8um1s.webp",
    href: "https://utsavapp.in/puja/graha-shanti/navagraha-shani-mandir-ujjain-saturn-neptune",
  },
  {
    id: "rahu-simhika",
    tag: "Puja for Blessings of Wealth, Fame & Power",
    isLive: true,
    title: "31,000 Rahu Simhika Mantra Jaap & Aparajita Pushpa Chadhawa",
    temple: "Rahu Paithani Temple, Paithani",
    date: "Sat - Dec 26, 2026 - Shanivar Visesh",
    devotees: "14.4k+ Devotees",
    image: "https://utsav-media.gumlet.io/Banners/1791286939187_104517_0p6eps.webp",
    href: "https://utsavapp.in/puja/graha-shanti/rahu-pithani-mandir-uttarakhand--simhika-mantra-jaap",
  },
  {
    id: "dabra-navgrah",
    tag: "Puja for Dampatya Sukh & Relief from Karmic Debts",
    isLive: true,
    title:
      "Antim Shanivar Vishesh Navgrah Akhand Dampatya Samridhhi Mahapuja & Sukham Deep Danam",
    temple: "Shri Navagraha Shaktipeeth Dabra, Dabra",
    date: "Sat - Dec 26, 2026 - Shanivar Visesh",
    devotees: "1.0k+ Devotees",
    image: "https://utsav-media.gumlet.io/Banners/1795701600768_1200211_q32isc.webp",
    href: "https://utsavapp.in/puja/graha-shanti/antim-shanivar-vishesh-navgrah-akhand-dampatya-samridhhi-mahapuja-and-sukham-deep-danam",
  },
];

export const HOW_IT_WORKS: StepItem[] = [
  {
    step: 1,
    title: "Register with details",
    description: "Mention family members' name & gotra for puja offering.",
  },
  {
    step: 2,
    title: "Get photo / video of your Puja",
    description:
      "Receive personalized puja photos or videos via Utsav App & on WhatsApp.",
  },
  {
    step: 3,
    title: "Receive prasad at home",
    description:
      "Your Prasad is packed and shipped directly from the temple to your home.",
  },
  {
    step: 4,
    title: "Share blessings with family",
    description: "Share blessings & prasad with friends & family.",
  },
];

export const DHARMIK_YATRA: YatraItem[] = [
  {
    title: "Panchang",
    description:
      "Check the daily Panchang to stay connected with cosmic energies. Get insights to help you plan your day better.",
    href: "https://utsavapp.in/panchang",
    icon: "calendar",
  },
  {
    title: "Puja & Daan Sevas",
    description:
      "Take part in sacred pujas and daan (charity) to seek blessings and positivity. Our expert priests perform rituals for your well-being.",
    href: "https://utsavapp.in/puja",
    icon: "flame",
  },
  {
    title: "Dharmik Gyan",
    description:
      "Unlock the wisdom of sacred texts, rituals, and traditions. Gain a deeper understanding of Dharma and its role in daily life.",
    href: "https://utsavapp.in/gyan",
    icon: "book",
  },
  {
    title: "Festivals",
    description:
      "From Diwali to Navratri, explore the significance of India's vibrant festivals and the rituals that bring divine blessings.",
    href: "https://utsavapp.in/festivals",
    icon: "sparkles",
  },
  {
    title: "Temples of India",
    description:
      "Explore India's most sacred temples, their legends, and unique rituals performed in respective temples.",
    href: "https://utsavapp.in/gyan",
    icon: "landmark",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "I worshiped Maa Kamakha Mataji temple on 27th June 2024. I was troubled by the shadow of black magic for 4 years but due to Pandit ji's puja, after the puja in 5-6 days, I got a lot of happiness, peace and benefit through Utsav App. Puja was booked for me and everyone in my house Pandit ji Puja, I felt very relaxed, peaceful and happy..I am very thankful to Pandit and all the team..This puja gave me and my house peace and happiness and got rid of the troubles of black magic.. Pandit, you made my life joyful and happy.",
    name: "Vinod Bhadane",
    location: "Dhule, Maharashtra",
    rating: 5,
  },
  {
    quote:
      "Really appreciatable efforts personally much thankfull for this year i got this opportunity.",
    name: "Bhupendra Khare",
    location: "Khargone, Madhya Pradesh",
    rating: 5,
  },
  {
    quote: "It was very nice experience, I am very glad.",
    name: "Anita Behera",
    location: "Ghatikia/Khordha, Odisha",
    rating: 5,
  },
  {
    quote:
      "It was great, thankyou for good prasad packing and delivery on time.",
    name: "Suryakant Sakharam Parab",
    location: "Thane, Maharashtra",
    rating: 5,
  },
  {
    quote:
      "Perfectly executed right from the booking to delivery of the prasad. I am very happy.",
    name: "Santosh Shetty",
    location: "Thane, Maharashtra",
    rating: 5,
  },
];

export const TRENDING_BLOGS: BlogItem[] = [
  {
    title: "Lakshmi Aarti (Om Jai Lakshmi Mata): Lyrics, Meaning & Benefits",
    readTime: "13 min read",
    category: "Aarti",
    image: "https://utsav-media.gumlet.io/Blogs/1670222301653_post_image_1.jpg",
    href: "https://utsavapp.in/blog/aarti/lakshmi-aarti-om-jai-lakshmi-mata-lyrics-meaning-benefits",
  },
  {
    title: "Radha Raman Ji: Story, Vrindavan Temple History, Darshan",
    readTime: "3 min read",
    category: "Temples of Bharat",
    image: "https://utsav-media.gumlet.io/Blogs/1671217790828_post_image_1.jpg",
    href: "https://utsavapp.in/blog/temples-of-bharat/radha-raman-history-importance-festivals-darshan",
  },
  {
    title: "Khandoba Temple Jejuri: History | Significance | Details | FAQs",
    readTime: "4 min read",
    category: "Temples of Bharat",
    image: "https://utsav-media.gumlet.io/Blogs/1673336475193_post_image_1.jpg",
    href: "https://utsavapp.in/blog/temples-of-bharat/khandoba-temple-jejuri-history-significance-details-faqs",
  },
  {
    title: "Baglamukhi Mata Mandir Nalkheda: History, Timings, Distance",
    readTime: "3 min read",
    category: "Temples of Bharat",
    image: "https://utsav-media.gumlet.io/Blogs/1680752975401_post_image_1.jpg",
    href: "https://utsavapp.in/blog/temples-of-bharat/baglamukhi-mata-temple-nalkheda-history-and-significance-details",
  },
];

export const PANCHANG_CITIES = [
  "Mumbai",
  "Delhi",
  "Kolkata",
  "Bangalore",
  "Chennai",
  "Hyderabad",
  "Ahmedabad",
  "Surat",
  "Pune",
  "Jaipur",
  "Lucknow",
  "Kanpur",
  "Nagpur",
  "Indore",
  "Thane",
  "Bhopal",
  "Visakhapatnam",
  "Patna",
  "Vadodara",
  "Ghaziabad",
  "Ludhiana",
  "Agra",
  "Nashik",
  "Faridabad",
  "Meerut",
  "Rajkot",
  "Kalyan-Dombivli",
  "Vasai-Virar",
  "Varanasi",
  "Srinagar",
];

export const POPULAR_PUJAS = [
  {
    label: "Maa Kali Tantric Maha Havan",
    href: "https://utsavapp.in/puja/kali/kalighat-temple-kolkata-online-puja",
  },
  {
    label: "Rudrabhishek Puja",
    href: "https://utsavapp.in/puja/shiva/trimbakeshwar-online-puja",
  },
  {
    label: "Kaal Sarp Dosh Puja Trimbakeshwar",
    href: "https://utsavapp.in/puja/shiva/trimbakeshwar-online-puja",
  },
  {
    label: "Mahalakshmi Puja",
    href: "https://utsavapp.in/puja/laxmi/mahalaxmi-kolhapur-dhan-prapti-vishesh-puja",
  },
  {
    label: "Saphala Ekadashi Special Khatu Shyam",
    href: "https://utsavapp.in/puja/krishna/khatu-shyam-mandir-ujjain-ekadashi-special-puja-for-prosperity",
  },
  {
    label: "16 Kala Purti Mahalaxmi Kamalatmika",
    href: "https://utsavapp.in/puja/laxmi/16-kala-purti-mahalaxmi-kamalatmika-maha-havan",
  },
  {
    label: "Sri Mahalaxmi Mandir",
    href: "https://utsavapp.in/puja/laxmi/mahalaxmi-temple-online-puja",
  },
  {
    label: "Maa Baglamukhi Temple",
    href: "https://utsavapp.in/bhet/baglamukhi/maa-bagalamukhi-mandir-haridwar-visesh-daan-seva",
  },
  {
    label: "18000 Mool Mantra Jaap & Rahu Shanti Maha Hawan",
    href: "https://utsavapp.in/puja/graha-shanti/rahu-pithani-mandir-uttarakhand-puja-for-rahu-dosh-and-dasha",
  },
  {
    label: "Hanuman Gadi Ayodhya",
    href: "https://utsavapp.in/puja/hanuman/hanuman-garhi-ayodhya-online-puja",
  },
  {
    label: "Baglamukhi Yantra",
    href: "https://utsavapp.in/puja/baglamukhi/ma-bagalamukhi-tantramargi-satru-vinashak-puja",
  },
];
