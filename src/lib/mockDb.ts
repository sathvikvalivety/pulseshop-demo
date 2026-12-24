export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  badge: string;
  description: string;
}

export interface DemoUser {
  id: string;
  username: string;
  email: string;
  role: string;
  displayName: string;
}

export interface DemoOrder {
  id: string;
  customer: string;
  item: string;
  total: number;
  status: string;
}

export const DEMO_PRODUCTS: Product[] = [
  {
    id: 101,
    name: "Pulse Watch Series 5",
    category: "Wearables",
    price: 249,
    badge: "Bestseller",
    description: "Titanium bezel, 7-day battery, optical heart-rate array.",
  },
  {
    id: 102,
    name: "AeroBuds Pro Studio",
    category: "Audio",
    price: 179,
    badge: "New",
    description: "Adaptive ANC wireless earbuds with spatial audio staging.",
  },
  {
    id: 103,
    name: "KeyDeck 75 Mechanical",
    category: "Peripherals",
    price: 139,
    badge: "Limited",
    description: "Hot-swappable gasket mount wireless mechanical keyboard.",
  },
  {
    id: 104,
    name: "VoltPad GaN 140W",
    category: "Power",
    price: 89,
    badge: "Popular",
    description: "Triple USB-C gallium nitride fast charging travel hub.",
  },
  {
    id: 105,
    name: "LumenBar Monitor Light",
    category: "Desk",
    price: 69,
    badge: "Value",
    description: "Asymmetric glare-free LED task lamp with wireless dial.",
  },
  {
    id: 106,
    name: "VaultSSD 2TB NVMe",
    category: "Storage",
    price: 159,
    badge: "Fast",
    description: "Pocket USB4 external drive rated at 3,200 MB/s reads.",
  },
];

export const DEMO_USERS: Record<string, DemoUser> = {
  "1": {
    id: "1",
    username: "demo",
    email: "demo@pulseshop.example",
    role: "customer",
    displayName: "Demo Shopper",
  },
  "2": {
    id: "2",
    username: "alex",
    email: "alex@pulseshop.example",
    role: "support",
    displayName: "Alex Rivera",
  },
};

export const DEMO_ORDERS: DemoOrder[] = [
  { id: "1001", customer: "Demo Shopper", item: "Pulse Watch Series 5", total: 249, status: "Shipped" },
  { id: "1002", customer: "Alex Rivera", item: "AeroBuds Pro Studio", total: 179, status: "Processing" },
  { id: "1003", customer: "Samira Patel", item: "KeyDeck 75 Mechanical", total: 139, status: "Delivered" },
];

export function demoFixturesEnabled(): boolean {
  // Defaults to true for demo convenience; set ENABLE_DEMO_FIXTURES=false on Vercel after demo.
  return (process.env.ENABLE_DEMO_FIXTURES ?? "true").toLowerCase() !== "false";
}
