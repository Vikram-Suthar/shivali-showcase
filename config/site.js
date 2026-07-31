// =====================================================================
// SHIVALI RESTAURANT & DINING HALL — SITE CONFIGURATION
// ---------------------------------------------------------------------
// This file is the SINGLE SOURCE OF TRUTH for the entire website.
// Change anything here — text, images, hours, colors, menu, testimonials
// — and it will reflect across the whole site.
// =====================================================================

export const siteConfig = {
  // --- Brand ---
  name: "Shivali Restaurant & Dining Hall",
  shortName: "Shivali",
  tagline: "A Royal Taste of India in the Heart of Udaipur",
  description:
    "Shivali Restaurant & Dining Hall serves authentic Gujarati Thali, Dal Baati, North Indian, South Indian, Chinese and Jain delicacies. A pure-veg family restaurant in Madhuban, Udaipur with warm hospitality and reasonable prices.",

  // --- Contact ---
  phone: "+91 94143 53092",
  phoneDisplay: "+91 94143 53092",
  whatsapp: "919414353092",
  whatsappMessage: "Hello Shivali Restaurant, I would like to know today's menu.",
  email: "contact@shivalirestaurant.in",

  // --- Address ---
  address: {
    line1: "29, Saheli Marg",
    line2: "Chetak Circle, Madhuban",
    city: "Udaipur",
    state: "Rajasthan",
    country: "India",
    pincode: "313001",
  },
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3627.8!2d73.6852!3d24.5854!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sChetak%20Circle%2C%20Udaipur!5e0!3m2!1sen!2sin!4v1700000000000",
  mapDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Shivali+Restaurant+Chetak+Circle+Udaipur",
  googleReviewLink:
    "https://www.google.com/search?q=Shivali+Restaurant+%26+Dining+Hall+Udaipur",

  // --- Hours ---
  hours: [
    { day: "Monday", time: "10:00 AM – 11:00 PM" },
    { day: "Tuesday", time: "10:00 AM – 11:00 PM" },
    { day: "Wednesday", time: "10:00 AM – 11:00 PM" },
    { day: "Thursday", time: "10:00 AM – 11:00 PM" },
    { day: "Friday", time: "10:00 AM – 11:00 PM" },
    { day: "Saturday", time: "10:00 AM – 11:30 PM" },
    { day: "Sunday", time: "10:00 AM – 11:30 PM" },
  ],
  hoursShort: "Open Daily · 10:00 AM – 11:00 PM",

  // --- Social ---
  social: {
    instagram: "https://instagram.com/shivalirestaurant",
    facebook: "https://facebook.com/shivalirestaurant",
    google: "https://www.google.com/search?q=Shivali+Restaurant+Udaipur",
  },

  // --- Ratings / Stats ---
  stats: {
    rating: 4.5,
    reviews: 1300,
    yearsServing: 15,
    dishes: 120,
    priceRange: "₹200–400",
  },

  // --- Hero Images (rotates in hero) ---
  heroImages: [
    "https://images.pexels.com/photos/5410418/pexels-photo-5410418.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/29148133/pexels-photo-29148133.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/8148149/pexels-photo-8148149.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  ],

  // --- About Section Images ---
  aboutImages: [
    "https://images.pexels.com/photos/18177440/pexels-photo-18177440.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  ],

  // --- Highlights ---
  highlights: [
    { icon: "Leaf", title: "100% Pure Veg", text: "Only vegetarian and Jain-friendly food, prepared with devotion." },
    { icon: "UtensilsCrossed", title: "Signature Gujarati Thali", text: "An unlimited royal thali with rotating seasonal specials." },
    { icon: "Flame", title: "Dal Baati Churma", text: "Rajasthani heritage plate cooked the traditional way." },
    { icon: "Users", title: "Family Dining", text: "Spacious hall with a warm, welcoming atmosphere." },
    { icon: "IndianRupee", title: "Reasonable Pricing", text: "Premium taste at family-friendly prices — ₹200–400." },
    { icon: "Sprout", title: "Fresh Ingredients", text: "Farm-fresh vegetables, hand-ground spices, daily preparation." },
    { icon: "Timer", title: "Quick Service", text: "Fast, attentive service without compromising quality." },
    { icon: "Star", title: "4.5★ · 1300+ Reviews", text: "Loved by locals, families and travelers across India." },
  ],

  // --- Featured Menu (Home page) ---
  featured: [
    {
      name: "Royal Gujarati Thali",
      category: "Gujarati",
      price: "₹320",
      image:
        "https://images.pexels.com/photos/29148133/pexels-photo-29148133.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      desc: "Unlimited thali with dal, kadhi, sabzi, roti, rice, farsan and sweet.",
    },
    {
      name: "Dal Baati Churma",
      category: "Rajasthani",
      price: "₹280",
      image:
        "https://images.pexels.com/photos/36388454/pexels-photo-36388454.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      desc: "Traditional wood-fired baati with panchmel dal and sweet churma.",
    },
    {
      name: "Paneer Butter Masala",
      category: "North Indian",
      price: "₹260",
      image:
        "https://images.pexels.com/photos/37295815/pexels-photo-37295815.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      desc: "Silky tomato-cashew gravy with fresh handmade paneer.",
    },
    {
      name: "Masala Dosa",
      category: "South Indian",
      price: "₹180",
      image:
        "https://images.pexels.com/photos/20422123/pexels-photo-20422123.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      desc: "Crisp golden dosa with spiced potato, sambhar and three chutneys.",
    },
    {
      name: "Veg Hakka Noodles",
      category: "Chinese",
      price: "₹200",
      image:
        "https://images.pexels.com/photos/31286788/pexels-photo-31286788.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      desc: "Wok-tossed noodles with garden vegetables and house sauces.",
    },
    {
      name: "Kaju Curry (Jain)",
      category: "Jain",
      price: "₹290",
      image:
        "https://images.pexels.com/photos/29685056/pexels-photo-29685056.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      desc: "Rich cashew gravy — no onion, no garlic — pure Jain preparation.",
    },
  ],

  // --- Full Menu (Menu page) ---
  menuCategories: [
    {
      id: "gujarati",
      name: "Gujarati",
      items: [
        { name: "Royal Gujarati Thali", price: "₹320", desc: "Unlimited — dal, kadhi, 2 sabzi, roti, rice, farsan, sweet.", image: "https://images.pexels.com/photos/29148133/pexels-photo-29148133.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Special Kathiyawadi Thali", price: "₹360", desc: "Fiery Kathiyawadi flavours with sev-tameta, ringan-bateta.", image: "https://images.pexels.com/photos/8148149/pexels-photo-8148149.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Undhiyu", price: "₹240", desc: "Winter classic — mixed vegetables slow-cooked with muthiya.", image: "https://images.pexels.com/photos/29685056/pexels-photo-29685056.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Khichdi & Kadhi", price: "₹180", desc: "Comforting moong khichdi with tangy Gujarati kadhi.", image: "https://images.pexels.com/photos/28674556/pexels-photo-28674556.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
      ],
    },
    {
      id: "rajasthani",
      name: "Rajasthani",
      items: [
        { name: "Dal Baati Churma", price: "₹280", desc: "Wood-fired baati, panchmel dal, sweet ghee churma.", image: "https://images.pexels.com/photos/36388454/pexels-photo-36388454.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Gatte ki Sabzi", price: "₹220", desc: "Gram flour dumplings in spiced yogurt gravy.", image: "https://images.pexels.com/photos/29685056/pexels-photo-29685056.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Ker Sangri", price: "₹250", desc: "Desert berries and beans with mustard tempering.", image: "https://images.pexels.com/photos/29148133/pexels-photo-29148133.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
      ],
    },
    {
      id: "north-indian",
      name: "North Indian",
      items: [
        { name: "Paneer Butter Masala", price: "₹260", desc: "Silky tomato-cashew gravy, fresh paneer.", image: "https://images.pexels.com/photos/37295815/pexels-photo-37295815.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Kadai Paneer", price: "₹270", desc: "Paneer tossed with bell peppers, freshly-ground masala.", image: "https://images.pexels.com/photos/29685056/pexels-photo-29685056.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Chole Bhature", price: "₹180", desc: "Spiced chickpeas with fluffy fried bhature.", image: "https://images.pexels.com/photos/36388454/pexels-photo-36388454.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Assorted Bread Basket", price: "₹120", desc: "Naan, tandoori roti, laccha paratha, kulcha.", image: "https://images.pexels.com/photos/28674556/pexels-photo-28674556.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
      ],
    },
    {
      id: "south-indian",
      name: "South Indian",
      items: [
        { name: "Masala Dosa", price: "₹180", desc: "Crisp dosa, spiced potato, sambhar, three chutneys.", image: "https://images.pexels.com/photos/20422123/pexels-photo-20422123.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Idli Sambhar", price: "₹140", desc: "Steamed idli, hot sambhar, coconut chutney.", image: "https://images.pexels.com/photos/20422123/pexels-photo-20422123.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Uttapam", price: "₹160", desc: "Thick pancake with tomato, onion, capsicum.", image: "https://images.pexels.com/photos/20422123/pexels-photo-20422123.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
      ],
    },
    {
      id: "chinese",
      name: "Chinese",
      items: [
        { name: "Veg Hakka Noodles", price: "₹200", desc: "Wok-tossed noodles, garden vegetables.", image: "https://images.pexels.com/photos/31286788/pexels-photo-31286788.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Veg Manchurian", price: "₹220", desc: "Fried veg balls in tangy Indo-Chinese sauce.", image: "https://images.pexels.com/photos/31286788/pexels-photo-31286788.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Schezwan Fried Rice", price: "₹210", desc: "Rice tossed in spicy schezwan sauce.", image: "https://images.pexels.com/photos/31286788/pexels-photo-31286788.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
      ],
    },
    {
      id: "fast-food",
      name: "Fast Food",
      items: [
        { name: "Pav Bhaji", price: "₹160", desc: "Buttery bhaji with soft pav and onions.", image: "https://images.pexels.com/photos/36388454/pexels-photo-36388454.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Cheese Grilled Sandwich", price: "₹140", desc: "Loaded sandwich with cheese, veggies, chutney.", image: "https://images.pexels.com/photos/28674556/pexels-photo-28674556.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Masala Fries", price: "₹120", desc: "Golden fries tossed in house masala.", image: "https://images.pexels.com/photos/31286788/pexels-photo-31286788.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
      ],
    },
    {
      id: "jain",
      name: "Jain",
      items: [
        { name: "Kaju Curry (Jain)", price: "₹290", desc: "Rich cashew gravy — no onion, no garlic.", image: "https://images.pexels.com/photos/29685056/pexels-photo-29685056.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Jain Thali", price: "₹340", desc: "Complete satvik thali prepared Jain-style.", image: "https://images.pexels.com/photos/8148149/pexels-photo-8148149.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Paneer Kofta (Jain)", price: "₹270", desc: "Soft koftas in creamy tomato gravy, Jain style.", image: "https://images.pexels.com/photos/37295815/pexels-photo-37295815.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
      ],
    },
    {
      id: "desserts",
      name: "Desserts",
      items: [
        { name: "Gulab Jamun (2 pc)", price: "₹80", desc: "Warm jamuns soaked in cardamom syrup.", image: "https://images.pexels.com/photos/34153206/pexels-photo-34153206.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Coconut Laddu", price: "₹60", desc: "Traditional coconut sweet, house-made daily.", image: "https://images.pexels.com/photos/34153206/pexels-photo-34153206.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
        { name: "Rasmalai", price: "₹110", desc: "Soft chenna patties in saffron milk.", image: "https://images.pexels.com/photos/34153206/pexels-photo-34153206.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" },
      ],
    },
  ],

  // --- Gallery ---
  gallery: [
    "https://images.pexels.com/photos/5410418/pexels-photo-5410418.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/29148133/pexels-photo-29148133.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/8148149/pexels-photo-8148149.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/36388454/pexels-photo-36388454.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/37295815/pexels-photo-37295815.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/20422123/pexels-photo-20422123.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/31286788/pexels-photo-31286788.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/29685056/pexels-photo-29685056.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/34153206/pexels-photo-34153206.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/28674556/pexels-photo-28674556.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "https://images.pexels.com/photos/18177440/pexels-photo-18177440.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  ],

  // --- Testimonials ---
  testimonials: [
    {
      name: "Ananya Sharma",
      city: "Mumbai",
      rating: 5,
      text: "The Gujarati thali was hands-down the best I've had outside home. Warm service, spotless hall, and the churma is unforgettable.",
      initial: "AS",
    },
    {
      name: "Rohit Mehta",
      city: "Ahmedabad",
      rating: 5,
      text: "Dal Baati was fired to perfection. Prices are honest and the family atmosphere is perfect for Udaipur evenings.",
      initial: "RM",
    },
    {
      name: "Kavya Iyer",
      city: "Bengaluru",
      rating: 5,
      text: "Rare to find genuine Jain food this delicious. The kaju curry and masala dosa were flawless. Highly recommend.",
      initial: "KI",
    },
    {
      name: "Vikram Rathore",
      city: "Jaipur",
      rating: 5,
      text: "A true Rajasthani-Gujarati experience. The staff treated us like family. We'll be back every Udaipur trip.",
      initial: "VR",
    },
    {
      name: "Neha Patel",
      city: "Surat",
      rating: 4,
      text: "Loved the Kathiyawadi thali. Everything was fresh and hot. Excellent value for money.",
      initial: "NP",
    },
  ],

  // --- SEO ---
  seo: {
    keywords: [
      "Shivali Restaurant Udaipur",
      "best Gujarati thali Udaipur",
      "Dal Baati Udaipur",
      "pure veg restaurant Udaipur",
      "family restaurant Chetak Circle",
      "Madhuban restaurant Udaipur",
      "Jain food Udaipur",
      "North Indian restaurant Udaipur",
      "South Indian Udaipur",
      "Chinese food Udaipur",
    ],
    ogImage:
      "https://images.pexels.com/photos/5410418/pexels-photo-5410418.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },

  // --- Section toggles ---
  sections: {
    hero: true,
    about: true,
    highlights: true,
    featured: true,
    galleryPreview: true,
    testimonials: true,
    location: true,
    cta: true,
  },

  // --- Animation ---
  animation: {
    baseDuration: 0.7,
    stagger: 0.08,
  },
};

export default siteConfig;
