import {
  BadgeCheck,
  BriefcaseBusiness,
  Cpu,
  Gamepad2,
  Headphones,
  Laptop,
  Monitor,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench
} from "lucide-react";

export const categories = [
  { name: "Refurbished Laptops", count: "92", icon: Laptop, tone: "from-blue-500 to-cyan-400" },
  { name: "New Laptops", count: "48", icon: Sparkles, tone: "from-violet-500 to-blue-500" },
  { name: "Gaming Laptops", count: "36", icon: Gamepad2, tone: "from-fuchsia-500 to-red-500" },
  { name: "Workstations", count: "24", icon: Cpu, tone: "from-slate-800 to-blue-600" },
  { name: "MacBooks", count: "18", icon: BadgeCheck, tone: "from-zinc-900 to-zinc-500" },
  { name: "Desktop PCs", count: "30", icon: Monitor, tone: "from-cyan-500 to-emerald-400" },
  { name: "Accessories", count: "66", icon: Headphones, tone: "from-amber-500 to-pink-500" },
  { name: "Corporate Deals", count: "Bulk", icon: BriefcaseBusiness, tone: "from-indigo-500 to-sky-500" }
];

export const products = [
  {
    id: "latitude-7420",
    name: "Dell Latitude 7420 Pro",
    category: "Business",
    condition: "Certified Refurbished",
    processor: "Intel i7 11th Gen",
    memory: "16GB RAM",
    storage: "512GB SSD",
    display: "14 FHD",
    price: 38999,
    mrp: 89999,
    rating: 4.8,
    badge: "Best Seller",
    stock: "14 left",
    battery: "91%",
    score: 92,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=82"
  },
  {
    id: "macbook-air-m2",
    name: "MacBook Air M2 Silver",
    category: "MacBook",
    condition: "Open Box",
    processor: "Apple M2",
    memory: "8GB Unified",
    storage: "256GB SSD",
    display: "13.6 Liquid Retina",
    price: 78999,
    mrp: 99900,
    rating: 4.9,
    badge: "Premium Pick",
    stock: "7 left",
    battery: "96%",
    score: 95,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=82"
  },
  {
    id: "legion-5",
    name: "Lenovo Legion 5 RTX",
    category: "Gaming",
    condition: "New",
    processor: "Ryzen 7 7840HS",
    memory: "16GB DDR5",
    storage: "1TB NVMe",
    display: "16 165Hz",
    price: 119990,
    mrp: 146990,
    rating: 4.7,
    badge: "RTX Deal",
    stock: "9 left",
    battery: "100%",
    score: 98,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=82"
  },
  {
    id: "zbook-studio",
    name: "HP ZBook Studio G8",
    category: "Workstation",
    condition: "Certified Refurbished",
    processor: "Intel i9",
    memory: "32GB RAM",
    storage: "1TB SSD",
    display: "15.6 4K",
    price: 96500,
    mrp: 229000,
    rating: 4.8,
    badge: "Creator Ready",
    stock: "5 left",
    battery: "88%",
    score: 96,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=900&q=82"
  },
  {
    id: "thinkpad-x1",
    name: "ThinkPad X1 Carbon",
    category: "Business",
    condition: "Certified Refurbished",
    processor: "Intel i7 12th Gen",
    memory: "16GB RAM",
    storage: "1TB SSD",
    display: "14 2.8K",
    price: 74999,
    mrp: 182000,
    rating: 4.9,
    badge: "Executive",
    stock: "11 left",
    battery: "93%",
    score: 94,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=82"
  },
  {
    id: "student-elitebook",
    name: "HP EliteBook Student Kit",
    category: "Student",
    condition: "Certified Refurbished",
    processor: "Intel i5 10th Gen",
    memory: "8GB RAM",
    storage: "256GB SSD",
    display: "14 FHD",
    price: 24999,
    mrp: 69000,
    rating: 4.6,
    badge: "Value",
    stock: "22 left",
    battery: "89%",
    score: 86,
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=82"
  }
];

export const trust = [
  { label: "1-year warranty", value: "Included", icon: ShieldCheck },
  { label: "Free delivery", value: "India-wide", icon: Truck },
  { label: "48-point QC", value: "Certified", icon: Wrench },
  { label: "4.9 customer rating", value: "Verified", icon: BadgeCheck }
];

export const brands = ["Apple", "Dell", "HP", "Lenovo", "Asus", "Acer", "MSI", "Samsung"];
