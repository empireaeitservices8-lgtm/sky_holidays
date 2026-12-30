export interface HolidayDestination {
  slug: string;
  name: string;
  country: string;
  image: string;
  fallback: string;
}

export interface HolidayCategory {
  slug: string;
  title: string;
  subtitle: string;
  intro: string;
  image: string;
  fallback: string;
  /** When true, the listing page groups destinations by country (Wildlife & Safari) */
  groupByCountry?: boolean;
  destinations: HolidayDestination[];
}

const img = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const grad = (a: string, b: string) => `linear-gradient(160deg,${a},${b})`;

export const holidayCategories: HolidayCategory[] = [
  {
    slug: "beaches",
    title: "Beaches",
    subtitle: "Turquoise water, white sand and slow sunsets.",
    intro:
      "From island clubs to quiet lagoons, explore beach destinations across Asia, Australia and the Indian Ocean.",
    image: img("photo-1507525428034-b723cf961d3e", 1600),
    fallback: grad("#2b8a9a", "#0e2f36"),
    destinations: [
      { slug: "yona-beach-club-phuket", name: "Yona Beach Club, Phuket", country: "Thailand", image: img("photo-1589394815804-964ed0be2eb5"), fallback: grad("#2b8a9a", "#0e2f36") },
      { slug: "australia", name: "Australia", country: "Australia", image: img("photo-1506973035872-a4ec16b8e8d9"), fallback: grad("#2f7fb0", "#0f2a3d") },
      { slug: "jeju-island", name: "Jeju Island", country: "South Korea", image: img("photo-1601621915196-2621bfb0cd6e"), fallback: grad("#3c8d6a", "#10301f") },
      { slug: "seychelles", name: "Seychelles", country: "Seychelles", image: img("photo-1589979481223-deb893043163"), fallback: grad("#3a7ca5", "#0d2430") },
      { slug: "maldives", name: "Maldives", country: "Maldives", image: img("photo-1514282401047-d79a71a590e8"), fallback: grad("#2aa1b8", "#0b2f3a") },
    ],
  },
  {
    slug: "mountains",
    title: "Mountains",
    subtitle: "Snow peaks, cable cars and alpine views.",
    intro:
      "Ride to glacier-level viewpoints, see Japan's most famous peak or try ski slopes in Central Asia.",
    image: img("photo-1464822759023-fed622ff2c3b", 1600),
    fallback: grad("#2f4b3a", "#0b130f"),
    destinations: [
      { slug: "jungfraujoch", name: "Mount Jungfraujoch", country: "Switzerland", image: img("photo-1531366936337-7c912a4589a7"), fallback: grad("#5b7a8c", "#1c2a33") },
      { slug: "mount-titlis", name: "Mount Titlis", country: "Switzerland", image: img("photo-1527004013197-933c4bb611b3"), fallback: grad("#6a8296", "#1b2a33") },
      { slug: "mount-fuji", name: "Mount Fuji", country: "Japan", image: img("photo-1490806843957-31f4c9a91c65"), fallback: grad("#7a8fa8", "#1c2433") },
      { slug: "shymbulak", name: "Shymbulak Ski Resort", country: "Kazakhstan", image: img("photo-1551524559-8af4e6624178"), fallback: grad("#8fb3c9", "#1b2a33") },
    ],
  },
  {
    slug: "iconic-cities",
    title: "Iconic Cities",
    subtitle: "Famous skylines and landmarks worth the trip.",
    intro:
      "Visit six of the world's best-known cities, each with its own landmarks, food and culture.",
    image: img("photo-1519501025264-65ba15a82390", 1600),
    fallback: grad("#46506b", "#12141f"),
    destinations: [
      { slug: "paris", name: "Paris", country: "France", image: img("photo-1502602898657-3e91760cbb34"), fallback: grad("#7a6a8c", "#1f1a26") },
      { slug: "london", name: "London", country: "United Kingdom", image: img("photo-1513635269975-59663e0ac1ad"), fallback: grad("#5a6478", "#14171f") },
      { slug: "new-york", name: "New York", country: "USA", image: img("photo-1496442226666-8d4d0e62e6e9"), fallback: grad("#8a3b4f", "#1f0f16") },
      { slug: "tokyo", name: "Tokyo", country: "Japan", image: img("photo-1540959733332-eab4deabeeaf"), fallback: grad("#a04a6b", "#240f1a") },
      { slug: "seoul", name: "Seoul", country: "South Korea", image: img("photo-1538485399081-7191377e8241"), fallback: grad("#4a6a8c", "#10181f") },
      { slug: "singapore", name: "Singapore", country: "Singapore", image: img("photo-1525625293386-3f8f99389edd"), fallback: grad("#2b7a6a", "#0c241f") },
    ],
  },
  {
    slug: "countryside",
    title: "Countryside",
    subtitle: "Lakes, meadows and storybook villages.",
    intro:
      "Slow down in scenic valleys and lakeside villages across Europe and New Zealand.",
    image: img("photo-1500382017468-9049fed747ef", 1600),
    fallback: grad("#3f7d4a", "#10260f"),
    destinations: [
      { slug: "austria", name: "Austria", country: "Austria", image: img("photo-1609856878074-cf31e21ccb6b"), fallback: grad("#4a7a5a", "#10211a") },
      { slug: "lauterbrunnen", name: "Lauterbrunnen", country: "Switzerland", image: img("photo-1531210483974-4f8c1f33fd35"), fallback: grad("#3f7d6e", "#10261f") },
      { slug: "hallstatt", name: "Hallstatt", country: "Austria", image: img("photo-1527668752968-14dc70a27c95"), fallback: grad("#4a6a7a", "#10181f") },
      { slug: "new-zealand", name: "New Zealand", country: "New Zealand", image: img("photo-1507699622108-4be3abd695ad"), fallback: grad("#3a8a6a", "#0f2a1f") },
    ],
  },
  {
    slug: "wildlife-safari",
    title: "Wildlife & Safari",
    subtitle: "Elephants, big cats and open African plains.",
    intro:
      "Go on safari in some of East and Southern Africa's best-known national parks and reserves.",
    image: img("photo-1523805009345-7448845a9e53", 1600),
    fallback: grad("#b98a3f", "#3a2a0f"),
    groupByCountry: true,
    destinations: [
      { slug: "maasai-mara", name: "Maasai Mara National Reserve", country: "Kenya", image: img("photo-1516426122078-c23e76319801"), fallback: grad("#b98a3f", "#3a2a0f") },
      { slug: "amboseli", name: "Amboseli National Park", country: "Kenya", image: img("photo-1549366021-9f761d450615"), fallback: grad("#a87a3f", "#2f210f") },
      { slug: "serengeti", name: "Serengeti National Park", country: "Tanzania", image: img("photo-1534177616072-ef7dc120449d"), fallback: grad("#c0983f", "#3a2e0f") },
      { slug: "ngorongoro", name: "Ngorongoro Crater", country: "Tanzania", image: img("photo-1621414050946-1b936b5e1fb1"), fallback: grad("#6a8a4a", "#1a260f") },
      { slug: "kruger", name: "Kruger National Park", country: "South Africa", image: img("photo-1535338454770-8be927b5a00b"), fallback: grad("#8a7a3f", "#26210f") },
    ],
  },
];

export const getCategory = (slug: string) =>
  holidayCategories.find((c) => c.slug === slug);

/** Safari country order is preserved from the data above */
export const groupByCountry = (items: HolidayDestination[]) => {
  const map = new Map<string, HolidayDestination[]>();
  items.forEach((d) => map.set(d.country, [...(map.get(d.country) ?? []), d]));
  return Array.from(map, ([country, destinations]) => ({ country, destinations }));
};

/* ---------- Enquiry settings: replace with the real contact details ---------- */
export const ENQUIRY_EMAIL = "skyseventravels@gmail.com";
/** International format, digits only, e.g. "919876543210". Leave "" to hide the WhatsApp button. */
export const WHATSAPP_NUMBER = "971505154117";