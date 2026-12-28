export interface SeasonInfo {
  season: string;
  description: string;
  months: number[];
  tone: "best" | "good" | "low";
}

export interface ItineraryDay {
  day: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  note?: string;
}

export interface HolidayPackage {
  id: string;
  label: string;
  title: string;
  city: string;
  duration: string;
  price: string;
  priceValue: number;
  overview: string[];
  highlightsTitle?: string;
  highlights?: string[];
  bestTimeTitle: string;
  bestTimeIntro?: string;
  bestTimeNote?: string;
  seasonsHeading?: string;
  seasons: SeasonInfo[];
  itinerarySummary: string[];
  expandedItinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
}

export interface DestinationPackageGroup {
  slug: string;
  name: string;
  city: string;
  country: string;
  tagline: string;
  heroImage: string;
  cardImage: string;
  startingPrice: string;
  durationRange: string;
  packages: HolidayPackage[];
}

const u = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const destinationPackages: DestinationPackageGroup[] = [
  /* ------------------------------------------------------------------------ */
  /*  1. MALDIVES                                                             */
  /* ------------------------------------------------------------------------ */
  {
    slug: "maldives",
    name: "Maldives",
    city: "Maldives",
    country: "Maldives",
    tagline: "Private islands and crystal-clear turquoise lagoons.",
    heroImage: u("photo-1514282401047-d79a71a590e8", 2400),
    cardImage: u("photo-1573843981267-be1999ff37cd", 600),
    startingPrice: "AED 4,100",
    durationRange: "5 Days - 4 Nights",
    packages: [
      {
        id: "maldives-01",
        label: "5D / 4N Package",
        title: "Maldives Tour Packages",
        city: "Maldives",
        duration: "5 Days - 4 Nights",
        price: "AED 4,100 /person",
        priceValue: 4100,
        overview: [
          "Discover the breathtaking beauty of the Maldives, an idyllic island paradise in the Indian Ocean, famous for its sparkling turquoise lagoons, pristine white-sand beaches, and stunning overwater villas. With Seven Sky Travels Allways Maldives tour packages from Dubai, enjoy an unforgettable tropical escape combining luxury, relaxation, adventure, and exceptional island hospitality.",
          "Our specially curated 5-day Maldives holiday package offers the perfect balance of leisure, exciting island activities, and memorable experiences. Whether you are planning a romantic honeymoon, a family vacation, or a relaxing getaway with loved ones.",
        ],
        highlightsTitle: "Maldives 5 Days Itinerary Highlights",
        highlights: [
          "Arrival and smooth transfer to your resort with leisure time",
          "Full day to relax and explore resort facilities",
          "Exciting island activities including snorkeling and water sports",
          "Cultural experience with optional local island visit",
          "Relaxation and farewell moments before departure",
        ],
        bestTimeTitle: "Best Time to Visit Maldives",
        bestTimeIntro:
          "The Maldives is a year-round destination, offering different experiences throughout the year.",
        seasons: [
          {
            season: "Dry Season (November – April)",
            description:
              "Best time with sunny weather, calm seas, and ideal beach conditions.",
            months: [11, 12, 1, 2, 3, 4],
            tone: "best",
          },
          {
            season: "Wet Season (May – October)",
            description:
              "Fewer crowds, occasional rain, and better resort deals.",
            months: [5, 6, 7, 8, 9, 10],
            tone: "low",
          },
          {
            season: "Shoulder Months (April & November)",
            description: "Great balance of weather and pricing.",
            months: [4, 11],
            tone: "good",
          },
        ],
        itinerarySummary: [
          "Day 1: Arrival in the Maldives",
          "Day 2: Leisure & Exploration",
          "Day 3: Island Activities",
          "Day 4: Cultural Experience & Relaxation",
          "Day 5: Departure",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Arrival in the Maldives",
            paragraphs: [
              "Upon arrival at Velana International Airport in Malé, our representative will welcome you and assist with your speedboat transfer to the resort. After reaching the resort, complete the check-in formalities and enjoy the rest of the day at your own pace. Relax by the beautiful beaches, admire the crystal-clear lagoon, or simply unwind amidst the island's peaceful surroundings. Spend a pleasant evening enjoying the tropical atmosphere as your memorable Maldives holiday with Seven Sky Travels Allways begins.",
            ],
            note: "Overnight Stay: Maldives Resort.",
          },
          {
            day: "Day 2",
            title: "Leisure & Exploration",
            paragraphs: [
              "Begin your day with breathtaking views of the Indian Ocean, followed by a delicious breakfast at the resort. Enjoy a relaxing day discovering the resort's beautiful surroundings and leisure facilities. Unwind on the soft sandy beach, take a refreshing dip in the turquoise waters, or treat yourself to a relaxing spa experience (optional). Guests looking for adventure can also enjoy exciting water activities such as kayaking, paddleboarding, and snorkeling at an additional cost. Make the most of your island getaway with Seven Sky Travels Allways.",
            ],
            note: "Overnight Stay: Maldives Resort.",
          },
          {
            day: "Day 3",
            title: "Island Activities",
            paragraphs: [
              "After breakfast, immerse yourself in exciting island activities. Choose from guided snorkeling excursions, dolphin-watching cruises, scuba diving, or a sunset fishing trip (optional). Discover vibrant coral reefs and marine life that make the Maldives world-famous. End the day with a romantic sunset and a candlelight dinner by the ocean (optional).",
            ],
            note: "Overnight Stay: Maldives Resort.",
          },
          {
            day: "Day 4",
            title: "Cultural Experience & Relaxation",
            paragraphs: [
              "Enjoy breakfast before experiencing the local side of the Maldives. Take an optional visit to a nearby local island or Malé city to explore traditional Maldivian culture, local markets, and historic mosques. Return to the resort for a relaxed afternoon at the beach or spa. Celebrate your final evening with a special farewell dinner.",
            ],
            note: "Overnight Stay: Maldives Resort.",
          },
          {
            day: "Day 5",
            title: "Departure",
            paragraphs: [
              "After breakfast, check out from the resort and transfer back to Velana International Airport for your onward journey, carrying unforgettable memories of the Maldives.",
            ],
          },
        ],
        included: [
          "04 Night stay with Breakfast - 4* Hotel",
          "Return Transfers by Speed boat - Shared",
        ],
        excluded: [
          "Any meals on the flight or in the above itinerary",
          "Return Flight Tickets and Seat Allocation on flight",
          "Early check in or late check out charges unless mentioned in the inclusions",
          "Check In to the hotel is always 1400/1500 hours & Check Out is always 1100/1200 Hours",
          "Tips for the guide and for the driver",
          "Visas / City or Green Taxes etc.",
          "Lunch / Or additional meals",
          "Travel Insurance",
          "Entrance fees i.e., not mentioned in the inclusions",
          'Anything else which is not mentioned in the "Inclusion" section',
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /*  2. JAPAN                                                                */
  /* ------------------------------------------------------------------------ */
  {
    slug: "japan",
    name: "Japan",
    city: "Tokyo",
    country: "Japan",
    tagline: "Cherry blossoms, Mount Fuji, temples and vibrant neon cities.",
    heroImage: u("photo-1493976040374-85c8e12f0c0e", 2400),
    cardImage: u("photo-1540959733332-eab4deabeeaf", 600),
    startingPrice: "AED 9,877",
    durationRange: "7 Days - 6 Nights",
    packages: [
      {
        id: "japan-01",
        label: "7D / 6N Cherry Blossom",
        title: "Japan Cherry Blossom Package",
        city: "Tokyo",
        duration: "7 Days - 6 Nights",
        price: "AED 9,877 /person",
        priceValue: 9877,
        overview: [
          "07 Days Japan Cherry Blossom Tour Package from Dubai",
          "Discover the enchanting beauty of Japan with our 07 Days Japan Cherry Blossom Tour Package from Dubai, where timeless traditions blend beautifully with modern innovation. From its rich cultural heritage and fascinating history to its futuristic cities, breathtaking landscapes, and world-famous technology, Japan offers an unforgettable travel experience for every visitor.",
          "Known for its remarkable cleanliness, artistic craftsmanship, delicious cuisine, and efficient transportation system, Japan is a destination that never fails to impress. Explore the vibrant streets of Tokyo and Osaka, experience the peaceful charm of traditional Japanese towns, and admire the stunning natural beauty of mountains, forests, and coastlines.",
          "Spring is one of the most magical seasons to visit Japan, when the country transforms into a beautiful landscape of delicate pink and white cherry blossoms. This spectacular seasonal event, known as Sakura, attracts travellers from across the globe who come to witness Japan's breathtaking floral beauty.",
          "Experience the highlights of Japan, from the bustling atmosphere of Tokyo and the scenic surroundings of Mount Fuji to the cultural treasures of Kyoto and the vibrant charm of Osaka. This carefully planned Japan Cherry Blossom Tour Package offers the perfect combination of sightseeing, cultural exploration, and seasonal experiences.",
          "If you are planning a memorable Japan Cherry Blossom holiday from Dubai, let us make your journey truly special with comfortable accommodation, exciting excursions, memorable activities, and travel arrangements tailored to your preferences.",
        ],
        bestTimeTitle: "Best Time to Visit",
        bestTimeIntro:
          "The best time to visit Japan for cherry blossoms is generally from late March to mid-April, as this is when the blossoms typically bloom across most of the main islands. This is when the peak bloom occurs in southern cities like Fukuoka and Kumamoto, and along the main island in Tokyo, Kyoto, and Osaka.",
        seasons: [
          {
            season: "Late March to Mid-April (Sakura Season)",
            description:
              "Peak cherry blossom bloom across Tokyo, Kyoto, and Osaka, as well as southern cities like Fukuoka and Kumamoto.",
            months: [3, 4],
            tone: "best",
          },
        ],
        itinerarySummary: [
          "Day 1: Arrival Tokyo",
          "Day 2: Tokyo",
          "Day 3: Tokyo - Mount Fuji - Kawaguchiko",
          "Day 4: Kawaguchiko - Iyashi No Sato Nenba - Toyota - Kyoto",
          "Day 5: Kyoto",
          "Day 6: Kyoto - Nara - Osaka",
          "Day 7: Departure Osaka",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Arrival Tokyo",
            paragraphs: [
              "Upon arrival in Tokyo, complete the immigration and customs formalities before boarding a shared shuttle bus for your transfer to the hotel. After check-in, enjoy the rest of the day at your own pace, relaxing or exploring the nearby surroundings. Further information regarding the tour schedule and arrangements will be provided in the afternoon.",
            ],
            note: "Meals: Not Included",
          },
          {
            day: "Day 2",
            title: "Tokyo",
            paragraphs: [
              "Begin your day with an approximately five-hour guided sightseeing tour of Tokyo, exploring the city's famous landmarks, cultural attractions, and vibrant neighbourhoods.",
              "Our first stop will be Zojoji Temple, offering a beautiful photo opportunity with the iconic Tokyo Tower in the background. We will then proceed to Shibuya Crossing, one of the world's most famous and busiest pedestrian crossings, followed by a visit to Meiji Shrine, dedicated to Emperor Meiji and Empress Shoken.",
              "Continue along the elegant Omotesando Avenue before exploring the scenic surroundings of the Imperial Palace and its gardens. We will also stop near the magnificent Nijubashi Bridge, one of Tokyo's most recognizable landmarks.",
              "The tour continues through Akihabara, popularly known as Electric Town and famous for its anime, manga, and electronics culture. We will also pass by Kokugikan Sumo Arena, Japan's iconic venue for traditional sumo wrestling.",
              "Our sightseeing tour concludes in Asakusa, where we will visit the historic Sensoji Temple and explore Nakamise Street, known for its traditional shops and local souvenirs.",
              "Enjoy lunch at a local restaurant before returning to the hotel.",
              "At approximately 6:30 PM, meet your guide in the hotel lobby and head to the lively Shinjuku district by metro (tickets included). Discover its bustling streets, colourful atmosphere, and famous nightlife before enjoying dinner at a local restaurant (included). After dinner, return to the hotel by metro.",
            ],
            note: "Meals: Lunch and Dinner Included",
          },
          {
            day: "Day 3",
            title: "Tokyo - Mount Fuji - Kawaguchiko",
            paragraphs: [
              "We'll journey to the stunning Mount Fuji area, traveling through picturesque landscapes along the way.",
              "Our first stop will be the Arakurayama Sengen Park, home to beautiful pagodas and offering the most iconic views of Mount Fuji. From here, we'll continue to Kawaguchiko, a charming town surrounded by mountains, vibrant flowers, and its namesake lake. Upon arrival, we'll visit the Fuji Sengen Shrine, a serene site nestled among towering trees, which marks the traditional starting point for pilgrimages up Mount Fuji.",
              "The tour will also include a delightful boat ride on Lake Kawaguchiko, where you can soak in the area's tranquil beauty. After, we'll ascend Mount Fuji via the scenic road to the Fifth Station, at 2,305 meters, surrounded by breathtaking forests and vistas.",
              "Note: In winter, the ascent to Mount Fuji may be closed due to snow or adverse weather conditions. During this season, we will go as far as permitted.",
              "We'll return to Kawaguchiko, with time to enjoy a leisurely stroll along the lake. Tonight, we'll stay in a ryokan, a traditional Japanese inn, where you can relax in the onsen (public bath).",
            ],
            note: "Note: At the planned ryokan, some rooms feature traditional Japanese-style tatami mats, while others are Western-style. Occasionally, accommodation may be arranged in a Western-style hotel.",
          },
          {
            day: "Day 4",
            title: "Kawaguchiko - Iyashi No Sato Nenba - Toyota - Kyoto",
            paragraphs: [
              "After breakfast, set off on a scenic drive along the beautiful lakeside routes, enjoying the picturesque landscapes as we make our way to Iyashi no Sato Nenba. This charming traditional village was destroyed by a typhoon in 1966 and later reconstructed as an open-air museum. Today, its beautifully preserved traditional houses feature local handicraft shops, restaurants, and cultural exhibitions, providing visitors with an insight into Japan's heritage and traditional lifestyle.",
              "Our journey continues to the spectacular Shiraito Falls, one of Japan's most beautiful natural attractions. Admire the stunning waterfall as its crystal-clear waters cascade gracefully from a height of approximately 20 metres.",
              "Next, proceed to Nagoya for a visit to the famous Toyota Museum (entrance included), where you can explore Japan's remarkable automotive history, technological developments, and innovations in the automobile industry.",
              "Following the visit, continue your journey to Kyoto, where you will check in to your hotel for an overnight stay.",
            ],
          },
          {
            day: "Day 5",
            title: "Kyoto",
            paragraphs: [
              "We'll spend the entire day exploring Kyoto, Japan's capital from 794 to 1868 and home to the Imperial Court. Remarkably, Kyoto was the only major Japanese city spared from bombing during World War II, allowing it to retain its rich artistic heritage. Notably, the Kyoto Protocol, aimed at limiting greenhouse gas emissions, was signed here in 1997.",
              "We'll include a visit to Kyoto's most iconic landmarks. Our tour will begin in Arashiyama, where we'll admire the Togetsukyo Bridge, or \"Bridge over the Moon.\" This spot offers a breathtaking panorama of the surrounding landscape.",
              "We'll then visit the Tenryuji Temple, one of Kyoto's \"five great Zen temples\" and a UNESCO World Heritage Site, followed by a serene walk through its mystical bamboo forest.",
              "Next, we'll explore the magnificent Fushimi Inari Shrine; the Imperial Palace; and the Kinkakuji Temple, also known as the \"Golden Pavilion,\" surrounded by its spectacular gardens. (The order of the visits may vary.)",
              "After the tour, you can enjoy some time to stroll through Gion, Kyoto's vibrant traditional district, known for its lively atmosphere and geishas.",
            ],
          },
          {
            day: "Day 6",
            title: "Kyoto - Nara - Osaka",
            paragraphs: [
              "We'll depart for Nara to visit Todaiji, a magnificent Buddhist temple built in 752, home to a giant Buddha statue.",
              "Afterward, we'll visit the Horyu-ji Buddhist Temple, a UNESCO World Heritage Site that encompasses a seminary, monasteries, and temples.",
              "Our journey will then take us to Osaka, where we'll arrive in the evening. Accommodation will be in this vibrant and modern city, known as Japan's second-largest urban area. Later, we'll visit Dotonbori, a lively and colorful district renowned for its bustling nightlife.",
            ],
          },
          {
            day: "Day 7",
            title: "Departure Osaka",
            paragraphs: [
              "After breakfast, our journey will come to an end, leaving you with wonderful lasting memories.",
            ],
          },
        ],
        included: [
          "Accommodation",
          "Transfers",
          "Tours",
          "Admission Tickets",
        ],
        excluded: [
          "Package Exclusions",
          "Important Notes",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /*  3. AZERBAIJAN                                                           */
  /* ------------------------------------------------------------------------ */
  {
    slug: "azerbaijan",
    name: "Azerbaijan",
    city: "Baku",
    country: "Azerbaijan",
    tagline: "Flame Towers, Caspian Sea views and Caucasus mountain escapes.",
    heroImage: u("photo-1602485487042-e5e9b528c389", 2400),
    cardImage: u("photo-1571569050230-03f9294f3d8c", 600),
    startingPrice: "AED 1,450",
    durationRange: "4–6 Days",
    packages: [
      {
        id: "azerbaijan-01",
        label: "Package 01 · 4D / 3N",
        title: "Azerbaijan Vacation Package - 01",
        city: "Baku",
        duration: "4 Days - 3 Nights",
        price: "AED 1,450 /person",
        priceValue: 1450,
        overview: [
          "Discover the charm of Azerbaijan with our 03 Nights & 04 Days Azerbaijan Holiday Package from the UAE, perfect for travellers seeking a refreshing international escape within a short flying distance from Dubai. A fascinating destination where rich history, diverse culture, stunning natural landscapes, and modern attractions come together, Azerbaijan promises a memorable holiday experience.",
          "Explore the vibrant capital city of Baku, enjoy the picturesque mountain scenery of Gabala, and discover the fascinating natural wonders of the Absheron Peninsula. From historical landmarks and beautiful landscapes to modern architecture and local experiences, this getaway offers the perfect balance of exploration and relaxation.",
          "Whether travelling with family, as a couple, or on a solo adventure, Azerbaijan is an ideal destination for a short and memorable international holiday with Seven Sky Tourism.",
        ],
        bestTimeTitle: "Best Time to Visit Azerbaijan",
        bestTimeIntro:
          "Azerbaijan is a year-round destination, but the best time depends on your travel preference:",
        seasons: [
          {
            season: "Spring (April to June)",
            description: "Pleasant weather and blooming landscapes.",
            months: [4, 5, 6],
            tone: "good",
          },
          {
            season: "Summer (July to September)",
            description: "Great for city tours and mountain escapes.",
            months: [7, 8, 9],
            tone: "good",
          },
          {
            season: "Autumn (October to November)",
            description: "Ideal for scenic beauty and fewer crowds.",
            months: [10, 11],
            tone: "good",
          },
          {
            season: "Winter (December to February)",
            description: "Perfect for snow lovers visiting Gabala.",
            months: [12, 1, 2],
            tone: "good",
          },
        ],
        itinerarySummary: [
          "Day 1: Arrival in Baku",
          "Day 2: Baku City Tour",
          "Day 3: Gobustan & Absheron Peninsula Tour",
          "Day 4: Departure from Baku",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Arrival in Baku",
            paragraphs: [
              "Arrival to Baku, the vibrant capital of Azerbaijan! You will be met and greeted by our representative and transferred to your hotel — relax after your journey or take a short walk to get your first feel of the city.",
            ],
            note: "Overnight stay in Baku.",
          },
          {
            day: "Day 2",
            title: "Baku City Tour",
            paragraphs: [
              "After breakfast at the hotel, set out to explore the fascinating blend of history and modernity that defines Baku. Begin with a visit to the Old Town (Icherisheher), a UNESCO World Heritage Site, where you'll see the iconic Maiden Tower, the majestic Palace of the Shirvanshahs, and ancient caravanserais.",
              "Continue to Upland Park for breathtaking panoramic views of the city and the Caspian Sea. Stop for photos at the famous Flame Towers, one of Baku's most striking modern landmarks. Enjoy a leisurely walk along Baku Boulevard and experience the charm of Little Venice, a peaceful seaside escape. Visit the Azerbaijan Carpet Museum to learn about centuries-old carpet-weaving traditions and end the day with a photo stop at the architectural masterpiece, the Heydar Aliyev Center, designed by Zaha Hadid.",
              "Return to the hotel.",
            ],
            note: "Overnight stay in Baku.",
          },
          {
            day: "Day 3",
            title: "Gobustan & Absheron Peninsula Tour",
            paragraphs: [
              "After breakfast, embark on a full-day excursion to explore Azerbaijan's natural and cultural wonders. Visit the Gobustan National Reserve, famous for its ancient rock carvings (petroglyphs) and open-air museum. Continue to the nearby Mud Volcanoes, a rare and fascinating geological phenomenon.",
              "Later, visit the beautiful Bibi-Heybat Mosque, an important spiritual site overlooking the sea. Discover Azerbaijan's fire-worshipping heritage at Ateshgah (Fire Temple), followed by a visit to Yanardag, the legendary Burning Mountain, where natural flames have been burning for centuries.",
              "Return to Baku in the evening.",
            ],
            note: "Overnight stay in Baku.",
          },
          {
            day: "Day 4",
            title: "Departure from Baku",
            paragraphs: [
              "Check out from your hotel and transfer to the airport for your departure flight home.",
            ],
          },
        ],
        included: [
          "3 Nights' accommodation at 4* hotel with breakfast",
          "Tours and transfers as per itinerary",
          "Daily Breakfast",
          "Airport–Hotel–Airport Transfer",
        ],
        excluded: [
          "Return Flight Tickets, Any meals on the flight or Seat Allocation on flight",
          "Lunch & Dinner",
          "Tourism Tax / Local State Tax / City Taxes",
          "Visas",
          "Early check in or Late check out charges unless mentioned in the inclusions",
          "Tips for the guide and for the driver",
          "Entrance fees i.e., not mentioned in the inclusions",
          'Anything else which is not mentioned in the "Inclusion" section',
        ],
      },
      {
        id: "azerbaijan-02",
        label: "Package 02 · 6D / 5N",
        title: "Azerbaijan Vacation Package - 02",
        city: "Baku",
        duration: "6 Days - 5 Nights",
        price: "AED 2,700 /person",
        priceValue: 2700,
        overview: [
          "Discover the enchanting beauty of Azerbaijan, where Eastern traditions blend seamlessly with European charm. From the historic Old City of Baku and the famous Ateshgah Fire Temple to the majestic Caucasus Mountains and the peaceful shores of the Caspian Sea, Azerbaijan offers a perfect mix of history, culture, nature, and modern attractions.",
          "Seven Sky Travels brings you exciting 6-day Azerbaijan Tour Packages from the UAE, featuring comfortable hotel stays, guided sightseeing tours, and memorable local experiences for a smooth and unforgettable holiday.",
        ],
        bestTimeTitle: "Best Time to Visit Azerbaijan",
        bestTimeIntro:
          "Azerbaijan is a year-round destination, but the best time depends on your travel preference:",
        seasons: [
          {
            season: "Spring (April to June)",
            description: "Pleasant weather and blooming landscapes.",
            months: [4, 5, 6],
            tone: "good",
          },
          {
            season: "Summer (July to September)",
            description: "Great for city tours and mountain escapes.",
            months: [7, 8, 9],
            tone: "good",
          },
          {
            season: "Autumn (October to November)",
            description: "Ideal for scenic beauty and fewer crowds.",
            months: [10, 11],
            tone: "good",
          },
          {
            season: "Winter (December to February)",
            description: "Perfect for snow lovers visiting Gabala.",
            months: [12, 1, 2],
            tone: "good",
          },
        ],
        itinerarySummary: [
          "Day 1: Arrival in Baku",
          "Day 2: Baku City Tour",
          "Day 3: Baku – Shamakhi – Gabala – Sheki",
          "Day 4: Sheki – Baku",
          "Day 5: Gobustan & Absheron Peninsula Tour",
          "Day 6: Departure",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Arrival in Baku",
            paragraphs: [
              "Arrival at Heydar Aliyev International Airport. Meet & greet by our local representative and transfer to the hotel. Check in and enjoy leisure time to relax after your journey.",
            ],
            note: "Overnight stay in Baku.",
          },
          {
            day: "Day 2",
            title: "Baku City Tour",
            paragraphs: [
              "After completing breakfast at the hotel, proceed for a guided city tour of Baku, blending ancient heritage with modern charm:",
            ],
            bullets: [
              "Old City (Icherisheher) – Visit the historic Maiden Tower and Palace of the Shirvanshahs",
              "Walk through ancient caravanserais and cobbled streets",
              "Upland Park – Enjoy panoramic views of Baku Bay",
              "Flame Towers – Photo stop at Baku's iconic skyline landmark",
              "Baku Boulevard & Little Venice – Leisure walk along the Caspian Sea",
              "Azerbaijan Carpet Museum – Discover traditional Azerbaijani craftsmanship",
              "Heydar Aliyev Center – Photo stop at the famous architectural masterpiece by Zaha Hadid",
            ],
            note: "Return to the hotel. Overnight stay in Baku.",
          },
          {
            day: "Day 3",
            title: "Baku – Shamakhi – Gabala – Sheki",
            paragraphs: [
              "After breakfast, early departure towards Sheki with scenic stops along the way:",
            ],
            bullets: [
              "Shamakhi – Former capital of the Shirvanshah State",
              "Visit Juma Mosque, one of the oldest mosques in the Caucasus",
              "Seven Beauties Waterfall – A beautiful natural site with cascading waterfalls",
              "Nohur Lake – Relax by the tranquil mountain lake",
              "Tufandagh Mountain Resort – Enjoy breathtaking mountain views and photo opportunities",
            ],
            note: "Continue journey to Sheki. Check in to the hotel. Overnight stay in Sheki.",
          },
          {
            day: "Day 4",
            title: "Sheki – Baku",
            paragraphs: [
              "After breakfast, check out from the hotel. Start our Sheki city tour:",
            ],
            bullets: [
              "Sheki Khan's Palace (Photo stop) – A stunning example of Azerbaijani architecture",
              "Sheki Caravanserai – A historic Silk Road travelers' inn",
              "Silk Shop – Learn about traditional silk production",
              "Halva Shop – Taste Sheki's famous local sweets",
            ],
            note: "After sightseeing, return to Baku. Overnight stay in Baku.",
          },
          {
            day: "Day 5",
            title: "Gobustan & Absheron Peninsula Tour",
            paragraphs: [
              "After breakfast from the hotel, enjoy a full-day excursion covering Azerbaijan's natural and cultural highlights:",
            ],
            bullets: [
              "Gobustan National Reserve – Explore ancient rock carvings and museum",
              "Mud Volcanoes – Witness rare natural formations",
              "Bibi-Heybat Mosque – A beautifully restored religious landmark",
              "Ateshgah Fire Temple – Historic Zoroastrian worship site",
              "Yanardag (Burning Mountain) – Experience the eternal natural flame",
            ],
            note: "Return to Baku. Overnight stay in Baku.",
          },
          {
            day: "Day 6",
            title: "Departure",
            paragraphs: [
              "After breakfast at the hotel, check out and transfer to the airport according to your flight schedule.",
            ],
          },
        ],
        included: [
          "5 Nights' accommodation at 4* hotel with breakfast",
          "Tours and transfers as per itinerary",
          "Daily Breakfast",
          "Airport–Hotel–Airport Transfer",
        ],
        excluded: [
          "Return Flight Tickets, Any meals on the flight or Seat Allocation on flight",
          "Lunch & Dinner",
          "Tourism Tax / Local State Tax / City Taxes",
          "Visas",
          "Early check in or Late check out charges unless mentioned in the inclusions",
          "Tips for the guide and for the driver",
          "Entrance fees i.e., not mentioned in the inclusions",
          'Anything else which is not mentioned in the "Inclusion" section',
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /*  4. KAZAKHSTAN                                                           */
  /* ------------------------------------------------------------------------ */
  {
    slug: "kazakhstan",
    name: "Kazakhstan",
    city: "Almaty",
    country: "Kazakhstan",
    tagline: "Tien Shan peaks, turquoise alpine lakes and Shymbulak slopes.",
    heroImage: u("photo-1659651117607-d2b397cf100f", 2400),
    cardImage: u("photo-1572940734104-684309ed7ac9", 600),
    startingPrice: "AED 1,999",
    durationRange: "4–5 Days",
    packages: [
      {
        id: "kazakhstan-01",
        label: "Package 01 · 4D / 3N",
        title: "Kazakhstan Travel Package - 01",
        city: "Almaty",
        duration: "4 Days - 3 Nights",
        price: "AED 1,999 /person",
        priceValue: 1999,
        overview: [
          "Experience the captivating beauty of Kazakhstan with our specially designed 04 Days Kazakhstan Tour Package from the UAE. From the vibrant city life of Almaty to the breathtaking landscapes of the Tien Shan Mountains, this journey offers the perfect combination of cultural exploration, natural beauty, and exciting adventures.",
          "Explore the city's historical landmarks, including the magnificent Ascension Cathedral and fascinating museums of the Academy of Sciences. Immerse yourself in the local culture, discover traditional Kazakh cuisine, and experience the warm hospitality that makes Kazakhstan a wonderful holiday destination.",
          "One of the major highlights of your journey is Shymbulak Ski Resort, nestled amidst the spectacular Tien Shan Mountains near Almaty. Famous for its stunning alpine views and exciting outdoor activities, Shymbulak offers something for every traveller. During winter, enjoy thrilling skiing and snowboarding experiences across beautifully maintained slopes, suitable for beginners and experienced adventure seekers alike. In summer, the resort transforms into a scenic mountain escape, perfect for hiking, cycling, and enjoying the refreshing alpine atmosphere.",
          "Our Kazakhstan Tour Package from the UAE includes comfortable hotel accommodation, daily buffet breakfast, airport transfers, and other essential travel arrangements to ensure a convenient and enjoyable holiday.",
          "Discover the charm of Kazakhstan with Seven Sky Travels and create unforgettable memories in just four days!",
        ],
        bestTimeTitle: "Best Time to Visit Kazakhstan",
        bestTimeIntro:
          "Kazakhstan offers a wonderful travel experience throughout the year, with each season bringing its own unique charm. However, May to September is generally considered the best period to explore the country's vibrant cities, breathtaking mountain scenery, and beautiful natural attractions. Depending on whether you prefer summer adventures, colourful autumn landscapes, or snowy winter experiences, Kazakhstan has something special for every traveller.",
        seasonsHeading: "Explore Kazakhstan in Every Season",
        seasons: [
          {
            season: "May to September – Summer Season",
            description:
              "Enjoy pleasant weather, sunny days, and longer daylight hours. This is the perfect time to explore Almaty and Astana, discover beautiful mountain lakes, visit scenic valleys, and enjoy outdoor activities and sightseeing.",
            months: [5, 6, 7, 8, 9],
            tone: "best",
          },
          {
            season: "October to November – Autumn Season",
            description:
              "Experience Kazakhstan's landscapes transformed by beautiful shades of golden yellow, orange, and red. With fewer tourists and cooler temperatures, this season is ideal for peaceful sightseeing, nature exploration, and photography.",
            months: [10, 11],
            tone: "good",
          },
          {
            season: "December to March – Winter Season",
            description:
              "Discover Kazakhstan's magical snowy landscapes and exciting winter adventures. Enjoy skiing, snowboarding, and other snow activities at Shymbulak Ski Resort near Almaty, while experiencing the charm of snow-covered cities and mountains.",
            months: [12, 1, 2, 3],
            tone: "good",
          },
          {
            season: "April – Spring Season",
            description:
              "Welcome the beauty of spring as nature comes alive with blooming flowers and fresh greenery. The gradually warming weather makes it a lovely time for nature walks, scenic excursions, and exploring the country's cultural attractions.",
            months: [4],
            tone: "good",
          },
        ],
        itinerarySummary: [
          "Day 1: Arrival in Almaty",
          "Day 2: Shymbulak Ski Resort",
          "Day 3: Panfilov Park, Zenkov Cathedral & Kok Tobe",
          "Day 4: Departure",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Arrival in Almaty",
            paragraphs: [
              "Upon arrival at Almaty International Airport, you will be greeted and transferred to your hotel for check-in. Take the rest of the day to relax after your journey or enjoy a leisurely walk around the city to get your first feel of Kazakhstan's cultural capital.",
            ],
            note: "Overnight stay in Almaty.",
          },
          {
            day: "Day 2",
            title: "Shymbulak Ski Resort",
            paragraphs: [
              "After breakfast, proceed to the spectacular Shymbulak Ski Resort, nestled in the majestic Tian Shan Mountains at an altitude of approximately 3,200 metres. Enjoy an unforgettable cable car journey offering panoramic views of snow-covered peaks and breathtaking mountain landscapes. Upon reaching the resort, spend your time enjoying optional activities such as skiing and snowboarding, or simply admire the serene surroundings and fresh mountain air. Later, return to Almaty in the evening.",
            ],
            note: "Overnight stay in Almaty.",
          },
          {
            day: "Day 3",
            title: "Panfilov Park, Zenkov Cathedral & Kok Tobe",
            paragraphs: [
              "After breakfast, visit Panfilov Park and admire the beautiful wooden architecture of the famous Zenkov Cathedral. Later, enjoy a scenic cable car ride to Kok Tobe Hill, offering stunning panoramic views of Almaty and its surrounding mountains. Explore the hilltop attractions and enjoy some leisure time before returning to the hotel.",
            ],
            note: "Overnight stay in Almaty.",
          },
          {
            day: "Day 4",
            title: "Departure",
            paragraphs: [
              "After breakfast, check out from the hotel and transfer to the airport for your onward journey, taking home wonderful memories of Almaty.",
            ],
          },
        ],
        included: [
          "3 Nights Hotel Accommodation in Almaty (4★ Category)",
          "Tours and transfers as per itinerary",
          "Daily Breakfast",
          "Airport–Hotel–Airport Transfer",
          "Shymbulak Ski Resort Visit",
          "Panfilov Park & Zenkov Cathedral Walking Tour",
          "Kok Tobe Hill Cable Car Tour with Scenic City View",
        ],
        excluded: [
          "Return Flight Tickets, Any meals on the flight or Seat Allocation on flight",
          "Lunch & Dinner",
          "Tourism Tax / Local State Tax / City Taxes",
          "Kazakhstan Visa Fees (if applicable)",
          "Early check in or Late check out charges unless mentioned in the inclusions",
          "Optional Activities at Shymbulak",
          "Tips for the guide and for the driver",
          "Entrance fees i.e., not mentioned in the inclusions",
          'Anything else which is not mentioned in the "Inclusion" section',
        ],
      },
      {
        id: "kazakhstan-02",
        label: "Package 02 · 5D / 4N",
        title: "Kazakhstan Tour Package - 02",
        city: "Almaty",
        duration: "5 Days - 4 Nights",
        price: "AED 2,499 /person",
        priceValue: 2499,
        overview: [
          "Experience the captivating beauty of Kazakhstan with our specially designed 05 Days Kazakhstan Tour Package from the UAE. From the vibrant city life of Almaty to the breathtaking landscapes of the Tien Shan Mountains, this journey offers the perfect combination of cultural exploration, natural beauty, and exciting adventures.",
          "Explore the city's historical landmarks, including the magnificent Ascension Cathedral and fascinating museums of the Academy of Sciences. Immerse yourself in the local culture, discover traditional Kazakh cuisine, and experience the warm hospitality that makes Kazakhstan a wonderful holiday destination.",
          "One of the major highlights of your journey is Shymbulak Ski Resort, nestled amidst the spectacular Tien Shan Mountains near Almaty. Famous for its stunning alpine views and exciting outdoor activities, Shymbulak offers something for every traveller. During winter, enjoy thrilling skiing and snowboarding experiences across beautifully maintained slopes, suitable for beginners and experienced adventure seekers alike. In summer, the resort transforms into a scenic mountain escape, perfect for hiking, cycling, and enjoying the refreshing alpine atmosphere.",
          "Our Kazakhstan Tour Package from the UAE includes comfortable hotel accommodation, daily buffet breakfast, airport transfers, and other essential travel arrangements to ensure a convenient and enjoyable holiday.",
          "Discover the charm of Kazakhstan with Seven Sky Travels and create unforgettable memories!",
        ],
        bestTimeTitle: "Best Time to Visit Kazakhstan",
        bestTimeIntro:
          "Kazakhstan offers a wonderful travel experience throughout the year, with each season bringing its own unique charm. However, May to September is generally considered the best period to explore the country's vibrant cities, breathtaking mountain scenery, and beautiful natural attractions. Depending on whether you prefer summer adventures, colourful autumn landscapes, or snowy winter experiences, Kazakhstan has something special for every traveller.",
        seasonsHeading: "Explore Kazakhstan in Every Season",
        seasons: [
          {
            season: "May to September – Summer Season",
            description:
              "Enjoy pleasant weather, sunny days, and longer daylight hours. This is the perfect time to explore Almaty and Astana, discover beautiful mountain lakes, visit scenic valleys, and enjoy outdoor activities and sightseeing.",
            months: [5, 6, 7, 8, 9],
            tone: "best",
          },
          {
            season: "October to November – Autumn Season",
            description:
              "Experience Kazakhstan's landscapes transformed by beautiful shades of golden yellow, orange, and red. With fewer tourists and cooler temperatures, this season is ideal for peaceful sightseeing, nature exploration, and photography.",
            months: [10, 11],
            tone: "good",
          },
          {
            season: "December to March – Winter Season",
            description:
              "Discover Kazakhstan's magical snowy landscapes and exciting winter adventures. Enjoy skiing, snowboarding, and other snow activities at Shymbulak Ski Resort near Almaty, while experiencing the charm of snow-covered cities and mountains.",
            months: [12, 1, 2, 3],
            tone: "good",
          },
          {
            season: "April – Spring Season",
            description:
              "Welcome the beauty of spring as nature comes alive with blooming flowers and fresh greenery. The gradually warming weather makes it a lovely time for nature walks, scenic excursions, and exploring the country's cultural attractions.",
            months: [4],
            tone: "good",
          },
        ],
        itinerarySummary: [
          "Day 1: Arrival in Almaty",
          "Day 2: Issyk Lake & Alma-Arasan",
          "Day 3: Panfilov Park, Zenkov Cathedral & Kok Tobe",
          "Day 4: Shymbulak & Local Shopping",
          "Day 5: Departure",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Arrival in Almaty",
            paragraphs: [
              "Arrive in Almaty and transfer to your hotel. Take the rest of the day to relax after your journey or enjoy a leisurely walk around the city to get your first feel of Kazakhstan's cultural capital.",
            ],
            note: "Overnight stay in Almaty.",
          },
          {
            day: "Day 2",
            title: "Issyk Lake & Alma-Arasan",
            paragraphs: [
              "After breakfast, enjoy a scenic trip to Issyk Lake, renowned for its beautiful turquoise waters and breathtaking mountain views. Spend some time exploring the surroundings and capturing memorable photographs. Later, visit Alma-Arasan Gorge, a peaceful natural escape surrounded by lush forests and mountain scenery. Enjoy the fresh air and relaxing atmosphere before returning to Almaty.",
            ],
            note: "Overnight stay in Almaty.",
          },
          {
            day: "Day 3",
            title: "Panfilov Park, Zenkov Cathedral & Kok Tobe",
            paragraphs: [
              "Begin your day by exploring Panfilov Park, a beautiful and peaceful landmark in the heart of Almaty. Take a stroll through its lush green surroundings and visit the magnificent Zenkov Cathedral, renowned for its striking architecture and vibrant wooden design.",
              "Later, enjoy a scenic cable car ride to Kok Tobe Hill, one of Almaty's most popular viewpoints. Discover the charming souvenir shops, unwind at the hilltop cafés, and take in breathtaking panoramic views of the city and surrounding mountains. As the sun sets, admire the sparkling city skyline before heading back to your hotel.",
            ],
            note: "Overnight stay in Almaty.",
          },
          {
            day: "Day 4",
            title: "Shymbulak & Local Shopping",
            paragraphs: [
              "After breakfast, proceed to Shymbulak Ski Resort, one of Almaty's most popular mountain attractions, nestled amidst the spectacular Tian Shan range. Enjoy an exciting cable car journey offering stunning views of snow-covered mountains and breathtaking alpine scenery. Spend some leisure time capturing beautiful photographs and enjoying the refreshing mountain atmosphere.",
              "Later, return to the city to explore the lively Green Bazaar, where you can shop for local dry fruits, spices, souvenirs, and traditional items. End your day with a sweet visit to the famous Rakhat Chocolate Shop, a must-stop for chocolate lovers.",
            ],
            note: "Overnight stay in Almaty.",
          },
          {
            day: "Day 5",
            title: "Departure",
            paragraphs: [
              "After breakfast, check out from the hotel. Transfer to the airport with wonderful memories of your Almaty journey, scenic landscapes, and cultural experiences.",
            ],
          },
        ],
        included: [
          "4 Nights Hotel Accommodation in Almaty (4★ Category)",
          "Tours and transfers as per itinerary",
          "Daily Breakfast",
          "Airport–Hotel–Airport Transfer",
          "Shymbulak Ski Resort Visit",
          "Panfilov Park & Zenkov Cathedral Walking Tour",
          "Kok Tobe Hill Cable Car Tour with Scenic City View",
        ],
        excluded: [
          "Return Flight Tickets, Any meals on the flight or Seat Allocation on flight",
          "Lunch & Dinner",
          "Tourism Tax / Local State Tax / City Taxes",
          "Kazakhstan Visa Fees (if applicable)",
          "Early check in or Late check out charges unless mentioned in the inclusions",
          "Optional Activities at Shymbulak",
          "Tips for the guide and for the driver",
          "Entrance fees i.e., not mentioned in the inclusions",
          'Anything else which is not mentioned in the "Inclusion" section',
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /*  5. KENYA                                                                */
  /* ------------------------------------------------------------------------ */
  {
    slug: "kenya",
    name: "Kenya",
    city: "Nairobi",
    country: "Kenya",
    tagline: "Big Five safaris, Masai Mara plains and Great Rift Valley views.",
    heroImage: u("photo-1516426122078-c23e76319801", 2400),
    cardImage: u("photo-1549366021-9f761d450615", 600),
    startingPrice: "AED 4,199",
    durationRange: "5–7 Days",
    packages: [
      {
        id: "kenya-01",
        label: "Package 01 · 5D / 4N",
        title: "Kenya Tour Packages",
        city: "Nairobi",
        duration: "5 Days - 4 Nights",
        price: "AED 4,199 /person",
        priceValue: 4199,
        overview: [
          "Experience the thrill of an unforgettable Kenyan safari with Seven Sky Travels, featuring four nights of comfortable accommodation and exciting wildlife adventures aboard a 4×4 Safari Land Cruiser, accompanied by an experienced English-speaking professional guide.",
          "Your journey begins with a scenic stop at the breathtaking Great Rift Valley Viewpoint, offering spectacular panoramic views and wonderful photo opportunities. Continue to the world-famous Masai Mara National Reserve, where three incredible days await amidst Kenya's magnificent wilderness.",
          "Enjoy full-board meals, two exciting full-day game drives, and a memorable evening safari as you explore the vast savannah in search of Africa's extraordinary wildlife. Witness the beauty of elephants, rhinos, lions, leopards, and other fascinating animals in their natural habitat. Early morning game drives offer an exceptional opportunity to experience the wilderness as it comes alive at sunrise.",
        ],
        bestTimeTitle: "Best Time to Visit Kenya",
        bestTimeIntro:
          "The best time to book Kenya tour packages from Dubai is between June and October, when the weather is dry and ideal for wildlife safaris and outdoor adventures. Kenya is a year-round destination, but the best time to visit depends on the type of travel experience you prefer.",
        seasons: [
          {
            season: "June to October – Dry Season (Best Time)",
            description:
              "This is the most popular time to visit Kenya with pleasant weather and excellent wildlife viewing. It's also the best time to witness the Great Migration in the Maasai Mara.",
            months: [6, 7, 8, 9, 10],
            tone: "best",
          },
          {
            season: "January to February – Short Dry Season",
            description:
              "Another great time for safaris, with warm temperatures and clear skies. Wildlife is easier to spot as animals gather around water sources.",
            months: [1, 2],
            tone: "good",
          },
          {
            season: "March to May – Long Rainy Season",
            description:
              "These months experience heavy rainfall, making some roads difficult to access. However, landscapes are lush and green, and it's a good time for budget travellers.",
            months: [3, 4, 5],
            tone: "low",
          },
          {
            season: "November to December – Short Rainy Season",
            description:
              "Rainfall is lighter compared to the long rains, and travel is still possible. It's less crowded and offers good value for money.",
            months: [11, 12],
            tone: "low",
          },
        ],
        itinerarySummary: [
          "Day 01: Arrival Nairobi",
          "Day 02: Nairobi to Masai Mara National Reserve – Big Five Game Drive",
          "Day 03: Full Day Masai Mara Game Drive",
          "Day 04: Full Day Masai Mara Game Drive",
          "Day 05: Nairobi Departure",
        ],
        expandedItinerary: [
          {
            day: "Day 01",
            title: "Arrival Nairobi",
            paragraphs: [
              "Upon arrival at Jomo Kenyatta International Airport, you will be greeted by our representative and comfortably transferred to your hotel in Nairobi. Complete the check-in formalities and take some time to relax after your journey. You may also explore the city at your own pace or simply enjoy a peaceful evening at the hotel.",
            ],
          },
          {
            day: "Day 02",
            title: "Nairobi to Masai Mara National Reserve – Big Five Game Drive",
            paragraphs: [
              "After breakfast, begin your journey from Nairobi towards the magnificent Masai Mara National Reserve, travelling through the breathtaking landscapes of the Great Rift Valley. Enjoy the scenic surroundings along the way before arriving at your safari lodge in time for lunch.",
              "Later, head out for your first thrilling game drive across the vast African plains, offering an opportunity to spot the famous Big Five – lion, leopard, elephant, buffalo, and rhino – in their natural habitat.",
            ],
          },
          {
            day: "Day 03",
            title: "Full Day Masai Mara Game Drive",
            paragraphs: [
              "Spend a full day exploring the vast savannahs of the Masai Mara. Enjoy morning and afternoon game drives, spotting big cats, grazing herds, and extraordinary birdlife. A packed picnic lunch allows you to stay out longer, maximizing wildlife sightings.",
            ],
            note: "Dinner and overnight at the lodge.",
          },
          {
            day: "Day 04",
            title: "Full Day Masai Mara Game Drive",
            paragraphs: [
              "Enjoy another exciting day exploring the incredible wilderness of the Masai Mara National Reserve. Venture into different sections of the reserve in search of fascinating wildlife, follow the trails of predators, and discover the region's rich diversity of animals and birdlife. Depending on the day's conditions, you may also explore the famous Mara River or other popular wildlife viewing locations.",
            ],
          },
          {
            day: "Day 05",
            title: "Nairobi Departure",
            paragraphs: [
              "After breakfast, check out and enjoy a relaxed drive back to Nairobi. Upon arrival, transfer to your preferred drop-off point—hotel or airport—for your onward journey, marking the end of your memorable Kenyan safari.",
            ],
          },
        ],
        included: [
          "4 Nights' Accommodation",
          "4×4 Safari Land Cruiser Transport",
          "Meals at Masai Mara (Breakfast, Lunch & Dinner)",
          "Great Rift Valley Observation Point",
          "03 Days at Masai Mara National Reserve",
          "Game Drives (2 Full Day & 1 Evening)",
          "Professional English-Speaking Driver Guide",
          "Park Entrance Fees",
        ],
        excluded: [
          "Return Airfare",
          "Personal Expenses",
          "Tips & Portage",
          "Extra Tours / Activities",
          "City Taxes & Guide Tips",
          "Visa",
        ],
      },
      {
        id: "kenya-02",
        label: "Package 02 · 7D / 6N",
        title: "Kenya Travel Package - 02",
        city: "Nairobi",
        duration: "7 Days - 6 Nights",
        price: "AED 9,599 /person",
        priceValue: 9599,
        overview: [
          "Discover the wonders of East Africa with Seven Sky Travels' Kenya Tour Package from Dubai, thoughtfully designed for UAE travellers looking for an exciting combination of wildlife adventures, stunning natural scenery, and unforgettable cultural experiences. This 06 Nights / 07 Days journey takes you through some of Kenya's most spectacular destinations, offering an opportunity to experience the beauty of Africa up close.",
          "From the lively city atmosphere of Nairobi to the vast golden plains of the Masai Mara, the picturesque landscapes of Lake Nakuru, famous for its beautiful flamingos, and the peaceful surroundings of Lake Naivasha, this journey brings together Kenya's finest attractions for a truly memorable holiday.",
        ],
        highlightsTitle: "Why Kenya Tour Packages from Dubai Are Unique",
        highlights: [
          "Home to the famous Big Five – lion, elephant, leopard, rhino, and buffalo",
          "World-renowned Masai Mara National Reserve",
          "Scenic Great Rift Valley landscapes",
          "Rich cultural heritage of the Maasai tribe",
          "Unique combination of wildlife, lakes, and open savannah",
        ],
        bestTimeTitle: "Best Time to Visit Kenya",
        bestTimeIntro:
          "The best time to book Kenya tour packages from Dubai is between June and October, when the weather is dry and ideal for wildlife safaris and outdoor adventures. Kenya is a year-round destination, but the best time to visit depends on the type of travel experience you prefer.",
        seasons: [
          {
            season: "June to October – Dry Season (Best Time)",
            description:
              "This is the most popular time to visit Kenya with pleasant weather and excellent wildlife viewing. It's also the best time to witness the Great Migration in the Maasai Mara.",
            months: [6, 7, 8, 9, 10],
            tone: "best",
          },
          {
            season: "January to February – Short Dry Season",
            description:
              "Another great time for safaris, with warm temperatures and clear skies. Wildlife is easier to spot as animals gather around water sources.",
            months: [1, 2],
            tone: "good",
          },
          {
            season: "March to May – Long Rainy Season",
            description:
              "These months experience heavy rainfall, making some roads difficult to access. However, landscapes are lush and green, and it's a good time for budget travellers.",
            months: [3, 4, 5],
            tone: "low",
          },
          {
            season: "November to December – Short Rainy Season",
            description:
              "Rainfall is lighter compared to the long rains, and travel is still possible. It's less crowded and offers good value for money.",
            months: [11, 12],
            tone: "low",
          },
        ],
        itinerarySummary: [
          "Day 01: Arrival Nairobi",
          "Day 02: Lake Nakuru National Park",
          "Day 03: Morning Game Drive - Transfer Lake Naivasha",
          "Day 04: Masai Mara Transfers",
          "Day 05: Masai Mara Game Drive",
          "Day 06: Nairobi Transfer",
          "Day 07: Nairobi Departure",
        ],
        expandedItinerary: [
          {
            day: "Day 01",
            title: "Arrival Nairobi",
            paragraphs: [
              "Arrive at Jomo Kenyatta International Airport, the entry point to Nairobi. The friendly team will be waiting for you and will transfer you to the hotel. It is suggested to take this evening off and be ready for the fun that is to come.",
            ],
          },
          {
            day: "Day 02",
            title: "Lake Nakuru National Park",
            paragraphs: [
              "After breakfast, proceed for a full day tour to Lake Nakuru National Park, one of the gems of the Great Rift Valley. A game drive will provide an opportunity to see different wildlife such as flamingos, rhinos, giraffes, among others. Return back to hotel.",
            ],
          },
          {
            day: "Day 03",
            title: "Morning Game Drive - Transfer Lake Naivasha",
            paragraphs: [
              "Start your day with an exciting early morning game drive, offering another opportunity to witness Kenya's wildlife in its natural habitat. After the safari, proceed towards the beautiful Lake Naivasha, known for its peaceful surroundings and rich birdlife. Enjoy a relaxing boat ride across the lake, where you may spot hippos resting in the water and a variety of bird species along the shores. Take in the breathtaking scenery and unwind amidst the tranquil natural beauty of the lake.",
            ],
          },
          {
            day: "Day 04",
            title: "Masai Mara Transfers",
            paragraphs: [
              "Visit Masai Mara, the place of the big five and beautiful sceneries. Arrive in time for an afternoon game drive and then a night at the Olmoran Tented Camp.",
            ],
          },
          {
            day: "Day 05",
            title: "Masai Mara Game Drive",
            paragraphs: [
              "Spend another unforgettable day exploring the magnificent Masai Mara National Reserve, with plenty of opportunities to witness its incredible wildlife and stunning landscapes. Enjoy a full-day game drive through the vast savannah, spotting fascinating animals in their natural surroundings. Alternatively, you may combine your safari adventure with an afternoon visit to a traditional Maasai village to experience the local culture, traditions, and way of life.",
            ],
          },
          {
            day: "Day 06",
            title: "Nairobi Transfer",
            paragraphs: [
              "Enjoy your breakfast and final views of Masai Mara and the Great Rift Valley before we leave the camp. We'll drive back to Nairobi from here and arrive by evening. We'll spend an overnight in Nairobi after checking in at the hotel.",
            ],
          },
          {
            day: "Day 07",
            title: "Nairobi Departure",
            paragraphs: [
              "After breakfast proceed for a departure flight at the Jomo Kenyatta International Airport with memories of the beauty and wildlife of Kenya.",
            ],
          },
        ],
        included: [
          "2 Nights in Nairobi with Breakfast",
          "1 Night in Lake Nakuru National Park with All Meals",
          "1 Night in Lake Naivasha, Including All Meals",
          "2 Nights in Masai Mara National Reserve with All Meals",
          "Accommodation on a Full Board Basis While on the Safari",
          "Airport Transfers in Nairobi",
          "A Briefing at the Beginning of the Safari",
          "Game Drives in a 4×4 Safari Land Cruiser with English-Speaking Driver-Guide",
          "Tours and Programmed Events as Described in the Plan",
          "Charges for Parks in Nakuru and Mara",
          "Fees for the Boat Ride and Visiting Crescent Island",
          "One Liter of Water per Individual per Day in Safari Vehicle",
        ],
        excluded: [
          "Return Airfare",
          "Personal Expenses",
          "Tips & Portage",
          "Extra Tours / Activities",
          "City Taxes & Guide Tips",
          "Visa",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /*  6. BALI                                                                 */
  /* ------------------------------------------------------------------------ */
  {
    slug: "bali",
    name: "Bali",
    city: "Bali",
    country: "Indonesia",
    tagline: "Rice terraces, iconic temples, Nusa Penida and tropical calm.",
    heroImage: u("photo-1537996194471-e657df975ab4", 2400),
    cardImage: u("photo-1518548419970-58e3b4079ab2", 600),
    startingPrice: "AED 1,199",
    durationRange: "5–6 Days",
    packages: [
      {
        id: "bali-01",
        label: "Package 01 · 5D / 4N",
        title: "Bali Tour Packages",
        city: "Bali",
        duration: "5 Days - 4 Nights",
        price: "AED 1,199 /person",
        priceValue: 1199,
        overview: [
          "Explore the enchanting beauty of Bali with our exclusive Bali Tour Packages from Dubai, specially designed for travellers from the UAE. Popularly known as the Island of the Gods, Bali is a tropical paradise celebrated for its stunning beaches, breathtaking natural scenery, ancient temples, and vibrant cultural heritage. From picturesque rice terraces and traditional villages to luxurious resorts, private villas, and lively beach destinations, Bali offers the perfect setting for a memorable holiday.",
          "With our carefully curated Bali holiday packages from Dubai, discover the island's most captivating attractions, including the cultural charm of Ubud, the beautiful beaches of Seminyak, and iconic landmarks such as Tanah Lot and Uluwatu Temple. Experience scenic landscapes, local traditions, and authentic Balinese flavours while creating unforgettable memories. Whether you are planning a romantic escape, a family holiday, or an adventure-filled vacation, Bali promises a truly rewarding travel experience.",
        ],
        highlightsTitle: "Top Experiences Included in Bali Tour Packages",
        highlights: [
          "Explore Ubud's rice terraces, art markets, and monkey forest",
          "Visit iconic temples like Tanah Lot, Uluwatu, and Besakih Temple",
          "Enjoy water sports at Tanjung Benoa (jet ski, parasailing, banana boat)",
          "Relax on the beaches of Seminyak, Kuta, and Nusa Dua",
          "Take a full-day island trip to Nusa Penida",
          "Experience traditional Balinese spa and wellness treatments",
          "Watch the famous Kecak Fire Dance at sunset",
          "Indulge in authentic Indonesian and Balinese cuisine",
        ],
        bestTimeTitle: "Best Time to Visit Bali from UAE",
        bestTimeNote:
          "Bali is a year-round destination, making it perfect for both peak and off-season travel.",
        seasons: [
          {
            season: "April – October (Dry Season)",
            description:
              "Best for beaches, sightseeing, and outdoor activities.",
            months: [4, 5, 6, 7, 8, 9, 10],
            tone: "best",
          },
          {
            season: "November – March (Green Season)",
            description:
              "Ideal for lush landscapes, spa retreats, and budget travel deals.",
            months: [11, 12, 1, 2, 3],
            tone: "good",
          },
        ],
        itinerarySummary: [
          "Day 1 – Arrival in Bali",
          "Day 2 – Full-Day Kintamani Volcano Tour",
          "Day 3 – Nusa Penida Island (West Island Tour)",
          "Day 4 – Water Sport Activity & Uluwatu or Tanah Lot Temple Tour",
          "Day 5 – Departure",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Arrival in Bali",
            paragraphs: [
              "Upon arrival at the airport, meet our representative and enjoy a comfortable transfer to your hotel. Complete the check-in formalities and spend the rest of the day at leisure, relaxing after your journey.",
            ],
          },
          {
            day: "Day 2",
            title: "Full-Day Kintamani Volcano Tour",
            paragraphs: [
              "After breakfast, proceed for a full-day Kintamani Volcano Tour, exploring Bali's rich culture, traditional arts, and scenic landscapes. Begin with a visit to Batubulan Village to witness traditional Batik painting, followed by Mas Village, famous for its beautiful paintings and intricate wood carvings.",
              "Continue to a local coffee plantation, where you can discover different varieties of Indonesian coffee, including the famous Luwak Coffee. Learn about traditional coffee-making methods and enjoy a tasting session featuring a selection of local coffees.",
              "The highlight of the tour is the breathtaking panoramic view of Mount Batur and Lake Batur, followed by a delicious Indonesian buffet lunch at a local restaurant. Later, visit the beautiful Tegalalang Rice Terraces before exploring Ubud Handicraft Village, Ubud Royal Palace, and the nearby Ubud Market. Enjoy some free time to browse local shops and purchase traditional Balinese handicrafts and souvenirs.",
              "Return to your hotel after a memorable day of sightseeing.",
            ],
          },
          {
            day: "Day 3",
            title: "Nusa Penida Island (West Island Tour)",
            paragraphs: [
              "After breakfast, transfer to Sanur Beach to catch the public fast boat to Nusa Penida Island (including return ticket). The boat departs at 07:30 AM / 08:30 AM and arrives at Toyapakeh Pier in Nusa Penida around 09:30 AM.",
              "Start the tour with a visit to Angel Billabong, offering a majestic view as one of Nusa Penida's mysterious getaways as well as a magnificent natural infinity pool. Just a minute's walk from Angel Billabong, you'll reach Broken Beach (Pantai Pasih Uug) — a spectacular spot formed by the remains of a massive cave, and one of the best places to see in Nusa Penida.",
              "Drive to a local restaurant for Indonesian set lunch, then depart to Kelingking Beach Secret Point, probably the most photographed section of the island. The cliff view here resembles a dinosaur by the beach — simply stunning.",
              "Continue to Crystal Bay, known for its clear waters and rich marine life — a great place to snorkel or swim. (Please bring swimwear.) Finally, return to Buyuk Penida Pier to catch the fast boat back to Bali. Upon arrival at Sanur Beach, you'll be transferred back to your hotel.",
            ],
          },
          {
            day: "Day 4",
            title: "Water Sport Activity & Uluwatu or Tanah Lot Temple Tour",
            paragraphs: [
              "After breakfast, depart from your hotel at 09:00 AM for an exciting water sports experience at Tanjung Benoa Beach. Enjoy the following activities:",
            ],
            bullets: [
              "One round of Banana Boat Ride.",
              "Visit Turtle Island aboard a glass-bottom boat.",
              "Additional activities such as parasailing, jet skiing, flying fish, snorkelling, sea walking, diving, and sky tube are available at an extra cost, payable directly on-site.",
            ],
            note: "Later, proceed to a local restaurant to enjoy a delicious Indonesian lunch.\n\nOption 1 – Uluwatu Temple Tour: Visit the magnificent Uluwatu Temple, an ancient Hindu shrine dramatically situated on a cliff overlooking the Indian Ocean, approximately 100 metres above sea level. Admire the spectacular coastal views and crashing waves while exploring the temple surroundings, home to the famous sacred monkeys.\n\nOption 2 – Tanah Lot Temple Tour: Head to the iconic Tanah Lot Temple, beautifully positioned on a rocky formation surrounded by the ocean. Enjoy the stunning coastal scenery and witness a breathtaking sunset, weather permitting. Explore nearby shops offering traditional Balinese handicrafts and souvenirs before returning to your hotel.\n\nLunch included.",
          },
          {
            day: "Day 5",
            title: "Departure",
            paragraphs: [
              "After breakfast, enjoy free time until your departure transfer to the airport.",
            ],
          },
        ],
        included: [
          "4 Nights' Accommodation with Daily Breakfast in 4★ Hotel",
          "All Transfers and Sightseeing as per Itinerary",
          "Professional Driver/Guide",
          "Full Day Kintamani & Ubud Tour",
          "Full Day Nusa Penida Island Tour",
          "Water Sports Activity + Uluwatu or Tanah Lot Temple Tour",
        ],
        excluded: [
          "Return Airfare",
          "Any meals on the flight or in the above itinerary",
          "Seat Allocation on flight",
          "Visa Charges",
          "Early check in or late check out charges unless mentioned in the inclusions",
          "Check In to the hotel is always 1400/1500 hours & Check Out is always 1100/1200 Hours",
          "Tips for the guide and for the driver",
          "Govt. Service Tax / City taxes or Entrance fees i.e., not mentioned in the inclusions",
          "Expenses personal in nature like telephone calls, laundry, table drinks, liquor, tips, camera fees etc.",
          "Any increase in taxes or fuel, leading to increase in surface transportation & land arrangements, which may come into effect prior to departure",
          'Anything else which is not mentioned in the "Inclusion" section',
        ],
      },
      {
        id: "bali-02",
        label: "Package 02 · 6D / 5N",
        title: "Bali Trip Package - 02",
        city: "Bali",
        duration: "6 Days - 5 Nights",
        price: "AED 1,799 /person",
        priceValue: 1799,
        overview: [
          "Discover the magic of Bali with our 6 Days Bali Holiday Package from UAE, designed to offer a wonderful combination of sightseeing, adventure, culture, and relaxation. This exciting getaway takes you through Bali's most beautiful attractions, giving you plenty of opportunities to explore and enjoy the island at your own pace.",
          "During your six-day journey, experience Bali's magnificent temples, picturesque rice terraces, stunning beaches, and rich cultural heritage. Add more excitement to your holiday with an adventurous Ayung River White Water Rafting experience and an unforgettable full-day excursion to the spectacular island of Nusa Penida.",
          "The 6 Days Bali Tour Package from Dubai by Seven Sky Travels Always includes comfortable hotel accommodation, private transfers, guided sightseeing, and entrance fees, ensuring a comfortable, memorable, and hassle-free holiday experience.",
        ],
        highlightsTitle: "6 Days Bali Trip Itinerary Highlights",
        highlights: [
          "Arrival in Bali with airport transfer and leisure time",
          "Full-day Kintamani Volcano tour with scenic landscapes",
          "Nusa Penida island exploration with stunning coastal views",
          "Ayung River rafting adventure experience",
          "Visit Taman Ayun, Bedugul Highlands, and Tanah Lot Temple",
          "Departure with unforgettable Bali memories",
        ],
        bestTimeTitle: "Best Time to Visit Bali from UAE",
        bestTimeNote:
          "Bali is a year-round destination, making it perfect for both peak and off-season travel.",
        seasons: [
          {
            season: "April – October (Dry Season)",
            description:
              "Best for beaches, sightseeing, and outdoor activities.",
            months: [4, 5, 6, 7, 8, 9, 10],
            tone: "best",
          },
          {
            season: "November – March (Green Season)",
            description:
              "Ideal for lush landscapes, spa retreats, and budget travel deals.",
            months: [11, 12, 1, 2, 3],
            tone: "good",
          },
        ],
        itinerarySummary: [
          "Day 1 – Arrival in Bali",
          "Day 2 – Full-Day Kintamani Volcano Tour",
          "Day 3 – One-Day Trip to Nusa Penida Island (West Island Tour)",
          "Day 4 – Ayung River Rafting Adventure",
          "Day 5 – Taman Ayun, Bedugul Highlands & Tanah Lot Tour",
          "Day 6 – Departure",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Arrival in Bali",
            paragraphs: [
              "Pick up at the airport and transfer to your hotel. Check in and relax after your journey. Day at leisure.",
            ],
          },
          {
            day: "Day 2",
            title: "Full-Day Kintamani Volcano Tour",
            paragraphs: [
              "After breakfast, get ready for the tour.",
              "Begin a Full-Day Kintamani Volcano Tour, visiting traditional handmade Batik painting in Batubulan Village and painting and wood carving workshops at Mas Village.",
              "Continue to the highlands to visit a coffee plantation, where you'll learn about different kinds of coffee — including Luwak Coffee, the most famous coffee in Bali — as well as authentic Balinese coffee and its powder-making process. You'll also have the opportunity to taste various types of Indonesian coffee on-site.",
              "The highlight of the day is the panoramic view of Mount Batur and its sister Lake Batur. Enjoy an Indonesian buffet lunch at a local restaurant.",
              "On the way back, stop to admire the spectacular Tegalalang Rice Terraces. Visit Ubud Handicraft Village and the Ubud Royal Palace, located near the Ubud Market.",
              "Shopping stops are available during this tour, where you can buy Balinese handicrafts — perfect souvenirs or collector's items.",
            ],
          },
          {
            day: "Day 3",
            title: "One-Day Trip to Nusa Penida Island (West Island Tour)",
            paragraphs: [
              "After breakfast, proceed to Sanur Beach to board a public fast boat for a scenic journey to Nusa Penida Island. The boat is scheduled to depart at 07:30 AM / 08:30 AM, reaching Toyapakeh Pier at approximately 09:30 AM.",
              "Upon arrival, begin your island exploration with a visit to Angel's Billabong, a beautiful natural rock pool known for its stunning coastal scenery. Continue to Broken Beach (Pantai Pasih Uug), a remarkable natural attraction featuring a magnificent rock archway overlooking crystal-clear turquoise waters.",
              "Enjoy a delicious Indonesian set lunch at a local restaurant. Later, visit Kelingking Beach Secret Point, one of Nusa Penida's most iconic viewpoints, famous for its dramatic cliff formation resembling a giant dinosaur overlooking the ocean.",
              "The journey continues to Crystal Bay, a picturesque beach renowned for its clear waters and vibrant marine life. Spend some leisure time enjoying the beach, swimming, or trying optional snorkeling activities (swimwear is recommended).",
              "After completing the island tour, proceed to Buyuk Penida Pier to board the return fast boat to Bali. Upon arrival at Sanur Beach, enjoy a comfortable transfer back to your hotel.",
              "Explore the breathtaking beauty of Nusa Penida with Seven Sky Travels Always and make unforgettable memories during your Bali holiday.",
            ],
          },
          {
            day: "Day 4",
            title: "Ayung River Rafting Adventure",
            paragraphs: [
              "After breakfast, depart by private transfer to the Ayung River near Ubud Village — the most popular river for rafting activities. The drive takes around 1 hour 15 minutes.",
              "Arrive at the starting point, enjoy a welcome drink, and receive a safety briefing with equipment fitting.",
              "At 10:00 AM, begin your Rafting Adventure along the scenic river, passing cliffs, lush forests, and waterfalls. The rafting duration is approximately 2 hours 30 minutes.",
              "After the adventure, enjoy a shower followed by an Indonesian buffet lunch at the riverside restaurant.",
            ],
          },
          {
            day: "Day 5",
            title: "Taman Ayun, Bedugul Highlands & Tanah Lot Tour",
            paragraphs: [
              "After breakfast, begin your full-day sightseeing tour with a visit to Taman Ayun Royal Family Temple in Mengwi Village, followed by the scenic Bedugul Vegetable Plantation. Continue to Lake Beratan to explore the famous Ulun Danu Beratan Temple, beautifully located beside the lake.",
              "Enjoy an Indonesian lunch at a local restaurant before proceeding to Tanah Lot Temple, one of Bali's most iconic landmarks, famous for its stunning ocean views and unique rock formation. Weather permitting, enjoy a beautiful sunset view over the temple.",
            ],
          },
          {
            day: "Day 6",
            title: "Departure",
            paragraphs: [
              "After breakfast, enjoy free time for your own arrangements until your departure transfer to the airport.",
            ],
          },
        ],
        included: [
          "5 Nights' Accommodation with Daily Breakfast in 4★ Hotel",
          "All Transfers and Sightseeing as per Itinerary",
          "Professional Driver/Guide",
          "Full Day Kintamani",
          "Full Day Nusa Penida Island Tour",
          "Taman Ayun Temple Visit",
          "Bedugul Temple Visit",
          "Tanah Lot Temple Tour",
        ],
        excluded: [
          "Return Airfare",
          "Any meals on the flight or in the above itinerary",
          "Seat Allocation on flight",
          "Visa Charges",
          "Early check in or late check out charges unless mentioned in the inclusions",
          "Check In to the hotel is always 1400/1500 hours & Check Out is always 1100/1200 Hours",
          "Tips for the guide and for the driver",
          "Govt. Service Tax / City taxes or Entrance fees i.e., not mentioned in the inclusions",
          "Expenses personal in nature like telephone calls, laundry, table drinks, liquor, tips, camera fees etc.",
          "Any increase in taxes or fuel, leading to increase in surface transportation & land arrangements, which may come into effect prior to departure",
          'Anything else which is not mentioned in the "Inclusion" section',
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /*  7. THAILAND                                                             */
  /* ------------------------------------------------------------------------ */
  {
    slug: "thailand",
    name: "Thailand",
    city: "Bangkok · Krabi",
    country: "Thailand",
    tagline: "Vibrant temples, tropical islands, coral reefs and limestone cliffs.",
    heroImage: u("photo-1552465011-b4e21bf6e79a", 2400),
    cardImage: u("photo-1589394815804-964ed0be2eb5", 600),
    startingPrice: "AED 1,900",
    durationRange: "5–6 Days",
    packages: [
      {
        id: "thailand-01",
        label: "Bangkok - Pattaya · 6D / 5N",
        title: "Bangkok - Pattaya Combo Tour Package",
        city: "Bangkok",
        duration: "6 Days - 5 Nights",
        price: "AED 2,155 /person",
        priceValue: 2155,
        overview: [
          "Discover the best of Thailand with our exciting Bangkok – Pattaya holiday package from Dubai, specially designed for travellers from the UAE. Combining the energy of a modern metropolis with the beauty of a tropical beach destination, this getaway offers the perfect balance of sightseeing, cultural experiences, leisure, and entertainment.",
          "Explore Bangkok's magnificent temples, bustling shopping districts, and vibrant city attractions before heading to Pattaya, where beautiful beaches, scenic islands, and exciting activities await. Whether you are looking for cultural discoveries, relaxing moments, or fun-filled adventures, this twin-city holiday promises an unforgettable Thailand experience.",
        ],
        highlightsTitle: "Why Bangkok – Pattaya Tour Package from Dubai is Highly Preferred",
        highlights: [
          "Covers two top destinations in one itinerary",
          "Perfect mix of sightseeing, shopping, and beach relaxation",
          "Short travel duration from Dubai",
          "Ideal for couples, families, and group travellers",
          "Balanced itinerary with guided tours and free time",
        ],
        bestTimeTitle: "Best Time to Book Bangkok Pattaya Tour Package from Dubai",
        bestTimeIntro: "Planning your trip during the right season enhances your experience.",
        seasons: [
          {
            season: "November – March",
            description: "Pleasant weather, ideal for sightseeing and beach activities.",
            months: [11, 12, 1, 2, 3],
            tone: "best",
          },
          {
            season: "April – June",
            description: "Warm season, suitable for water activities and island tours.",
            months: [4, 5, 6],
            tone: "good",
          },
          {
            season: "July – October",
            description: "Occasional rain with fewer crowds and better deals.",
            months: [7, 8, 9, 10],
            tone: "low",
          },
        ],
        itinerarySummary: [
          "Day 01: Arrival in Bangkok – Transfer to Pattaya",
          "Day 02: Half-Day Coral Island Tour",
          "Day 03: Nong Nooch Tropical Garden",
          "Day 04: Transfer from Pattaya to Bangkok – City and Temple Tour",
          "Day 05: Full-Day Safari World and Marine Park",
          "Day 06: Departure from Bangkok",
        ],
        expandedItinerary: [
          {
            day: "Day 01",
            title: "Arrival in Bangkok – Transfer to Pattaya",
            paragraphs: [
              "Upon arrival at Bangkok International Airport, meet our local representative who will assist you with your transfer to Pattaya, a vibrant coastal city known for its beaches and entertainment. Check in to your hotel and relax after your journey. The rest of the day is free for you to unwind or explore Pattaya at your own pace.",
            ],
            note: "Overnight stay in Pattaya.",
          },
          {
            day: "Day 02",
            title: "Half-Day Coral Island Tour",
            paragraphs: [
              "After breakfast, get ready for an exciting excursion to Koh Larn (Coral Island), a beautiful tropical island situated off the coast of Pattaya. Enjoy a thrilling speedboat journey across the turquoise waters before arriving at this picturesque island. Spend the day relaxing on its pristine sandy beaches, taking a refreshing swim, or indulging in exciting water sports such as parasailing, jet skiing, and water skiing. Koh Larn offers a refreshing escape from the bustling city life and is renowned for its colorful coral reefs and tranquil surroundings. Snorkeling and deep-sea diving can also be arranged near the nearby islands of Koh Krok and Koh Sak.",
            ],
            note: "Overnight stay in Pattaya.",
          },
          {
            day: "Day 03",
            title: "Nong Nooch Tropical Garden",
            paragraphs: [
              "Today, visit the famous Nong Nooch Tropical Garden, one of Thailand's most renowned botanical gardens and cultural theme parks. Discover beautifully landscaped gardens featuring over 14 themed zones, including vibrant orchids, tropical palms, and topiary displays. Enjoy an entertaining Elephant Show, where these intelligent animals perform football, basketball, and painting tricks. Continue your cultural journey with captivating Thai dance performances, martial art demonstrations, and traditional ceremonies. Return to your hotel for a relaxed evening.",
            ],
            note: "Overnight stay in Pattaya.",
          },
          {
            day: "Day 04",
            title: "Transfer from Pattaya to Bangkok – City and Temple Tour",
            paragraphs: [
              "After breakfast, check out from your hotel and transfer to Bangkok, Thailand's vibrant capital, famous for its magnificent temples and lively city atmosphere. Upon arrival, enjoy a guided City and Temple Tour, including a visit to Wat Traimit (Temple of the Golden Buddha), home to the impressive 5.5-ton solid gold Buddha statue. Later, explore Gems Gallery, renowned for its exquisite Thai gemstones and jewellery collections. After the tour, proceed to your hotel for check-in.",
            ],
            note: "Overnight stay in Bangkok.",
          },
          {
            day: "Day 05",
            title: "Full-Day Safari World and Marine Park",
            paragraphs: [
              "After breakfast, enjoy a full-day excursion to Safari World and Marine Park, one of Bangkok's most popular attractions. Explore the Safari Park, where you can see giraffes, zebras, lions, and tigers up close during a thrilling drive through open landscapes inspired by Africa. Continue to the Marine Park, featuring entertaining live animal shows with dolphins, sea lions, and orangutans. Lunch and return transfers are included, ensuring a fun-filled day for families and children alike.",
            ],
            note: "Overnight stay in Bangkok.",
          },
          {
            day: "Day 06",
            title: "Departure from Bangkok",
            paragraphs: [
              "After breakfast, check out from your hotel. Depending on your flight schedule, you may have some free time for last-minute shopping at Pratunam Market, Platinum Fashion Mall, or MBK Center, some of Bangkok's most famous shopping destinations. Later, transfer to Bangkok International Airport to catch your return flight home, marking the end of your wonderful Thailand Tour Package with Seven Sky Travels.",
            ],
          },
        ],
        included: [
          "3 Nights Stay in Pattaya with Breakfast",
          "2 Nights Stay in Bangkok with Breakfast",
          "Half-Day Coral Island Tour",
          "Visit to Nong Nooch Tropical Garden with Cultural Show",
          "Bangkok City & Temple Tour",
          "Full-Day Safari World and Marine Park Tour",
          "Airport & Intercity Transfers",
        ],
        excluded: [
          "Return Flight Tickets Not Included",
          "Lunch & Dinner Excluded",
          "In-Flight Meals & Seat Allocation",
          "Visa Charges Not Included",
          "Early Check-In & Late Check-Out Charges",
          "Tips & Gratuities",
          "Other Personal Expenses",
        ],
      },
      {
        id: "thailand-02",
        label: "Phuket & Krabi · 5D / 4N",
        title: "Phuket and Krabi Tour Package",
        city: "Krabi",
        duration: "5 Days - 4 Nights",
        price: "AED 1,900 /person",
        priceValue: 1900,
        overview: [
          "Discover the beauty of Thailand with our exclusive Phuket and Krabi holiday packages from Dubai, specially designed for UAE travellers seeking the perfect tropical escape. This exciting twin-destination getaway brings together Phuket's lively beach atmosphere and Krabi's breathtaking natural landscapes, offering an ideal combination of leisure, adventure, and unforgettable experiences.",
          "From stunning beaches and exciting island excursions to crystal-clear waters and spectacular limestone formations, Phuket and Krabi promise a memorable holiday filled with diverse experiences. Whether travelling as a couple, with family, or planning a relaxing getaway, this journey offers the perfect opportunity to explore two of Thailand's most beautiful destinations in one seamless vacation.",
        ],
        highlightsTitle: "Why Phuket and Krabi Tour Packages from Dubai Are in High Demand",
        highlights: [
          "Direct and connecting flights available from Dubai",
          "Visa-on-arrival or easy entry process for UAE residents",
          "Perfect mix of nightlife, nature, and relaxation",
          "Wide range of hotels from budget to luxury beachfront resorts",
          "Ideal for short holidays, Eid breaks, and long vacations",
        ],
        bestTimeTitle: "Best Time to Visit Phuket and Krabi from Dubai",
        bestTimeIntro:
          "Phuket and Krabi have a tropical climate, making them suitable for travel throughout the year.",
        seasons: [
          {
            season: "November – March (Best Season)",
            description:
              "Pleasant weather, calm seas, and ideal conditions for beach activities and island tours. Highly recommended for UAE travellers.",
            months: [11, 12, 1, 2, 3],
            tone: "best",
          },
          {
            season: "April – May (Hot Season)",
            description:
              "Warmer temperatures with fewer crowds. Great for water sports and resort stays.",
            months: [4, 5],
            tone: "good",
          },
          {
            season: "June – October (Monsoon Season)",
            description:
              "Occasional rain showers with lush green landscapes and lower hotel prices. Ideal for budget-friendly travel and less crowded experiences.",
            months: [6, 7, 8, 9, 10],
            tone: "low",
          },
        ],
        itinerarySummary: [
          "Day 01: Arrival in Phuket – Siam Niramit Show",
          "Day 02: Full-Day Phi Phi Island Tour by Speedboat",
          "Day 03: Phuket to Krabi by Road – Half-Day Krabi City Tour",
          "Day 04: Seven Islands Tour with Sunset Dinner",
          "Day 05: Departure from Krabi",
        ],
        expandedItinerary: [
          {
            day: "Day 01",
            title: "Arrival in Phuket – Siam Niramit Show",
            paragraphs: [
              "Upon arrival in Phuket, transfer to your hotel and enjoy some time at leisure to relax. In the evening, experience the spectacular Siam Niramit Show, a grand cultural performance showcasing Thailand's rich history, traditions, and heritage through captivating music, dance, and stage presentations.",
            ],
            note: "Overnight stay in Phuket.",
          },
          {
            day: "Day 02",
            title: "Full-Day Phi Phi Island Tour by Speedboat",
            paragraphs: [
              "After breakfast, set off on an exciting full-day speedboat excursion to the beautiful Phi Phi Islands. Explore the breathtaking coastal scenery, towering limestone cliffs, crystal-clear waters, and picturesque beaches. Enjoy time for sightseeing, swimming, and relaxing amidst the island's natural beauty before heading back to Phuket.",
            ],
            note: "Overnight stay in Phuket.",
          },
          {
            day: "Day 03",
            title: "Phuket to Krabi by Road – Half-Day Krabi City Tour",
            paragraphs: [
              "After breakfast, check out from your hotel and proceed to Krabi by road, enjoying the scenic landscapes along the journey. Upon arrival, explore the city through a half-day sightseeing tour, visiting its popular attractions and local highlights. Later, transfer to your hotel for check-in and leisure time.",
            ],
            note: "Overnight stay in Krabi.",
          },
          {
            day: "Day 04",
            title: "Seven Islands Tour with Sunset Dinner",
            paragraphs: [
              "Enjoy an exciting Seven Islands excursion, discovering beautiful tropical islands, crystal-clear waters, and wonderful snorkeling locations. Take in the stunning coastal scenery and unwind amidst nature. As evening approaches, savour a delightful sunset dinner while enjoying breathtaking sea views.",
            ],
            note: "Overnight stay in Krabi.",
          },
          {
            day: "Day 05",
            title: "Departure from Krabi",
            paragraphs: [
              "After breakfast, check out from the hotel and transfer to Krabi Airport for your onward journey, carrying wonderful memories of your Phuket and Krabi escape.",
            ],
          },
        ],
        included: [
          "2 Nights Stay in Phuket (4★ Hotel with Breakfast)",
          "2 Nights Stay in Krabi (4★ Hotel with Breakfast)",
          "Phuket Airport to Hotel Transfer",
          "Phi Phi Island Tour by Shared Speedboat",
          "Phuket to Krabi Transfer (SIC)",
          "Krabi Seven Islands Tour with Sunset & Dinner",
          "Krabi Hotel to Airport Transfer",
        ],
        excluded: [
          "Return Flight Tickets Not Included",
          "Lunch & Dinner Excluded",
          "In-Flight Meals & Seat Selection",
          "Visa Charges Not Included",
          "Early Check-In & Late Check-Out Charges",
          "Tips & Gratuities",
          "Entrance Fees Not Mentioned",
          "Tourism & Local Taxes",
          "Other Personal Expenses",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /*  8. VIETNAM                                                              */
  /* ------------------------------------------------------------------------ */
  {
    slug: "vietnam",
    name: "Vietnam",
    city: "Hanoi",
    country: "Vietnam",
    tagline: "Ha Long Bay cruises, Golden Bridge, lantern-lit Hoi An and heritage.",
    heroImage: u("photo-1643029891412-92f9a81a8c16", 2400),
    cardImage: u("photo-1669819894338-53ab7afc6958", 600),
    startingPrice: "AED 3,199",
    durationRange: "8 Days - 7 Nights",
    packages: [
      {
        id: "vietnam-01",
        label: "8D / 7N Package",
        title: "Vietnam Travel Package",
        city: "Hanoi",
        duration: "8 Days - 7 Nights",
        price: "AED 3,199 /person",
        priceValue: 3199,
        overview: [
          "Experience the perfect blend of heritage, nature, and modern charm with our thoughtfully designed Vietnam tour package from Dubai, created for UAE travellers seeking a well-balanced international getaway. This 7 nights / 8 days journey takes you through Vietnam's most iconic destinations, offering a seamless mix of cultural discovery, scenic beauty, and coastal relaxation.",
          "From the historic streets of Hanoi to the breathtaking limestone landscapes of Ha Long Bay, and from the peaceful countryside of Ninh Binh to the vibrant coastal city of Da Nang, this itinerary showcases the very best of Vietnam in one complete travel experience.",
        ],
        highlightsTitle: "Why Choose Vietnam Tour Packages from Dubai",
        highlights: [
          "Short and convenient flight connections from Dubai",
          "Affordable travel with premium experiences",
          "Rich cultural heritage and historical landmarks",
          "Stunning natural landscapes and coastal beauty",
          "Ideal for couples, families, and group travellers",
        ],
        bestTimeTitle: "Best Time to Visit Vietnam from Dubai",
        bestTimeIntro: "Vietnam is a year-round destination, but the best time depends on regions.",
        seasons: [
          {
            season: "March – May & September – November",
            description: "Ideal weather for sightseeing and travel across regions.",
            months: [3, 4, 5, 9, 10, 11],
            tone: "best",
          },
          {
            season: "December – February",
            description: "Cooler temperatures, especially in northern Vietnam.",
            months: [12, 1, 2],
            tone: "good",
          },
          {
            season: "June – August",
            description: "Warmer months, suitable for coastal destinations.",
            months: [6, 7, 8],
            tone: "good",
          },
        ],
        itinerarySummary: [
          "Day 1 – Hanoi Arrival - Leisure Day",
          "Day 2 – Ninh Binh Day Trip (Trang An – Hoa Lu – Mua Cave)",
          "Day 3 – Hanoi – Ha Long Bay Day Cruise – Hanoi",
          "Day 4 – Hanoi Full Day City Tour",
          "Day 5 – Hanoi – Flight to Da Nang - Leisure Day",
          "Day 6 – Ba Na Hills – Golden Bridge – Fantasy Park",
          "Day 7 – Monkey Mountain – Marble Mountains – Coconut Forest – Hoi An Ancient Town",
          "Day 8 – Da Nang Departure",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Hanoi Arrival - Leisure Day",
            paragraphs: [
              "Welcome to Hanoi, the vibrant capital of Vietnam! Upon arrival, meet our representative and enjoy a comfortable transfer to your hotel for check-in. The remainder of the day is at leisure, giving you time to relax or explore the city independently.",
            ],
            note: "Overnight stay in Hanoi.",
          },
          {
            day: "Day 2",
            title: "Ninh Binh Day Trip (Trang An – Hoa Lu – Mua Cave)",
            paragraphs: [
              "After breakfast, proceed to Ninh Binh, famous for its breathtaking natural scenery and peaceful countryside. Explore Hoa Lu, Vietnam's ancient capital, and visit the historic temples of King Dinh and King Le. Enjoy a cycling experience through charming local villages, followed by a buffet lunch (at own expense) featuring local delicacies. Later, discover the scenic beauty of Trang An with a relaxing boat ride through limestone caves and waterways. Continue to Mua Cave and enjoy spectacular panoramic views of the surrounding landscapes. Return to Hanoi for an overnight stay.",
            ],
          },
          {
            day: "Day 3",
            title: "Hanoi – Ha Long Bay Day Cruise – Hanoi",
            paragraphs: [
              "After an early breakfast, depart for Ha Long Bay, a UNESCO World Heritage Site renowned for its spectacular limestone formations and emerald-green waters. Enjoy a full-day cruise through the bay, passing stunning islands, caves, and scenic landscapes. Savour a delicious lunch on board while admiring the breathtaking surroundings. In the evening, return to Hanoi.",
            ],
            note: "Overnight stay in Hanoi.",
          },
          {
            day: "Day 4",
            title: "Hanoi Full Day City Tour",
            paragraphs: [
              "Discover Hanoi's cultural and historical highlights on a guided city tour. Visit the Ho Chi Minh Complex, One Pillar Pagoda, Tran Quoc Pagoda, Vietnam Ethnology Museum, Temple of Literature, and Hoa Lo Prison. This day offers a deep insight into Vietnam's heritage and history.",
            ],
            note: "Overnight in Hanoi.",
          },
          {
            day: "Day 5",
            title: "Hanoi – Flight to Da Nang - Leisure Day",
            paragraphs: [
              "After breakfast, transfer to the airport for your flight to Da Nang. Upon arrival, transfer to your hotel and enjoy the rest of the day at leisure to relax or explore the city on your own.",
            ],
            note: "Overnight in Da Nang.",
          },
          {
            day: "Day 6",
            title: "Ba Na Hills – Golden Bridge – Fantasy Park",
            paragraphs: [
              "Travel to Ba Na Hills, one of Vietnam's most famous attractions. Ride the cable car to the hilltop and visit the iconic Golden Bridge, held by giant stone hands. Explore Fantasy Park, enjoy the cool mountain climate, and admire panoramic views before returning to Da Nang.",
            ],
            note: "Overnight in Da Nang.",
          },
          {
            day: "Day 7",
            title: "Monkey Mountain – Marble Mountains – Coconut Forest – Hoi An Ancient Town",
            paragraphs: [
              "Visit Monkey Mountain and the impressive Lady Buddha Statue, followed by Marble Mountains, known for their caves and pagodas. Experience a fun basket boat ride in the Coconut Forest. In the evening, explore the charming Hoi An Ancient Town, famous for lantern-lit streets and historic architecture.",
            ],
            note: "Overnight in Da Nang.",
          },
          {
            day: "Day 8",
            title: "Da Nang Departure",
            paragraphs: [
              "After breakfast, check out from the hotel and transfer to the airport for your onward journey, carrying wonderful memories of Vietnam.",
            ],
          },
        ],
        included: [
          "Accommodation in Double/Twin Sharing Basis",
          "Daily Breakfast",
          "Return Airport Transfers",
          "Sightseeing as per Itinerary",
          "Boat Trip as per Program",
        ],
        excluded: [
          "Return Flight Tickets (International/Domestic)",
          "Lunch & Dinner",
          "Flight Meals & Seat Allocation",
          "Visas",
          "Early Check-in / Late Check-out",
          "Tips for Guide & Driver",
          "Additional Entrance Fees",
          "Other Unspecified Expenses",
          "Tourism / City Taxes",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /*  9. UZBEKISTAN                                                           */
  /* ------------------------------------------------------------------------ */
  {
    slug: "uzbekistan",
    name: "Uzbekistan",
    city: "Tashkent",
    country: "Uzbekistan",
    tagline: "Silk Road treasures across Tashkent, Bukhara and Samarkand.",
    heroImage: u("photo-1792201672787-ab82d47a1ffe", 2400),
    cardImage: u("photo-1792201672787-ab82d47a1ffe", 600),
    startingPrice: "AED 3,200",
    durationRange: "7 Days - 6 Nights",
    packages: [
      {
        id: "uzbekistan-01",
        label: "7D / 6N Silk Road",
        title: "Uzbekistan Tour Packages - 01",
        city: "Tashkent",
        duration: "7 Days - 6 Nights",
        price: "AED 3,200 /person",
        priceValue: 3200,
        overview: [
          "Explore the timeless beauty of Uzbekistan, a country rich in Silk Road heritage, Islamic architecture, and fascinating traditions. Begin your journey in the vibrant capital, Tashkent, discovering attractions such as Hazrati Imom Complex, Chorsu Bazaar, Amir Temur Square, and Independence Square. Continue to Bukhara, renowned for its Islamic heritage and historic landmarks, including Samanid Mausoleum, Chashmai Ayyub Mausoleum, Ark Fortress, and Poi Kalon Complex. Your journey then takes you to Samarkand, the jewel of the Silk Road, featuring the magnificent Registan Square, Bibi Khanum Mosque, Shahi Zinda Complex, Ulugbek Observatory, and Afrasiab Museum.",
          "Seven Sky Travels brings you carefully designed Uzbekistan Tour Packages from Dubai, covering iconic destinations such as Tashkent, Samarkand, Charvak Lake, and the Chimgan Mountains. Enjoy comfortable hotel accommodations, guided sightseeing, and smooth transfers, all thoughtfully arranged for a relaxed and hassle-free holiday.",
          "With professional travel assistance, transparent pricing, and reliable on-ground services, Seven Sky Travels ensures a memorable journey through Uzbekistan's remarkable history, culture, and breathtaking landscapes.",
        ],
        highlightsTitle: "Why Visit Uzbekistan During These Seasons?",
        highlights: [
          "Pleasant Weather: Enjoy comfortable temperatures, perfect for sightseeing and exploring the country's historic cities",
          "Explore Ancient Cities: Discover the architectural wonders, mosques, madrasas, and heritage sites of Tashkent, Bukhara, and Samarkand",
          "Beautiful Natural Scenery: Experience the refreshing mountain landscapes of Chimgan and the stunning beauty of Charvak Lake",
          "Spring Blossoms: Witness colourful flowers, lush greenery, and beautiful landscapes across the country",
          "Autumn Charm: Enjoy pleasant sightseeing conditions and picturesque surroundings during the autumn harvest season",
          "Outdoor Adventures: Make the most of nature walks, mountain excursions, photography, and local cultural experiences",
        ],
        bestTimeTitle: "Best Time to Visit Uzbekistan",
        bestTimeIntro:
          "Uzbekistan is a year-round destination, but spring (March to June) and autumn (September to October) are considered the best seasons to explore its historical treasures, cultural attractions, and breathtaking landscapes. Pleasant temperatures and beautiful surroundings make these months ideal for a memorable holiday.",
        seasons: [
          {
            season: "Spring (March to June)",
            description:
              "Pleasant temperatures, colourful flowers, and lush greenery — ideal for sightseeing across Tashkent, Bukhara, and Samarkand.",
            months: [3, 4, 5, 6],
            tone: "best",
          },
          {
            season: "Autumn (September to October)",
            description:
              "Comfortable temperatures and picturesque surroundings during the autumn harvest season, great for nature walks and photography.",
            months: [9, 10],
            tone: "best",
          },
        ],
        itinerarySummary: [
          "Day 1: Arrival in Tashkent",
          "Day 2: Tashkent City Tour",
          "Day 3: Tashkent – Bukhara by Train",
          "Day 4: Bukhara – Samarkand by Train",
          "Day 5: Samarkand City Tour",
          "Day 6: Samarkand – Tashkent by Train",
          "Day 7: Departure from Tashkent",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Arrival in Tashkent",
            paragraphs: [
              "Upon arrival at Tashkent International Airport, meet our representative and enjoy a comfortable transfer to your hotel. After check-in, spend the rest of the day at your own pace, relaxing or exploring the nearby attractions.",
            ],
            note: "Overnight stay in Tashkent.",
          },
          {
            day: "Day 2",
            title: "Tashkent City Tour",
            paragraphs: [
              "Following breakfast, set out on a fascinating full-day sightseeing tour of Tashkent. Discover the historic Khast Imam Complex, experience the vibrant atmosphere of Chorsu Bazaar, and admire the artistic beauty of the city's famous Metro stations. Continue exploring the city's museums and iconic landmarks, offering a glimpse into Uzbekistan's rich heritage, culture, and history. Return to your hotel.",
            ],
            note: "Overnight stay in Tashkent.",
          },
          {
            day: "Day 3",
            title: "Tashkent – Bukhara by Train",
            paragraphs: [
              "Enjoy breakfast at the hotel before boarding a high-speed train to the historic city of Bukhara. Upon arrival, transfer to your hotel and get ready to explore this charming Silk Road destination. Begin your sightseeing with a visit to the beautiful Lyabi Hauz Ensemble, followed by the magnificent Po-i-Kalyan Complex, home to the iconic Kalyan Minaret and Mosque. Discover the city's fascinating architecture and rich cultural heritage before returning to your hotel.",
            ],
            note: "Overnight stay in Bukhara.",
          },
          {
            day: "Day 4",
            title: "Bukhara – Samarkand by Train",
            paragraphs: [
              "After enjoying breakfast at the hotel, explore more of Bukhara's historical treasures with visits to the impressive Ark Fortress, the beautiful Bolo Hauz Mosque, and other remarkable heritage landmarks. Later in the afternoon, board a train to the magnificent city of Samarkand. Upon arrival, transfer to your hotel for check-in and relaxation.",
            ],
            note: "Overnight stay in Samarkand.",
          },
          {
            day: "Day 5",
            title: "Samarkand City Tour",
            paragraphs: [
              "After breakfast, embark on a full-day sightseeing tour of the historic city of Samarkand, the magnificent jewel of the ancient Silk Road. Admire the architectural splendour of the iconic Registan Square, explore the historic Gur-e-Amir Mausoleum, and discover the beautiful Shah-i-Zinda Necropolis. Later, immerse yourself in the local atmosphere by exploring traditional markets and experiencing the city's rich culture and heritage. Return to your hotel.",
            ],
            note: "Overnight stay in Samarkand.",
          },
          {
            day: "Day 6",
            title: "Samarkand – Tashkent by Train",
            paragraphs: [
              "Enjoy breakfast at the hotel before boarding the train for your return journey to Tashkent. Upon arrival, spend the afternoon at your leisure, with time to explore the city's shopping destinations, discover additional attractions, or simply relax.",
            ],
            note: "Overnight stay in Tashkent.",
          },
          {
            day: "Day 7",
            title: "Departure from Tashkent",
            paragraphs: [
              "After breakfast, check out from the hotel and transfer to Tashkent International Airport for your onward journey, marking the end of your Uzbekistan tour.",
            ],
          },
        ],
        included: [
          "03 Nights in Tashkent",
          "01 Night in Bukhara",
          "02 Nights in Samarkand",
          "Breakfasts at Hotels",
          "English-Speaking Local Driver for City Tours",
          "Private Airport & Hotel Transfers",
        ],
        excluded: [
          "International Airfare (from/to Dubai)",
          "Uzbekistan Visa Fees",
          "Travel Insurance",
          "Lunches and Dinners",
          "Personal Expenses",
          "Optional Tours & Activities",
          "Camera/Video Fees",
          "Important Notes",
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /*  10. GEORGIA                                                             */
  /* ------------------------------------------------------------------------ */
  {
    slug: "georgia",
    name: "Georgia",
    city: "Tbilisi",
    country: "Georgia",
    tagline: "Old Tbilisi charm, Caucasus peaks, Gudauri and Gergeti Trinity Church.",
    heroImage: u("photo-1651828127671-0cb0b91cb135", 2400),
    cardImage: u("photo-1791283701343-70bd275b6c0b", 600),
    startingPrice: "AED 2,680",
    durationRange: "4–6 Days",
    packages: [
      {
        id: "georgia-01",
        label: "Package 01 · 4D / 3N",
        title: "Georgia Tour Package - 1",
        city: "Tbilisi",
        duration: "4 Days - 3 Nights",
        price: "AED 2,680 /person",
        priceValue: 2680,
        overview: [
          "Tbilisi, the charming capital of Georgia, is a destination where ancient traditions, European elegance, and breathtaking natural beauty come together. Nestled along the banks of the Kura River and surrounded by scenic hills, Tbilisi welcomes visitors with its colorful old town, cobblestone streets, historic churches, traditional sulfur baths, and vibrant café culture.",
          "Explore the iconic Narikala Fortress, admire the beautiful architecture of the Bridge of Peace, and experience the lively atmosphere of Rustaveli Avenue. Beyond the capital, discover the picturesque beauty of Georgia through the turquoise waters of Zhinvali Reservoir, the historic Ananuri Fortress, and the stunning mountain landscapes of Gudauri. Continue towards Kazbegi (Stepantsminda), where the iconic Gergeti Trinity Church stands majestically against the snowcapped Caucasus Mountains. A visit to Mtskheta, Georgia's ancient capital and a UNESCO World Heritage Site, adds a touch of spiritual and cultural richness to the journey.",
          "From charming city streets and centuries-old landmarks to breathtaking mountain views and authentic Georgian hospitality, Tbilisi offers an unforgettable escape filled with culture, adventure, and natural wonders. Book your 4 Days Georgia Holiday Package from the UAE with Seven Sky Travels and explore this extraordinary destination with our exciting travel deals.",
        ],
        bestTimeTitle: "Best Time to Visit Georgia",
        bestTimeIntro:
          "The best time to book Georgia tour packages is between April and June and September to October, when the weather is pleasant for sightseeing, nature exploration, and cultural experiences. Georgia is a year-round destination, but the best time to visit depends on the type of travel experience you prefer.",
        seasons: [
          {
            season: "April to June – Spring Season",
            description:
              "This is one of the most beautiful times to visit Georgia with blooming landscapes, mild temperatures, and clear skies. It is perfect for exploring cities like Tbilisi, enjoying scenic mountain views in Kazbegi, and experiencing outdoor activities.",
            months: [4, 5, 6],
            tone: "best",
          },
          {
            season: "July to August – Summer Season",
            description:
              "Temperatures rise during these months, especially in cities, making it ideal for mountain trips and visiting cooler regions like Gudauri and Batumi. It's also a great time for beach lovers along the Black Sea coast.",
            months: [7, 8],
            tone: "good",
          },
          {
            season: "September to October – Autumn Season",
            description:
              "This period offers pleasant weather with colorful landscapes and is perfect for sightseeing and wine tourism. Georgia's famous harvest season (Rtveli) takes place during this time, making it ideal for cultural experiences.",
            months: [9, 10],
            tone: "best",
          },
          {
            season: "November to March – Winter Season",
            description:
              "Winter brings snowfall, especially in mountain regions like Gudauri and Bakuriani, making it perfect for skiing and snow activities. Cities like Tbilisi remain charming with fewer crowds and a peaceful atmosphere.",
            months: [11, 12, 1, 2, 3],
            tone: "good",
          },
        ],
        itinerarySummary: [
          "Day 01: Arrival Tbilisi - Leisure Day",
          "Day 02: Tbilisi - Zhinvali Reservoir - Ananuri Fortress - Kazbegi",
          "Day 03: Gudauri - Mtskheta – Tbilisi",
          "Day 04: Departure Tbilisi",
        ],
        expandedItinerary: [
          {
            day: "Day 01",
            title: "Arrival Tbilisi - Leisure Day",
            paragraphs: [
              "Arrival to Tbilisi international airport, meet the driver at the airport and get transferred to your hotel.",
            ],
            note: "Overnight Tbilisi.",
          },
          {
            day: "Day 02",
            title: "Tbilisi - Zhinvali Reservoir - Ananuri Fortress - Kazbegi",
            paragraphs: [
              "After breakfast, proceed to Kazbegi (Stepantsminda), enjoying a scenic drive through the majestic Caucasus Mountains. En route, visit the beautiful Jinvali Reservoir and the historic Ananuri Fortress Complex. Upon arrival in Kazbegi, explore the iconic Gergeti Trinity Church, offering breathtaking views of Mount Kazbek. Continue to Gudauri, Georgia's famous mountain resort, where you can enjoy activities such as skiing, paragliding, cable car rides, and snow tubing (seasonal). Later, visit the Gudauri Panorama (Russia–Georgia Friendship Monument), renowned for its colourful mosaics and spectacular mountain views.",
            ],
            note: "Overnight stay in Gudauri.",
          },
          {
            day: "Day 03",
            title: "Gudauri - Mtskheta – Tbilisi",
            paragraphs: [
              "After breakfast, proceed to Mtskheta, the ancient capital of Georgia, and visit the UNESCO World Heritage Sites of Jvari Monastery (6th–7th century) and Svetitskhoveli Cathedral, renowned for their historical and architectural significance. Later, transfer to Tbilisi, check in to the hotel, and enjoy a guided Old Tbilisi walking tour starting from Europe Square. Explore Metekhi Church, take a cable car ride to Narikala Fortress, admire the Mother of Georgia statue, and walk down through the historic Abano Sulfur Bath District. Discover the charming Sharden area, Sioni Cathedral, Anchiskhati Basilica, the famous Rezo Gabriadze Clock Tower, and the iconic Bridge of Peace leading to Rike Park. Enjoy some free time before returning to the hotel.",
            ],
            note: "Overnight stay in Tbilisi.",
          },
          {
            day: "Day 04",
            title: "Departure Tbilisi",
            paragraphs: [
              "Breakfast at the hotel. Transfer to Tbilisi International Airport for your return flight.",
            ],
          },
        ],
        included: [
          "3 Nights' accommodation at 4* hotel with breakfast",
          "Tours and transfers as per itinerary",
          "4x4 Car (Delicas) to get to Gergeti Trinity Church",
        ],
        excluded: [
          "Return Flight Tickets, Any meals on the flight or Seat Allocation on flight",
          "Lunch & Dinner",
          "Tourism Tax/Local State Tax/City Taxes",
          "Visas",
          "Early check in or Late check out charges unless mention in the inclusions",
          "Tips for the guide and for the driver",
          "Entrance fees i.e., not mentioned in the inclusions",
          'Anything else which is not mentioned in the "Inclusion" section',
        ],
      },
      {
        id: "georgia-02",
        label: "Package 02 · 6D / 5N",
        title: "Georgia Tour Package - 2",
        city: "Tbilisi",
        duration: "6 Days - 5 Nights",
        price: "AED 3,100 /person",
        priceValue: 3100,
        overview: [
          "Georgia is a beautiful destination where Europe and Asia meet, offering a perfect blend of breathtaking landscapes, ancient history, rich culture, and warm hospitality. From the charming streets of Tbilisi to the majestic peaks of the Caucasus Mountains, Georgia promises an unforgettable travel experience.",
          "Discover the vibrant capital, Tbilisi, famous for its colourful Old Town, historic churches, traditional sulfur baths, charming cafés, and lively atmosphere. Explore Mtskheta, Georgia's ancient capital and a UNESCO World Heritage Site, home to the magnificent Jvari Monastery and Svetitskhoveli Cathedral. Journey through the scenic landscapes of Zhinvali Reservoir and the historic Ananuri Fortress, enjoy the mountain beauty of Gudauri, and continue to Kazbegi (Stepantsminda), where the iconic Gergeti Trinity Church stands majestically against the breathtaking Caucasus Mountains.",
          "Whether you are looking for scenic mountain adventures, cultural discoveries, historical landmarks, delicious Georgian cuisine, or relaxing city experiences, Georgia has something for every traveller. With its welcoming people, affordable travel options, beautiful landscapes, and unique blend of European and Asian influences, it is an ideal destination for couples, families, and adventure seekers.",
        ],
        bestTimeTitle: "Best Time to Visit Georgia",
        bestTimeIntro:
          "The best time to book Georgia tour packages is between April and June and September to October, when the weather is pleasant for sightseeing, nature exploration, and cultural experiences. Georgia is a year-round destination, but the best time to visit depends on the type of travel experience you prefer.",
        seasons: [
          {
            season: "April to June – Spring Season",
            description:
              "This is one of the most beautiful times to visit Georgia with blooming landscapes, mild temperatures, and clear skies. It is perfect for exploring cities like Tbilisi, enjoying scenic mountain views in Kazbegi, and experiencing outdoor activities.",
            months: [4, 5, 6],
            tone: "best",
          },
          {
            season: "July to August – Summer Season",
            description:
              "Temperatures rise during these months, especially in cities, making it ideal for mountain trips and visiting cooler regions like Gudauri and Batumi. It's also a great time for beach lovers along the Black Sea coast.",
            months: [7, 8],
            tone: "good",
          },
          {
            season: "September to October – Autumn Season",
            description:
              "This period offers pleasant weather with colorful landscapes and is perfect for sightseeing and wine tourism. Georgia's famous harvest season (Rtveli) takes place during this time, making it ideal for cultural experiences.",
            months: [9, 10],
            tone: "best",
          },
          {
            season: "November to March – Winter Season",
            description:
              "Winter brings snowfall, especially in mountain regions like Gudauri and Bakuriani, making it perfect for skiing and snow activities. Cities like Tbilisi remain charming with fewer crowds and a peaceful atmosphere.",
            months: [11, 12, 1, 2, 3],
            tone: "good",
          },
        ],
        itinerarySummary: [
          "Day 1: Arrival Tbilisi",
          "Day 2: Tbilisi City & Mtskheta Tour",
          "Day 3: Transfer to Gudauri via Jinvali & Ananuri",
          "Day 4: Gudauri & Kazbegi Excursion",
          "Day 5: Return to Tbilisi via The Chronicles of Georgia",
          "Day 6: Departure from Tbilisi",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Arrival Tbilisi",
            paragraphs: [
              "Welcome to Georgia! Upon arrival at Tbilisi International Airport, clear immigration and collect your baggage. Your driver will meet you in the arrivals hall and transfer you to your hotel. The rest of the day is free to relax or explore Tbilisi at your own pace.",
            ],
            note: "Overnight: Tbilisi",
          },
          {
            day: "Day 2",
            title: "Tbilisi City & Mtskheta Tour",
            paragraphs: [
              "After breakfast at the hotel, start a full-day city tour of Tbilisi. Begin with a visit to Mtskheta, Georgia's ancient capital and a UNESCO World Heritage Site, exploring Jvari Monastery, Svetitskhoveli Cathedral, and the lively souvenir market. Return to Tbilisi for a city tour, visiting highlights such as Holy Trinity Cathedral, Meidan Bazaar, Metekhi Church, Shardeni Street, Sioni Cathedral, the Bridge of Peace, Narikala Fortress, Statue of Mother Georgia, Abanotubani (Sulfur Bath District), and Leghvtakhevi Waterfall. Stroll through the charming lanes of the Old Town at your leisure. Optional extra cost: Trip to Mtatsminda Amusement Park via funicular.",
            ],
            note: "Overnight: Tbilisi\nMeals: Breakfast",
          },
          {
            day: "Day 3",
            title: "Transfer to Gudauri via Jinvali & Ananuri",
            paragraphs: [
              "After having breakfast, check out and transfer to Gudauri, stopping en route at the Jinvali Reservoir and Ananuri Fortress Complex, where the Black and White Aragvi Rivers merge. Arrive at the Gudauri resort and enjoy a free day to relax amidst stunning mountain scenery.",
            ],
            note: "Overnight: Gudauri\nMeals: Breakfast",
          },
          {
            day: "Day 4",
            title: "Gudauri & Kazbegi Excursion",
            paragraphs: [
              "After breakfast, head to the Gudauri Viewpoint. Then, explore the iconic Gergeti Trinity Church, perched high above Kazbegi's majestic mountains (accessible by 4×4; weather permitting). Adventure enthusiasts can participate in skiing or other winter activities at their own expense.",
            ],
          },
          {
            day: "Day 5",
            title: "Return to Tbilisi via The Chronicles of Georgia",
            paragraphs: [
              "After breakfast, check out from the hotel and begin your drive back to Tbilisi. En route, visit The Chronicles of Georgia, a monumental site showcasing Georgia's history and culture. Upon arrival, enjoy free time in Tbilisi for last-minute sightseeing or shopping.",
            ],
            note: "Overnight: Tbilisi\nMeals: Breakfast",
          },
          {
            day: "Day 6",
            title: "Departure from Tbilisi",
            paragraphs: [
              "Check out from your hotel and transfer to Tbilisi International Airport for your return flight.",
            ],
          },
        ],
        included: [
          "5 Nights' accommodation at 4* hotel with breakfast",
          "Tours and transfers as per itinerary",
          "4x4 Car (Delicas) to get to Gergeti Trinity Church",
        ],
        excluded: [
          "Return Flight Tickets, Any meals on the flight or Seat Allocation on flight",
          "Lunch & Dinner",
          "Tourism Tax/Local State Tax/City Taxes",
          "Visas",
          "Early check in or Late check out charges unless mention in the inclusions",
          "Tips for the guide and for the driver",
          "Entrance fees i.e., not mentioned in the inclusions",
          'Anything else which is not mentioned in the "Inclusion" section',
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------------ */
  /*  11. SRI LANKA                                                           */
  /* ------------------------------------------------------------------------ */
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    city: "Kandy",
    country: "Sri Lanka",
    tagline: "Ancient kingdoms, sacred temples, northern heritage and coastal charm.",
    heroImage: u("photo-1612862862126-865765df2ded", 2400),
    cardImage: u("photo-1751247026229-518bfec9b5e6", 600),
    startingPrice: "AED 3,099",
    durationRange: "8 Days - 7 Nights",
    packages: [
      {
        id: "sri-lanka-01",
        label: "8D / 7N Northern Beauty",
        title: "Sri Lanka Travel Package",
        city: "Kandy",
        duration: "8 Days - 7 Nights",
        price: "AED 3,099 /person",
        priceValue: 3099,
        overview: [
          "Discover the charm and diversity of Sri Lanka with our carefully curated 8 Days Sri Lanka Northern Beauty Tour Package from Dubai, designed to showcase the island's rich heritage, vibrant culture, and breathtaking natural landscapes. This unforgettable journey takes you through the fascinating destinations of Anuradhapura, Jaffna, Trincomalee, Kandy, and Colombo, offering a wonderful combination of historical exploration, spiritual experiences, coastal beauty, and scenic surroundings.",
          "From exploring ancient city ruins and sacred religious sites to enjoying the peaceful atmosphere of coastal villages and picturesque landscapes, every destination offers something special. Experience the unique traditions of Northern Sri Lanka, discover its hidden attractions, and immerse yourself in the country's fascinating past and warm hospitality.",
        ],
        bestTimeTitle: "Best Time to Visit Sri Lanka",
        bestTimeIntro:
          "The best time to book Sri Lanka tour packages is between December and April for the west and south coasts, and May to September for the east coast. Sri Lanka is a year-round destination, but the best time to visit depends on the region you plan to explore and the type of travel experience you prefer.",
        seasons: [
          {
            season: "December to April – Peak Season (West & South Coast)",
            description:
              "This is the most pleasant time to visit Sri Lanka with sunny weather, calm seas, and clear skies. It is ideal for beach activities, sightseeing, and exploring popular destinations like Colombo, Galle, and Bentota.",
            months: [12, 1, 2, 3, 4],
            tone: "best",
          },
          {
            season: "May to September – Best for East Coast",
            description:
              "During these months, the east coast enjoys dry and sunny weather, making it perfect for beach lovers and water sports enthusiasts. Destinations like Trincomalee and Arugam Bay are at their best.",
            months: [5, 6, 7, 8, 9],
            tone: "best",
          },
          {
            season: "October to November – Green Season",
            description:
              "This period experiences inter-monsoon rains across the island. While showers can be frequent, landscapes become lush and vibrant. Hotel rates are usually lower, making it a good option for budget travellers.",
            months: [10, 11],
            tone: "low",
          },
        ],
        itinerarySummary: [
          "Day 1: Arrival in Sri Lanka – Transfer to Kandy",
          "Day 2: Anuradhapura to Jaffna",
          "Day 3: Discover Jaffna",
          "Day 4: Jaffna to Trincomalee",
          "Day 5 – Trincomalee to Kandy",
          "Day 6: Kandy to Colombo",
          "Day 7: Departure",
        ],
        expandedItinerary: [
          {
            day: "Day 1",
            title: "Arrival in Sri Lanka – Transfer to Kandy",
            paragraphs: [
              "Welcome to the beautiful island of Sri Lanka! Upon arrival at the airport, you will be welcomed by our representative, who will assist you with your onward journey to Kandy. En route, enjoy a visit to the renowned Pinnawala Elephant Orphanage, where you can observe rescued elephants in their natural surroundings and learn about their daily care and activities. Continue your journey to Kandy, one of Sri Lanka's most charming cultural destinations. Upon arrival, check in to your hotel and take some time to unwind after the journey. Spend the evening at leisure, enjoying the peaceful surroundings.",
            ],
            note: "Overnight Stay: Kandy Hotel",
          },
          {
            day: "Day 2",
            title: "Anuradhapura to Jaffna",
            paragraphs: [
              "After breakfast, set out on a journey to explore the ancient city of Anuradhapura, a UNESCO World Heritage Site renowned for its historic ruins, sacred monuments, and rich cultural heritage. Discover the fascinating history of this ancient kingdom before continuing towards the iconic Adam's Bridge, known for its unique natural and historical significance. Later, proceed to Jaffna, where you can check in and relax after the day's journey. Enjoy the evening at leisure and experience the local atmosphere of Jaffna.",
            ],
            note: "Overnight Stay: Jaffna Hotel",
          },
          {
            day: "Day 3",
            title: "Discover Jaffna",
            paragraphs: [
              "After breakfast, enjoy a full day exploring the cultural and historical highlights of Jaffna. Begin with a visit to the famous Nallur Kandaswamy Temple, an important Hindu pilgrimage site known for its beautiful architecture and spiritual significance. Continue to Keerimalai Naguleswaran Temple, followed by an excursion to the historic Nagadeepa, a sacred island destination. Later, visit the renowned Jaffna Public Library, an iconic landmark reflecting the region's rich cultural heritage. After completing the sightseeing tour, return to your hotel and spend the evening relaxing.",
            ],
            note: "Overnight Stay: Jaffna Hotel",
          },
          {
            day: "Day 4",
            title: "Jaffna to Trincomalee",
            paragraphs: [
              "Proceed to Trincomalee via Kilinochchi where you will visit War Monuments. Check in to the hotel in Trincomalee and then visit Koneswaran Temple, Hot Well Spring, Dutch Fort and then roam around the city.",
            ],
            note: "Accommodation and dinner (on own) at the hotel in Trincomalee.",
          },
          {
            day: "Day 5",
            title: "Trincomalee to Kandy",
            paragraphs: [
              "On the way to Kandy, stop at Dambulla to visit the Dambulla Cave Temple and the Spice Garden. After reaching Kandy, visit the Temple of the Tooth, the Peradeniya Botanical Garden and do the city tour. Proceed to your hotel for dinner and an overnight accommodation.",
            ],
          },
          {
            day: "Day 6",
            title: "Kandy to Colombo",
            paragraphs: [
              "Proceed to Colombo and get accommodated in a hotel. Spend the day visiting Colombo and do some shopping and other activities in the beautiful city. Proceed to your hotel to have dinner and overnight in hotel.",
            ],
          },
          {
            day: "Day 7",
            title: "Departure",
            paragraphs: [
              "After breakfast proceed to Colombo International Airport to depart with wonderful memories.",
            ],
          },
        ],
        included: [
          "01 Night in Anuradhapura with Breakfast – 4★ Hotel",
          "01 Night in Jaffna with Breakfast – 4★ Hotel",
          "02 Nights in Trincomalee with Breakfast – 4★ Hotel",
          "01 Night in Kandy with Breakfast – 4★ Hotel",
          "01 Night in Colombo with Breakfast – 4★ Hotel",
          "Sightseeing as per itinerary",
          "Pinnawala Elephant Orphanage",
          "Adam Bridge (Mannar)",
          "Nallur Temple, Jaffna Library, Keerimalai Hot Springs",
          "Koneswaram Temple, Hot Wells, Dutch Fort (Trincomalee)",
          "Dambulla Cave Temple, Spice Garden",
          "Peradeniya Botanical Garden, Temple of the Tooth",
          "City Tour Colombo",
          "Return Airport Transfers",
        ],
        excluded: [
          "Return Flight Tickets (International/Domestic)",
          "Lunch & Dinner",
          "Flight Meals & Seat Allocation",
          "Visas",
          "Early Check-in / Late Check-out",
          "Tips for Guide & Driver",
          "Additional Entrance Fees",
          "Other Unspecified Expenses",
          "Tourism / City Taxes",
        ],
      },
    ],
  },
];

export const getDestinationPackage = (slug: string) =>
  destinationPackages.find((d) => d.slug === slug);
