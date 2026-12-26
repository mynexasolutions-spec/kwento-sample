export interface DayProgram {
  day: string;
  dayShort: string;
  title: string;
  time: string;
  description: string;
  colorName: string;
  colorHex: string;
  textColor: string;
  image: string;
  alt: string;
}

export interface ClubItem {
  id: string;
  initial: string;
  title: string;
  schedule: string;
  description: string;
  accent: string;
  bg: string;
}

export interface MoodboardTile {
  id: string;
  type: "image" | "quote" | "text" | "pattern";
  title?: string;
  subtitle?: string;
  text?: string;
  image?: string;
  alt?: string;
  bg?: string;
  color?: string;
  className?: string;
}

export interface ProductItem {
  id: string;
  title: string;
  price: number;
  priceFormatted: string;
  tagline: string;
  details: string;
  category: string;
  image: string;
  alt: string;
  bg: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  readTime: string;
  author: string;
  category: string;
  date: string;
  excerpt: string;
}

export interface MembershipTier {
  id: string;
  tier: string;
  price: string;
  cadence: string;
  badge?: string;
  description: string;
  perks: string[];
  cta: string;
  bg: string;
  textColor: string;
  accentColor: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type BlogTypeCategory =
  | "Reels & Video"
  | "Ad Films"
  | "Local SEO"
  | "UGC & Creators"
  | "Performance Ads"
  | "Case Studies";

export interface BlogPost {
  id: string;
  title: string;
  boldWord: string;
  blogType: BlogTypeCategory;
  readTime: string;
  author: string;
  date: string;
  image: string;
  alt: string;
  surfaceBg: string;
  excerpt: string;
  pullQuote: string;
  body: string[];
}

export interface VideoStory {
  id: string;
  title: string;
  boldWord: string;
  category: "Reels Lab" | "Ad Films" | "Product Shoots" | "UGC Content";
  duration: string;
  date: string;
  director: string;
  videoUrl: string;
  poster: string;
  surfaceBg: string;
  description: string;
}

export const weeklyProgramme: DayProgram[] = [
  {
    day: "Service 01",
    dayShort: "REELS",
    title: "Fast-paced reels",
    time: "25M+ Views · 88% Retention",
    description:
      "Vertical short-form storytelling crafted for Aligarh cafes, retail showrooms & D2C labels to stop thumbs in 1.5 seconds.",
    colorName: "Scarlet",
    colorHex: "#e40014",
    textColor: "#fcf8f2",
    image: "https://assets.mixkit.co/videos/46353/46353-thumb-720-2.jpg",
    alt: "Camera operator capturing high-energy vertical Reels footage in studio lighting",
  },
  {
    day: "Service 02",
    dayShort: "FILMS",
    title: "Commercial ad films",
    time: "95% Client Satisfaction",
    description:
      "Cinema-grade brand commercials & founder films for flagship launches across Aligarh, Noida, and Delhi NCR.",
    colorName: "Obsidian",
    colorHex: "#101828",
    textColor: "#fcf8f2",
    image: "https://assets.mixkit.co/videos/4421/4421-thumb-720-0.jpg",
    alt: "Film director framing a commercial studio scene on cinema monitor",
  },
  {
    day: "Service 03",
    dayShort: "SHOOTS",
    title: "Product videos",
    time: "4K Studio · Macro Lighting",
    description:
      "Crisp product cinematography built for Tala Nagri hardware exporters, D2C skincare, jewellery & apparel catalogues.",
    colorName: "Coral",
    colorHex: "#ffd4d8",
    textColor: "#101828",
    image: "https://assets.mixkit.co/videos/48529/48529-thumb-720-2.jpg",
    alt: "Studio lighting rig capturing crisp product photography and macro b-roll",
  },
  {
    day: "Service 04",
    dayShort: "UGC",
    title: "UGC creators",
    time: "500+ Creators · 4.8% Eng.",
    description:
      "Relatable creator reviews, unboxings & testimonial hooks tailored for regional UP & Pan-India Meta ad audiences.",
    colorName: "Stone",
    colorHex: "#f3efe8",
    textColor: "#101828",
    image: "https://assets.mixkit.co/videos/4915/4915-thumb-720-0.jpg",
    alt: "Creator recording authentic vertical UGC product story in studio",
  },
  {
    day: "Service 05",
    dayShort: "SEO",
    title: "Aligarh local SEO",
    time: "#1 Google Maps Pack",
    description:
      "Dominate searches like 'best clinic / coaching / showroom in Aligarh' across Civil Lines, Ramghat Road & Centre Point.",
    colorName: "Sky",
    colorHex: "#c7dff7",
    textColor: "#101828",
    image: "https://assets.mixkit.co/videos/47213/47213-thumb-720-2.jpg",
    alt: "Marketing strategists analyzing Aligarh SEO search rankings and analytics",
  },
  {
    day: "Service 06",
    dayShort: "ADS",
    title: "Meta & Google ads",
    time: "4.2x Average ROAS",
    description:
      "Geo-fenced lead generation & e-commerce acquisition funnels engineered for measurable daily inquiries and walk-ins.",
    colorName: "Ice",
    colorHex: "#e6f0fa",
    textColor: "#101828",
    image: "https://assets.mixkit.co/videos/46685/46685-thumb-720-2.jpg",
    alt: "Performance marketing strategist reviewing paid ad conversion dashboards",
  },
  {
    day: "Service 07",
    dayShort: "SCALE",
    title: "Full campaigns",
    time: "300+ Projects Delivered",
    description:
      "End-to-end monthly creative direction, scripting, shooting, paid media & conversion optimization from our Marris Road studio.",
    colorName: "Concrete",
    colorHex: "#ebe4d8",
    textColor: "#101828",
    image: "https://assets.mixkit.co/videos/914/914-thumb-720-0.jpg",
    alt: "Creative team collaborating around campaign storyboards and laptops",
  },
];

export const clubs: ClubItem[] = [
  {
    id: "reels",
    initial: "R",
    title: "Reels Lab",
    schedule: "25M+ Views · 88% Retention",
    description:
      "Fast-paced vertical video production combining sharp hooks, trending pacing, and crisp colour grading so your brand owns the feed.",
    accent: "#e40014",
    bg: "#fcf8f2",
  },
  {
    id: "adfilms",
    initial: "A",
    title: "Ad Films",
    schedule: "300+ Projects · 95% Satisfaction",
    description:
      "Commercial hero films & brand documentaries crafted in our Civil Lines studio for Indian D2C challengers & heritage Aligarh houses.",
    accent: "#101828",
    bg: "#ffd4d8",
  },
  {
    id: "ugc",
    initial: "U",
    title: "UGC Network",
    schedule: "500+ Creators · 1,000+ Assets",
    description:
      "Curated campus & regional creators producing native, high-trust video ads that beat studio gloss in paid social auctions.",
    accent: "#e40014",
    bg: "#c7dff7",
  },
  {
    id: "seo",
    initial: "G",
    title: "Growth & Aligarh SEO",
    schedule: "#1 Local Maps · Meta & Google Ads",
    description:
      "Hyper-local Aligarh search ranking, schema engineering, and conversion-focused paid funnels turning clicks into walk-ins and leads.",
    accent: "#101828",
    bg: "#f3efe8",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "aligarh-local-seo-playbook",
    title: "How to rank #1 in",
    boldWord: "Aligarh search",
    blogType: "Local SEO",
    readTime: "5 min read",
    author: "Zayan Siddiqui",
    date: "December 2026",
    image: "https://assets.mixkit.co/videos/47213/47213-thumb-720-2.jpg",
    alt: "Digital marketing strategists optimizing local Google Maps SEO rankings",
    surfaceBg: "#f3efe8",
    excerpt:
      "Why businesses across Civil Lines, Ramghat Road & Centre Point miss out on 70% of daily local buyers—and the 4-step Aligarh SEO blueprint that fixes it.",
    pullQuote:
      "When someone searches 'best jewellery showroom near Centre Point Aligarh', Google Maps picks the clearest entity—not the oldest shop.",
    body: [
      "Every day, thousands of high-intent searches happen across Aligarh—from parents near AMU searching for coaching academies to homeowners around Quarsi and Ramghat Road comparing hardware and interiors.",
      "Most local brands still rely solely on word of mouth or occasional boosted Instagram posts. Without structured LocalBusiness schema, geo-tagged service pages, and weekly Google Business Profile updates, competitors in Noida or Delhi capture Aligarh's digital demand.",
      "Our Aligarh SEO sprint pairs neighborhood-level landing pages (Civil Lines, Tala Nagri, Dodhpur, Ramghat Road) with consistent local review velocity so your brand owns both the Map Pack and organic top spot.",
    ],
  },
  {
    id: "fast-paced-reels-formula",
    title: "The 3-second hook behind",
    boldWord: "25M+ Reel views",
    blogType: "Reels & Video",
    readTime: "4 min read",
    author: "Rhea Kapoor",
    date: "December 2026",
    image: "https://assets.mixkit.co/videos/46353/46353-thumb-720-2.jpg",
    alt: "Cinematographer shooting fast-paced Reels footage with studio rigs",
    surfaceBg: "#e6f0fa",
    excerpt:
      "Inspired by our Kwento production playbook: pattern interrupts, tactile sound design, and pacing rhythms that push retention past 88%.",
    pullQuote:
      "People don't skip ads because they are short or long—they skip because nothing visually changes in the first 1.8 seconds.",
    body: [
      "Across 300+ brand shoots—from tea-time D2C staples like Sleepy Owl and Be Brawn to boutique Aligarh hospitality brands—the highest-performing Reels follow one visual discipline: motion before explanation.",
      "Instead of starting with a slow logo fade or 'Hi guys, welcome to our showroom', we open mid-action: espresso pulling over ice, a lock bolt snapping in macro 4K, or a bold kinetic headline anchored to natural sound.",
      "Combined with custom beat cuts every 1.4 seconds, retention stays above 88%—slashing Meta CPMs by nearly half across Uttar Pradesh and Tier-1 audiences.",
    ],
  },
  {
    id: "ugc-vs-studio-ad-films",
    title: "When UGC ads",
    boldWord: "outconvert cinema",
    blogType: "UGC & Creators",
    readTime: "6 min read",
    author: "Kabir Verma",
    date: "November 2026",
    image: "https://assets.mixkit.co/videos/4915/4915-thumb-720-0.jpg",
    alt: "Content creator filming authentic UGC brand ad in front of ring light",
    surfaceBg: "#ffd4d8",
    excerpt:
      "Why pairing one flagship Ad Film with ten authentic creator UGC variations is the highest-ROAS creative stack for Indian brands.",
    pullQuote:
      "Your flagship Ad Film builds authority; your UGC creator ads earn the swipe-up and purchase.",
    body: [
      "Brands frequently ask us whether to spend their quarterly budget on one glossy commercial film or twenty phone-shot creator reels. In practice, the winning funnel uses both in sequence.",
      "Top-of-funnel cinema ad films anchor positioning for brands like Adil Qadri, Patel Jewellers, or luxury Aligarh clinics. Then, remarketing audiences see relatable creator unboxings and honest side-by-side comparisons from our 500+ UGC network.",
      "With 4.8% average engagement rates across 1,000+ delivered creator assets, UGC eliminates creative fatigue inside Meta Ads Manager.",
    ],
  },
  {
    id: "tala-nagri-export-branding",
    title: "Taking Tala Nagri",
    boldWord: "hardware global",
    blogType: "Case Studies",
    readTime: "5 min read",
    author: "Zayan Siddiqui",
    date: "November 2026",
    image: "https://assets.mixkit.co/videos/4421/4421-thumb-720-0.jpg",
    alt: "Commercial production monitor inside Aligarh brand film studio",
    surfaceBg: "#ebe4d8",
    excerpt:
      "How Aligarh's architectural lock and brass hardware manufacturers are winning European & Middle East B2B contracts with 4K factory films.",
    pullQuote:
      "An international buyer decides trust in thirty seconds of viewing your factory film and website—before ever boarding a flight to Aligarh.",
    body: [
      "Aligarh produces the finest architectural hardware and locks in South Asia, yet for decades B2B manufacturers in Tala Nagri relied purely on trade fair catalogues and low-res PDFs.",
      "When we film precision CNC machining, brass finishing, and stress testing in crisp 4K cinema lenses—paired with an international SEO-indexed Next.js web presence—Aligarh factories immediately command distributor-level respect from Dubai to London.",
      "Good production isn't a vanity expense for manufacturing brands; it is your strongest export sales rep.",
    ],
  },
  {
    id: "meta-ads-hyperlocal-aligarh",
    title: "Hyperlocal Meta Ads",
    boldWord: "for UP retail",
    blogType: "Performance Ads",
    readTime: "4 min read",
    author: "Ananya Verma",
    date: "October 2026",
    image: "https://assets.mixkit.co/videos/46685/46685-thumb-720-2.jpg",
    alt: "Growth marketer reviewing paid social metrics on laptop",
    surfaceBg: "#c7dff7",
    excerpt:
      "Why wide 'All India' targeting wastes 60% of a showroom's ad spend, and how 5km radius pins around AMU & Civil Lines drive footfall.",
    pullQuote:
      "A single Hinglish testimonial Reel targeted within 6km of Centre Point can out-deliver ₹50,000 in traditional billboards.",
    body: [
      "Print hoardings along Ramghat Road look prestigious, but you can never measure who walked through your door because of one. Geo-fenced Meta and YouTube Shorts campaigns let local retail, jewellery, and education brands measure every rupee.",
      "By shooting three distinct Hinglish hooks tailored for students, families, and weekend shoppers in Aligarh, we route traffic directly into automated WhatsApp inquiry flows.",
      "Combined with Google Search capture for brand terms, footfall attribution becomes crystal clear.",
    ],
  },
  {
    id: "commercial-ad-films-craft",
    title: "Crafting ad films that",
    boldWord: "build authority",
    blogType: "Ad Films",
    readTime: "7 min read",
    author: "Kwento Aligarh Studio",
    date: "October 2026",
    image: "https://assets.mixkit.co/videos/2374/2374-thumb-720-0.jpg",
    alt: "Cinema camera lens and set lighting during commercial ad shoot",
    surfaceBg: "#f3efe8",
    excerpt:
      "Inside our Marris Road pre-production room: from moodboards and storyboards to cinema lenses, colour science, and sound mixing.",
    pullQuote:
      "We merge visual restraint with commercial clarity—so every frame looks intentional and drives measurable recall.",
    body: [
      "A commercial film fails when it prioritizes camera tricks over brand recall. Before our lights switch on in studio, every frame is tested against a single question: does the viewer know why this brand matters by second five?",
      "Whether shooting sustainable consumer goods, architectural interiors, or Aligarh heritage institutions, our crew balances studio efficiency with timeless art direction.",
      "With 5+ years of multi-city experience across Delhi, Mumbai, Bengaluru & now Civil Lines Aligarh, every deliverable ships in both 16:9 widescreen and 9:16 vertical cuts.",
    ],
  },
];

export const videoStories: VideoStory[] = [
  {
    id: "vid-reels-sprint",
    title: "Fast-paced",
    boldWord: "Reels reel",
    category: "Reels Lab",
    duration: "01:42",
    date: "December 2026",
    director: "Kwento Aligarh · 25M+ Views",
    videoUrl: "https://assets.mixkit.co/videos/46353/46353-720.mp4",
    poster: "https://assets.mixkit.co/videos/46353/46353-thumb-720-2.jpg",
    surfaceBg: "#ffd4d8",
    description:
      "Dynamic 9:16 storytelling engineered for 88% retention—kinetic cuts, macro product reveals, and crisp sound design shot in Civil Lines.",
  },
  {
    id: "vid-commercial-film",
    title: "Brand identity",
    boldWord: "ad film",
    category: "Ad Films",
    duration: "02:15",
    date: "December 2026",
    director: "Director's Cut · Marris Road Studio",
    videoUrl: "https://assets.mixkit.co/videos/4421/4421-720.mp4",
    poster: "https://assets.mixkit.co/videos/4421/4421-thumb-720-0.jpg",
    surfaceBg: "#c7dff7",
    description:
      "Cinema-grade commercial production crafted for flagship D2C labels, jewellery houses & premium hospitality venues across UP and NCR.",
  },
  {
    id: "vid-product-studio",
    title: "Tactile studio",
    boldWord: "product shoot",
    category: "Product Shoots",
    duration: "01:54",
    date: "November 2026",
    director: "Studio Two · Macro Cinematography",
    videoUrl: "https://assets.mixkit.co/videos/48529/48529-720.mp4",
    poster: "https://assets.mixkit.co/videos/48529/48529-thumb-720-2.jpg",
    surfaceBg: "#f3efe8",
    description:
      "Clean lighting setups and motorized sliders elevating everyday skincare, beverages, and Tala Nagri hardware into luxury visuals.",
  },
  {
    id: "vid-ugc-creators",
    title: "Creator-led",
    boldWord: "UGC campaign",
    category: "UGC Content",
    duration: "01:28",
    date: "November 2026",
    director: "500+ Creator Network · 4.8% Eng.",
    videoUrl: "https://assets.mixkit.co/videos/25362/25362-720.mp4",
    poster: "https://assets.mixkit.co/videos/25362/25362-thumb-720-0.jpg",
    surfaceBg: "#e6f0fa",
    description:
      "Real people, relatable stories—scroll-stopping creator testimonials and product demos that convert cold Meta & Instagram audiences.",
  },
  {
    id: "vid-seo-warroom",
    title: "Aligarh growth",
    boldWord: "strategy sprint",
    category: "Ad Films",
    duration: "02:05",
    date: "October 2026",
    director: "Civil Lines HQ · Growth Team",
    videoUrl: "https://assets.mixkit.co/videos/47213/47213-720.mp4",
    poster: "https://assets.mixkit.co/videos/47213/47213-thumb-720-2.jpg",
    surfaceBg: "#ebe4d8",
    description:
      "Behind the scenes with our performance & Local SEO team auditing Google Maps rankings, ad hooks, and funnel conversion metrics.",
  },
  {
    id: "vid-podcast-set",
    title: "Founder talks &",
    boldWord: "brand podcasts",
    category: "UGC Content",
    duration: "02:20",
    date: "October 2026",
    director: "Aligarh Creator Lounge · 4K Multi-Cam",
    videoUrl: "https://assets.mixkit.co/videos/2963/2963-720.mp4",
    poster: "https://assets.mixkit.co/videos/2963/2963-thumb-720-0.jpg",
    surfaceBg: "#ffd4d8",
    description:
      "Multi-camera founder interviews sliced into 15 high-authority vertical clips built to position Aligarh entrepreneurs as industry voices.",
  },
];
