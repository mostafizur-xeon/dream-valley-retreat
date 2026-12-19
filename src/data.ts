import { ROUTES } from "@/constant/routes";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/shared/ui/Icons";
import { GALLERY_ALL, IMAGES } from "./constant/constant";
import type {
  GalleryItem,
  ContactDetail,
  HoursSlot,
  Menu,
} from "@/types/types";
export const amenities = [
  {
    id: "pool",
    navLabel: "Pool",
    label: "Pool",
    title: "Swim above",
    titleItalic: "the treetops",
    description:
      "Our infinity pool looks straight out over the valley. Mornings are quiet and cool; by late afternoon the water holds the warmth of the day.",
    image: IMAGES.HERO_POOL,
    imageAlt: "Aerial view of the resort pool surrounded by palms",
    details: [
      { label: "Timings", value: "7:00 AM – 8:00 PM" },
      { label: "Where", value: "Garden level" },
      { label: "Good to know", value: "Towels provided · no lifeguard" },
    ],
  },
  {
    id: "lawns",
    navLabel: "Lawns",
    label: "Lawns",
    title: "Room to breathe,",
    titleItalic: "room to gather",
    description:
      "Wide green lawns run down towards the valley — for morning yoga, long lunches, children running free, and private gatherings under the open sky.",
    image: IMAGES.VALLEY_LAWNS,
    imageAlt: "Green lawns and walking paths across the valley",
    details: [
      { label: "Timings", value: "Open all day" },
      { label: "Where", value: "Below the main house" },
      { label: "Good to know", value: "Events by request" },
    ],
  },
];
export const nearbyPlaces = [
  {
    name: "Misty Falls",
    description: "A short forest walk to a cool, quiet waterfall.",
    distance: "6 km · 15 min drive",
    image: "/images/04-retreat-in-the-mountains.webp",
    pin: { x: 76, y: 88 },
  },
  {
    name: "Hilltop Tea Estate",
    description: "Walk the rows and taste fresh tea at the source.",
    distance: "4 km · 10 min drive",
    image: "/images/03-valley-lawns.webp",
    pin: { x: 246, y: 108 },
  },
  {
    name: "Riverside Trail",
    description: "An easy, shaded path that follows the river.",
    distance: "3 km · 8 min drive",
    image: "/images/02-pool-from-above.webp",
    pin: { x: 270, y: 238 },
  },
  {
    name: "Village Market",
    description: "Local crafts, fresh produce and street snacks.",
    distance: "9 km · 20 min drive",
    image: "/images/05-dining-forest-view.webp",
    pin: { x: 99, y: 296 },
  },
  {
    name: "Sunset Viewpoint",
    description: "The best view of the valley as the light turns gold.",
    distance: "7 km · 18 min drive",
    image: "/images/01-hero-pool-aerial.webp",
    pin: { x: 198, y: 340 },
  },
];
export const amenityHighlights = [
  ...amenities.map((amenity, index) => ({
    number: String(index + 1).padStart(2, "0"),
    name: amenity.label,
    category: amenity.label.toUpperCase(),
    href: `${ROUTES.AMENITIES}#${amenity.id}`,
  })),
  {
    number: String(amenities.length + 1).padStart(2, "0"),
    name: "Things to do nearby",
    category: "EXPLORE",
    href: `${ROUTES.AMENITIES}#nearby`,
  },
];
export const testimonials = [
  {
    quote:
      "We came for a weekend and left wishing we had stayed a month. Quiet mornings, kind people and a view we still talk about.",
    guestName: "Aarav Sharma",
    details: "Stayed April 2025 · Rated 5 / 5",
  },
  {
    quote:
      "Waking up to mist over the valley and a warm breakfast on the terrace felt like a reset button for our whole family.",
    guestName: "Meera Kapoor",
    details: "Stayed August 2025 · Rated 5 / 5",
  },
  {
    quote:
      "The staff remembered our names by the second day. Peaceful, beautifully kept and unlike any resort we have visited.",
    guestName: "Rohan Mehta",
    details: "Stayed January 2026 · Rated 4.5 / 5",
  },
];
export const mainImage = {
  src: "/images/01-hero-pool-aerial.webp",
  alt: "Aerial view of the resort pool surrounded by palm trees and thatched roofs",
};
export const sideImages = [
  {
    src: "/images/02-pool-from-above.webp",
    alt: "Swimming pool seen from above with loungers and umbrellas",
  },
  {
    src: "/images/04-retreat-in-the-mountains.webp",
    alt: "Mountain peaks rising above the retreat's chalet rooftops",
  },
];
export const bottomImages = [
  {
    src: "/images/03-valley-lawns.webp",
    alt: "Green lawns and walking paths across the valley",
  },
  {
    src: "/images/05-dining-forest-view.webp",
    alt: "Forest view through the large windows of the dining area",
  },
  {
    src: "/images/06-room-forest-view.webp",
    alt: "Bedroom with a large window opening to the forest",
  },
];
export const navLinks = [
  { label: "Home", href: ROUTES.HOME },
  { label: "About Us", href: ROUTES.ABOUT_US },
  { label: "Bungalows & Rooms", href: ROUTES.BUNGALOWS },
  { label: "Amenities", href: ROUTES.AMENITIES },
  { label: "Gallery", href: ROUTES.GALLERY },
  { label: "Restaurant", href: ROUTES.RESTAURANT },
];
export const supportLinks = [
  { label: "Contact & Support", href: ROUTES.CONTACT },
  { label: "FAQs", href: `${ROUTES.CONTACT}#faqs` },
];

export const accountLinks = [
  { label: "Log In / Sign up", href: ROUTES.LOGIN },
  { label: "My Account", href: ROUTES.MY_ACCOUNT },
];
export const contactLinks = [
  {
    label: "info@dreamvalleyretreat.com",
    href: "mailto:info@dreamvalleyretreat.com",
  },
  { label: "+91 9876543210", href: "tel:+919876543210" },
];
export const socialLinks = [
  { label: "Instagram", href: "#", icon: InstagramIcon },
  { label: "Facebook", href: "#", icon: FacebookIcon },
  { label: "LinkedIn", href: "#", icon: LinkedInIcon },
  { label: "YouTube", href: "#", icon: YouTubeIcon },
];
export const linkColumns = [
  { title: "Explore", links: navLinks },
  { title: "Support", links: supportLinks },
  { title: "Account", links: accountLinks },
];
export const visitInfo = {
  title: "Visit",
  address: "Resort address",
  resortName: "Dream Valley Retreat",
  checkIn: "Check-in 2:00 PM",
  checkOut: "Check-out 11:00 AM",
};
export const OWNER_NAME = "[Owner Name]";
export const belief = {
  quote:
    "We never wanted to build a hotel. We wanted to share a feeling — the one you get when the mist lifts off the hills in the morning.",
  founderName: OWNER_NAME,
  details: "Founder",
};
export const responsibilities = [
  {
    number: "01",
    name: "Care for the land",
    description: "Gardens, forest paths and water we protect.",
  },
  {
    number: "02",
    name: "Care for our guests",
    description: "Quiet, comfort and nothing rushed.",
  },
  {
    number: "03",
    name: "Care for our neighbours",
    description: "Local people, local food, local craft.",
  },
];
export const contactDetails = [
  {
    label: "Phone",
    value: "+91 9876543210",
    href: "tel:+919876543210",
  },
  {
    label: "Email",
    value: "info@dreamvalleyretreat.com",
    href: "mailto:info@dreamvalleyretreat.com",
  },
  {
    label: "Address",
    value: "Resort address",
  },
];
export const ContactsocialLinks = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
];
export const bungalows = [
  {
    id: "sunflower",
    name: "Sunflower",
    description:
      "Our brightest bungalow, with verandas facing the morning sun over the tea gardens.",
    image: IMAGES.MOUNTAIN_VIEW,
    totalRooms: 4,
    maxGuests: "[n]",
    rating: "X.X",
    reviewCount: "XX",
    price: "XX,XXX",
  },
  {
    id: "orchid",
    name: "Orchid",
    description:
      "Tucked against the forest edge, with deep shade and birdsong all day.",
    image: IMAGES.DINING,
    totalRooms: 4,
    maxGuests: "[n]",
    rating: "X.X",
    reviewCount: "XX",
    price: "XX,XXX",
  },
  {
    id: "lavender",
    name: "Lavender",
    description:
      "Quiet and calm, set back from the path with views across the valley.",
    image: IMAGES.VALLEY_LAWNS,
    totalRooms: 4,
    maxGuests: "[n]",
    rating: "X.X",
    reviewCount: "XX",
    price: "XX,XXX",
  },
  {
    id: "tulip",
    name: "Tulip",
    description: "Closest to the lawns — easy for families and small groups.",
    image: IMAGES.HERO_POOL,
    totalRooms: 4,
    maxGuests: "[n]",
    rating: "X.X",
    reviewCount: "XX",
    price: "XX,XXX",
  },
];
export const bungalowRooms = [
  { id: "room-1", name: "Room 1", bedType: "Double", price: "X,XXX" },
  { id: "room-2", name: "Room 2", bedType: "Double", price: "X,XXX" },
  { id: "room-3", name: "Room 3", bedType: "Double", price: "X,XXX" },
  { id: "room-4", name: "Room 4", bedType: "Single", price: "X,XXX" },
];
const GALLERY_BASE = process.env.NEXT_PUBLIC_GALLERY_BASE_URL || "";
const GALLERY_PATH = `${GALLERY_BASE.replace(/\/$/, "")}/gallery`;
const galleryImage = (
  file: string,
  label: string,
  height: number,
  alt: string,
): GalleryItem => ({
  src: `${GALLERY_PATH}/${file}`,
  alt,
  label,
  width: 1200,
  height,
});
export const galleryItems: GalleryItem[] = [
  galleryImage(
    "pool1.webp",
    "Pool",
    1800,
    "Resort pool with palm islands, thatched cabanas and the hotel in the background",
  ),
  galleryImage(
    "room2.webp",
    "Rooms",
    805,
    "Spacious room with wooden wall paneling, padded headboard and polished wood floor",
  ),
  galleryImage(
    "event1.webp",
    "Events",
    801,
    "Banquet hall with pink and purple stage lighting, disco balls and round tables",
  ),
  galleryImage(
    "lawn1.webp",
    "Grounds",
    800,
    "Stone-paved garden path lined with lamps leading past white buildings and trees",
  ),
  galleryImage(
    "pool5.webp",
    "Pool",
    1799,
    "Aerial view of a kidney-shaped courtyard pool surrounded by a classic hotel building",
  ),
  galleryImage(
    "room1.webp",
    "Rooms",
    1600,
    "Hotel bedroom with a white bed, blue bench and carved wooden screens",
  ),
  galleryImage(
    "event3.webp",
    "Events",
    1800,
    "Outdoor event setup with white and orange chairs and a floral mandap below a tall hotel",
  ),
  galleryImage(
    "lawn3.webp",
    "Grounds",
    811,
    "Landscaped courtyard garden with a flowering frangipani tree in front of a white hotel",
  ),
  galleryImage(
    "pool4.webp",
    "Pool",
    871,
    "Seaside resort pool and garden with palm trees overlooking the bay",
  ),
  galleryImage(
    "room3.webp",
    "Rooms",
    798,
    "Compact studio room with a striped window blind, work desk and small kitchenette",
  ),
  galleryImage(
    "event2.webp",
    "Events",
    801,
    "Banquet hall with red-draped round tables facing a Roman-themed stage",
  ),
  galleryImage(
    "lawn2.webp",
    "Grounds",
    2133,
    "Hotel building with balconies overlooking palm trees and flower beds under a blue sky",
  ),
  galleryImage(
    "pool2.webp",
    "Pool",
    1600,
    "Curved infinity pool beside a modern hotel tower with glass railings",
  ),
  galleryImage(
    "room4.webp",
    "Rooms",
    1600,
    "Bedroom with an ornate carved headboard arch, warm golden lighting and a lattice window",
  ),
  galleryImage(
    "event4.webp",
    "Events",
    1800,
    "Outdoor dining setup with red-draped chairs under a white canopy ceiling",
  ),
  galleryImage(
    "lawn4.webp",
    "Grounds",
    1800,
    "White hotel building with a patterned facade above a green lawn and hedge",
  ),
  galleryImage(
    "pool3.webp",
    "Pool",
    1600,
    "Bright blue pool with colorful buildings and a white domed gazebo",
  ),
  galleryImage(
    "room5.webp",
    "Rooms",
    800,
    "Bed with patterned cushions, wall lamps and a vase of pink lilies",
  ),
  galleryImage(
    "event5.webp",
    "Events",
    900,
    "Grand ballroom with crystal chandeliers, wooden paneling and a patterned red carpet",
  ),
];
export const galleryCategories = [
  GALLERY_ALL,
  ...Array.from(new Set(galleryItems.map((item) => item.label))),
];
export const galleryCategoryCounts: Record<string, number> = Object.fromEntries(
  galleryCategories.map((category) => [
    category,
    category === GALLERY_ALL
      ? galleryItems.length
      : galleryItems.filter((item) => item.label === category).length,
  ]),
);
export const faqs = [
  {
    question: "What are the check-in and check-out times?",
    answer:
      "Check-in starts at 2:00 PM and check-out is by 11:00 AM. If you need an early check-in or a late check-out, message us and we will do our best to arrange it.",
  },
  {
    question: "Can I bring my pet?",
    answer:
      "Well-behaved pets are welcome in selected bungalows. Please tell us before you book so we can prepare the room and share our pet guidelines.",
  },
  {
    question: "How do I reach the resort?",
    answer:
      "We are about an hour from the nearest town. You can find the map and nearby places on our Amenities page, and our front desk can help arrange a pickup.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "You can review the full cancellation and refund policy on the booking page before you pay. For any change to an existing booking, contact us and we will help.",
  },
];

export const OPEN_HOURS = "7:00 AM – 11:00 PM";

export const RESTAURANT_PHONE_HREF = "tel:+919876543210";

export const HOURS: HoursSlot[] = [
  { label: "Breakfast", time: "7:00 AM – 10:30 AM" },
  { label: "Lunch", time: "12:30 PM – 3:30 PM" },
  { label: "Evening tea & snacks", time: "4:30 PM – 6:30 PM" },
  { label: "Dinner", time: "7:30 PM – 10:30 PM" },
];

export const RESERVE_DETAILS: ContactDetail[] = [
  {
    label: "Restaurant phone",
    value: "+91 9876543210",
    href: RESTAURANT_PHONE_HREF,
  },
  {
    label: "Email",
    value: "restaurant@dreamvalleyretreat.com",
    href: "mailto:restaurant@dreamvalleyretreat.com",
  },
  {
    label: "WhatsApp",
    value: "+91 9876543210",
    href: "https://wa.me/919876543210",
  },
];

export const MENUS: Menu[] = [
  {
    id: "breakfast",
    title: "Breakfast",
    items: [
      { name: "Continental breakfast", price: 450 },
      { name: "Paratha & vegetable curry", price: 280 },
      { name: "Omelette with toast", price: 220 },
      { name: "Fresh fruit bowl", price: 260 },
      { name: "Pancakes with honey", price: 320 },
      { name: "Khichuri & egg", price: 300 },
      { name: "Masala tea & biscuits", price: 120 },
      { name: "Fresh orange juice", price: 180 },
    ],
  },
  {
    id: "lunch-dinner",
    title: "Lunch & dinner",
    items: [
      { name: "Grilled river fish", price: 850 },
      { name: "Chicken curry with rice", price: 620 },
      { name: "Beef bhuna", price: 780 },
      { name: "Vegetable biryani", price: 520 },
      { name: "Dal & seasonal sabzi", price: 380 },
      { name: "Mixed grill platter", price: 1200 },
      { name: "Pasta of the day", price: 560 },
      { name: "Garden salad", price: 300 },
    ],
  },
  {
    id: "drinks-desserts",
    title: "Drinks & desserts",
    items: [
      { name: "Seven-layer tea", price: 180 },
      { name: "Fresh lime soda", price: 150 },
      { name: "Cold coffee", price: 220 },
      { name: "Mango lassi", price: 240 },
      { name: "Caramel pudding", price: 260 },
      { name: "Chocolate brownie", price: 280 },
      { name: "Fruit sorbet", price: 240 },
      { name: "Mishti doi", price: 200 },
    ],
  },
];
