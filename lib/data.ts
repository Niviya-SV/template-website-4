export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
/** Prefix a public asset path so it works under a GitHub Pages repository subpath. */
export const asset = (p: string) => `${BASE_PATH}${p.startsWith("/") ? p : `/${p}`}`;
/** File extension of the images you add to public/images (jpg, png, webp...). */
export const IMAGE_EXT = "jpg";
export const img = (name: string) => asset(`/images/${name}.${IMAGE_EXT}`);
export const imgLabel = (name: string) => `public/images/${name}.${IMAGE_EXT}`;

export const NAV = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export type Category = "Starters" | "Pasta" | "Main Course" | "Desserts" | "Beverages";
export const CATEGORIES: Category[] = ["Starters", "Pasta", "Main Course", "Desserts", "Beverages"];

export interface Dish { id: string; category: Category; name: string; description: string; price: number; image: string }

export const DISHES: Dish[] = [
  { id: "burrata", category: "Starters", name: "Burrata e Pomodoro", description: "Puglian burrata, heirloom tomatoes, basil oil and aged balsamic.", price: 18, image: "burrata" },
  { id: "bruschetta", category: "Starters", name: "Truffle Mushroom Bruschetta", description: "Grilled sourdough, wild mushrooms, black truffle and thyme.", price: 16, image: "bruschetta" },
  { id: "antipasto", category: "Starters", name: "Classic Italian Antipasto", description: "Cured meats, marinated vegetables, aged pecorino and warm focaccia.", price: 22, image: "antipasto" },
  { id: "tagliatelle", category: "Pasta", name: "Creamy Truffle Tagliatelle", description: "Fresh egg tagliatelle, parmigiano cream and shaved summer truffle.", price: 29, image: "tagliatelle" },
  { id: "ravioli", category: "Pasta", name: "Handmade Ravioli", description: "Ricotta and spinach parcels, brown butter, sage and toasted hazelnut.", price: 26, image: "ravioli" },
  { id: "aglio", category: "Pasta", name: "Spaghetti Aglio e Olio", description: "Bronze-cut spaghetti, slow-warmed garlic, chilli and Ligurian olive oil.", price: 21, image: "aglio" },
  { id: "tenderloin", category: "Main Course", name: "Herb-Crusted Tenderloin", description: "Beef tenderloin, rosemary crust, potato pavé and red wine jus.", price: 48, image: "tenderloin" },
  { id: "chicken", category: "Main Course", name: "Tuscan Grilled Chicken", description: "Free-range chicken, lemon, garlic confit and charred rosemary.", price: 34, image: "chicken" },
  { id: "risotto", category: "Main Course", name: "Wild Mushroom Risotto", description: "Carnaroli rice, porcini, mascarpone and parmigiano reggiano.", price: 32, image: "risotto" },
  { id: "tiramisu", category: "Desserts", name: "Classic Tiramisu", description: "Espresso-soaked savoiardi, mascarpone cream and bitter cocoa.", price: 14, image: "tiramisu" },
  { id: "panna", category: "Desserts", name: "Vanilla Panna Cotta", description: "Madagascan vanilla cream with a warm berry compote.", price: 13, image: "panna" },
  { id: "fondant", category: "Desserts", name: "Chocolate Fondant", description: "Dark chocolate centre, salted caramel and hazelnut gelato.", price: 15, image: "fondant" },
  { id: "espresso", category: "Beverages", name: "Italian Espresso", description: "Single-origin beans, roasted in small batches and pulled to order.", price: 5, image: "espresso" },
  { id: "citrus", category: "Beverages", name: "Fresh Citrus Cooler", description: "Blood orange, lemon and sparkling water over rosemary ice.", price: 9, image: "citrus" },
  { id: "mocktail", category: "Beverages", name: "Signature Mocktail", description: "Pomegranate, basil and elderflower with a sparkling finish.", price: 11, image: "mocktail" },
];

export const SIGNATURE = {
  name: "Tagliatelle al Tartufo Nero",
  description:
    "Our chef's most requested dish: silken tagliatelle rolled each morning, finished tableside with a parmigiano cream and shavings of black winter truffle. Simple on paper, exacting on the plate.",
  ingredients: ["Hand-rolled egg pasta", "Black Norcia truffle", "24-month parmigiano", "Cultured butter", "Cracked pepper"],
};

export const GALLERY = [
  { src: "g-dining", caption: "The main dining room", w: "w-[78vw] md:w-[38vw]", h: "h-[52vh]" },
  { src: "g-candle", caption: "Candlelit tables", w: "w-[62vw] md:w-[24vw]", h: "h-[62vh]" },
  { src: "g-chef", caption: "The pass, mid-service", w: "w-[78vw] md:w-[34vw]", h: "h-[44vh]" },
  { src: "g-dish", caption: "Plated by hand", w: "w-[62vw] md:w-[26vw]", h: "h-[58vh]" },
  { src: "g-bar", caption: "The bar after dark", w: "w-[78vw] md:w-[36vw]", h: "h-[48vh]" },
];

export const TESTIMONIALS = [
  { quote: "The tagliatelle alone is worth the journey. Every course arrived like a small, perfectly timed performance.", name: "Alessandra Moretti", role: "Food writer", rating: 5 },
  { quote: "We celebrated our anniversary here. Candlelight, impeccable service, and a tiramisu I still think about weeks later.", name: "Daniel & Priya Rao", role: "Anniversary dinner", rating: 5 },
  { quote: "Refined without being stuffy. The wine pairing was thoughtful and the staff made us feel genuinely welcome.", name: "James Whitfield", role: "Dined with colleagues", rating: 5 },
];

export const CONTACT = {
  address: ["14 Via dei Giardini", "Bellmont Quarter, Sample City 40100"],
  email: "reservations@maisonelise.example",
  phone: "+1 (555) 014-2290",
  hours: [
    { days: "Tuesday to Thursday", time: "5:30 pm – 10:00 pm" },
    { days: "Friday and Saturday", time: "5:30 pm – 11:30 pm" },
    { days: "Sunday", time: "12:00 pm – 9:00 pm" },
    { days: "Monday", time: "Closed" },
  ],
  social: [
    { name: "Instagram", href: "https://instagram.com" },
    { name: "Facebook", href: "https://facebook.com" },
    { name: "X", href: "https://x.com" },
  ],
};
