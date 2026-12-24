import { images } from "./images";

export const site = {
  name: "Kiln & Clay",
  tagline: "Handmade pottery studio",
  city: "Pune",
  // Invented details for the demo studio, not a real place or line.
  address: "14 Potters Lane, Koregaon Park, Pune 411001",
  phone: "+91 20 5550 0142",
  email: "hello@kilnandclay.example",
  hours: [
    { days: "Tuesday – Friday", time: "10 am – 7 pm" },
    { days: "Saturday – Sunday", time: "9 am – 6 pm" },
    { days: "Monday", time: "Closed" },
  ],
} as const;

export const services = [
  {
    slug: "classes",
    title: "Pottery classes",
    summary: "Learn the wheel or hand-building in small groups of six, from first lump of clay to glazed piece.",
    price: "From ₹1,800 per session",
    image: images.workshop,
    imageAlt: "Three students hand-building clay bowls at a long wooden table",
    points: [
      "Beginner taster sessions on weekends",
      "Four-week wheel-throwing course",
      "All clay, tools, glazes and firing included",
    ],
  },
  {
    slug: "tableware",
    title: "Custom tableware",
    summary: "Dinner sets, mugs and serving pieces made to order for homes, cafés and restaurants.",
    price: "Sets from ₹6,500",
    image: images.tableware,
    imageAlt: "Handmade stoneware plates, green bowls and terracotta cups on a linen cloth",
    points: [
      "Choose your shapes, glazes and quantities",
      "Food-safe, dishwasher-safe stoneware",
      "Samples before the full order is fired",
    ],
  },
  {
    slug: "workshops",
    title: "Team workshops",
    summary: "A two-hour session for teams, birthdays and friends, at the studio or at your office.",
    price: "From ₹1,200 per person",
    image: images.studio,
    imageAlt: "Sunlit pottery studio with shelves of stoneware and two wheels",
    points: [
      "Groups of 6 to 20 people",
      "Everyone takes home a finished piece",
      "Tea and snacks from the studio kitchen",
    ],
  },
] as const;
