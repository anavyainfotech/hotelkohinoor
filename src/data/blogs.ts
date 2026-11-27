export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "guide-maa-mundeshwari-temple-darshan",
    title: "Complete Guide to Maa Mundeshwari Temple Darshan & Timings",
    excerpt: "Everything you need to know about visiting India's oldest functional temple, located just 12 km from Hotel Kohinoor Bhabua.",
    content: `
      Perched atop the tranquil Pawra Hill near Bhabua, Maa Mundeshwari Temple is widely recognized by historians and archaeologists as one of the oldest functional temples in India, with inscriptions dating back to 635 CE during the Gupta era.

      ### How to Reach from Hotel Kohinoor
      The temple is situated roughly 12 to 14 km from Hotel Kohinoor at Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101. A comfortable taxi or private auto arranged from our reception can get you there in approximately 25 to 30 minutes. The uphill road is well-paved, and stone steps as well as a motorable road take you straight to the shrine area.

      ### Timings & Aarti
      - **Morning Darshan:** 06:00 AM – 12:30 PM
      - **Evening Darshan:** 04:00 PM – 07:30 PM
      - **Best Time to Visit:** Early mornings or late afternoons for serene prayers and panoramic valley views.

      ### Unique Ritual: The Bloodless Sacrifice
      One of the most astonishing traditions at Maa Mundeshwari Temple is the unique tantric and satvik goat ritual (Ahinsa Bali), where the sacrificial animal is not harmed; upon chanting sacred mantras and scattering rice by the pujari, the goat swoons temporarily and is revived unharmed before being released.
    `,
    category: "Travel Guide",
    readTime: "4 min read",
    date: "14 Nov 2026",
    author: "Hotel Kohinoor Concierge",
    image: "/mundeshwari.jpg",
  },
  {
    id: "2",
    slug: "top-waterfalls-kaimur-telhar-kund-karkatgarh",
    title: "Exploring Kaimur's Majestic Cascades: Telhar Kund & Karkatgarh",
    excerpt: "Discover the hidden natural gems of the Kaimur plateau featuring roaring plunge pools and crocodile eco-sanctuaries.",
    content: `
      Kaimur plateau is nature's hidden paradise in Bihar. From sheer escarpments to verdant forested gorges, the region hosts several spectacular waterfalls that make for an unforgettable day excursion from Bhabua.

      ### Telhar Kund Waterfall
      Located roughly 32 km from Hotel Kohinoor along the scenic Kaimur hills road, Telhar Kund drops approximately 80 meters into a mystical deep canyon surrounded by dense sal trees. The sound of water crashing against ancient rocks can be heard from kilometers away.
      - **Best Visit Season:** August to February for lush green viewpoints and clear water streams.
      - **Travel Tip:** Carry your camera and comfortable walking shoes.

      ### Karkatgarh Waterfall & Eco-Sanctuary
      Situated about 38 km from the hotel, Karkatgarh is celebrated for its wide multi-stream drop on the Karamnasa river and its natural crocodile sanctuary. Developed with eco-friendly walkways and sunset decks, it is a favorite picnic destination for families and nature enthusiasts.
    `,
    category: "Adventure & Nature",
    readTime: "5 min read",
    date: "08 Nov 2026",
    author: "Kaimur Tourism Desk",
    image: "/telhar-kund.jpg",
  },
  {
    id: "3",
    slug: "staying-at-patel-chowk-bhabua-travel-tips",
    title: "Why Jay Prakash Chowk is the Best Location to Stay in Bhabua",
    excerpt: "Central connectivity, easy transit to Bhabua Road station, and instant access to key commercial hubs and pilgrimage routes.",
    content: `
      Choosing the right base makes all the difference when visiting Bhabua for business meetings, weddings, or spiritual pilgrimages. Here is why staying at Jay Prakash Chowk, Ward No. 4, Chainpur Road, Bhabua, Kaimur – 821101 offers unmatched convenience.

      ### Seamless Transit & Connectivity
      Jay Prakash Chowk acts as the junction connecting Bhabua city with Chainpur, Mohania (Bhabua Road Railway Station), and the Kaimur hill range. From here, local transport, shared autos, and intercity taxis are available 24 hours a day.

      ### Why Guests Choose Hotel Kohinoor
      - **Central Comfort:** Situated at Jay Prakash Chowk, Ward No. 4, Chainpur Road, saving you valuable transit time.
      - **Modern Facilities:** Generator power backup, fast Wi-Fi, air-conditioned rooms, and secure parking.
      - **Fresh In-House Dining:** Wholesome North Indian dishes served right to your room after a long travel day.
      - **Local Assistance:** Our 24/7 reception desk assists with travel arrangements, rental vehicles, and local itinerary planning.
    `,
    category: "Hospitality & Tips",
    readTime: "3 min read",
    date: "02 Nov 2026",
    author: "Editorial Team",
    image: "/hero-hotel.jpg",
  },
];
