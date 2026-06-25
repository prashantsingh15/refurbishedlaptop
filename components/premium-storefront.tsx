"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgePercent,
  Check,
  ChevronDown,
  Heart,
  LayoutGrid,
  Menu,
  Mic,
  Minus,
  Moon,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  User,
  X,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { brands, categories, products, trust } from "@/lib/store-data";

type Product = (typeof products)[number];

const filters = ["Apple", "Dell", "HP", "Lenovo", "Intel i7", "16GB RAM", "512GB SSD", "In Stock"];
const formatPrice = (price: number) => `Rs. ${price.toLocaleString("en-IN")}`;

export default function PremiumStorefront() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [query, setQuery] = useState("");
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [cart, setCart] = useState<Record<string, number>>({ "latitude-7420": 1 });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return products;
    return products.filter((product) =>
      [product.name, product.category, product.condition, product.processor, product.memory, product.storage]
        .join(" ")
        .toLowerCase()
        .includes(normalized)
    );
  }, [query]);

  const cartItems = products.filter((product) => cart[product.id]);
  const cartTotal = cartItems.reduce((total, product) => total + product.price * cart[product.id], 0);
  const cartCount = Object.values(cart).reduce((total, count) => total + count, 0);

  const addToCart = (product: Product) => {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] ?? 0) + 1 }));
    setCartOpen(true);
  };

  const toggleList = (id: string, list: string[], setter: (value: string[]) => void, limit?: number) => {
    if (list.includes(id)) {
      setter(list.filter((item) => item !== id));
      return;
    }
    setter(limit ? [id, ...list].slice(0, limit) : [id, ...list]);
  };

  return (
    <main className="min-h-screen noise bg-mist text-ink transition-colors duration-300 dark:bg-ink dark:text-white">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Store",
            name: "Nme Advance Solution",
            description: "Premium new and certified refurbished laptop ecommerce store.",
            areaServed: "India",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Laptop catalog",
              itemListElement: products.map((product) => ({
                "@type": "Offer",
                name: product.name,
                price: product.price,
                priceCurrency: "INR",
                availability: "https://schema.org/InStock"
              }))
            }
          })
        }}
      />

      <Header
        cartCount={cartCount}
        compareCount={compare.length}
        dark={dark}
        menuOpen={menuOpen}
        query={query}
        setCartOpen={setCartOpen}
        setDark={setDark}
        setMenuOpen={setMenuOpen}
        setQuery={setQuery}
      />

      <section className="mx-auto grid min-h-[88vh] w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-20 pt-28 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-zinc-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/10 dark:text-zinc-200">
            <Sparkles className="h-4 w-4 text-electric" />
            2026 premium tech store for new and renewed devices
          </div>
          <h1 className="max-w-4xl text-5xl font-semibold tracking-normal text-ink dark:text-white sm:text-6xl lg:text-7xl">
            Nme Advance Solution
            <span className="block bg-gradient-to-r from-electric via-violet-500 to-cyanSoft bg-clip-text text-transparent">
              laptops with proof, polish and warranty.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
            Shop certified refurbished laptops, new gaming machines, MacBooks, workstations and desktop setups with transparent quality checks, EMI support and fast delivery.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#products" className="focus-ring group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-1 hover:bg-electric dark:bg-white dark:text-ink">
              Shop premium deals
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <button onClick={() => setQuickView(products[1])} className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white/75 px-6 py-4 text-sm font-semibold text-ink backdrop-blur transition hover:-translate-y-1 hover:border-electric/40 dark:border-white/10 dark:bg-white/10 dark:text-white">
              View MacBook offer
            </button>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {trust.map((item) => (
              <div key={item.label} className="glass rounded-2xl p-4">
                <item.icon className="mb-3 h-5 w-5 text-electric" />
                <p className="text-sm font-semibold">{item.value}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="relative" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
          <div className="absolute left-4 top-8 z-10 glass animate-float rounded-2xl p-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Quality score</p>
            <p className="mt-1 text-3xl font-semibold">98<span className="text-base text-electric">/100</span></p>
          </div>
          <div className="absolute bottom-10 right-2 z-10 glass rounded-2xl p-4 shadow-glow">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Today only</p>
            <p className="mt-1 text-lg font-semibold">Free delivery + warranty</p>
          </div>
          <div className="premium-border rounded-[2rem] bg-white/60 p-3 shadow-lift dark:bg-white/10">
            <Image
              alt="Premium laptop open on a desk"
              className="h-[520px] w-full rounded-[1.5rem] object-cover"
              height={720}
              priority
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=86"
              width={900}
            />
          </div>
        </motion.div>
      </section>

      <section className="reveal mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" id="categories">
        <SectionTitle eyebrow="Shop by category" title="Every device type, arranged for fast decisions." action="Explore all" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((category) => (
            <a key={category.name} href="#products" className="premium-border group rounded-3xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lift dark:bg-white/10">
              <div className={`mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${category.tone} text-white shadow-lg`}>
                <category.icon className="h-6 w-6" />
              </div>
              <p className="font-semibold">{category.name}</p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{category.count} products</p>
            </a>
          ))}
        </div>
      </section>

      <section className="reveal mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8" id="products">
        <div className="glass mb-6 rounded-3xl p-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-medium text-electric">AI powered catalog</p>
              <h2 className="text-3xl font-semibold">Featured products</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button key={filter} onClick={() => setQuery(filter)} className="focus-ring rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium transition hover:border-electric hover:text-electric dark:border-white/10 dark:bg-white/10">
                  {filter}
                </button>
              ))}
              <button className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-ink">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              inCompare={compare.includes(product.id)}
              inWishlist={wishlist.includes(product.id)}
              onAdd={() => addToCart(product)}
              onCompare={() => toggleList(product.id, compare, setCompare, 3)}
              onQuickView={() => setQuickView(product)}
              onWishlist={() => toggleList(product.id, wishlist, setWishlist)}
            />
          ))}
        </div>
      </section>

      <FeatureBands />
      <ComparisonTable />
      <QualityProcess />
      <SocialProof />
      <Newsletter />
      <Footer />
      <BottomNav cartCount={cartCount} setCartOpen={setCartOpen} />

      <AnimatePresence>
        {cartOpen && (
          <CartDrawer
            cart={cart}
            cartItems={cartItems}
            cartTotal={cartTotal}
            setCart={setCart}
            setCartOpen={setCartOpen}
          />
        )}
        {quickView && <QuickView product={quickView} onClose={() => setQuickView(null)} onAdd={() => addToCart(quickView)} />}
      </AnimatePresence>
    </main>
  );
}

function Header(props: {
  cartCount: number;
  compareCount: number;
  dark: boolean;
  menuOpen: boolean;
  query: string;
  setCartOpen: (open: boolean) => void;
  setDark: (dark: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setQuery: (query: string) => void;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/50 bg-white/72 backdrop-blur-2xl dark:border-white/10 dark:bg-ink/72">
      <div className="mx-auto flex h-20 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button className="focus-ring rounded-full p-3 transition hover:bg-zinc-100 lg:hidden dark:hover:bg-white/10" onClick={() => props.setMenuOpen(!props.menuOpen)} aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
        <a href="#" className="flex min-w-fit items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink text-white shadow-glow dark:bg-white dark:text-ink">N</span>
          <span className="hidden text-sm font-semibold leading-tight sm:block">
            Nme Advance
            <span className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">Solution</span>
          </span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {["Shop", "Gaming", "MacBooks", "Corporate", "Support"].map((item) => (
            <a key={item} href={item === "Support" ? "#support" : "#products"} className="focus-ring rounded-full px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-ink dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white">
              {item}
            </a>
          ))}
          <button className="focus-ring group inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition hover:bg-zinc-100 dark:hover:bg-white/10">
            Categories <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
          </button>
        </nav>
        <label className="ml-auto hidden min-w-0 flex-1 items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-3 shadow-sm md:flex dark:border-white/10 dark:bg-white/10">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            aria-label="Search products"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-400"
            placeholder="Search laptops, specs, brands..."
            value={props.query}
            onChange={(event) => props.setQuery(event.target.value)}
          />
          <Mic className="h-4 w-4 text-electric" />
        </label>
        <IconButton label="Compare products">
          <LayoutGrid className="h-5 w-5" />
          {props.compareCount > 0 && <Badge count={props.compareCount} />}
        </IconButton>
        <button className="focus-ring hidden rounded-full p-3 transition hover:bg-zinc-100 sm:block dark:hover:bg-white/10" aria-label="Account">
          <User className="h-5 w-5" />
        </button>
        <button className="focus-ring rounded-full p-3 transition hover:bg-zinc-100 dark:hover:bg-white/10" onClick={() => props.setDark(!props.dark)} aria-label="Toggle dark mode">
          {props.dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>
        <button className="focus-ring relative rounded-full bg-ink p-3 text-white shadow-glow transition hover:-translate-y-0.5 dark:bg-white dark:text-ink" onClick={() => props.setCartOpen(true)} aria-label="Open cart">
          <ShoppingBag className="h-5 w-5" />
          {props.cartCount > 0 && <Badge count={props.cartCount} />}
        </button>
      </div>
      {props.menuOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 lg:hidden dark:border-white/10 dark:bg-ink">
          <div className="grid gap-2">
            {["Shop", "Latest Arrivals", "Best Sellers", "Corporate Deals", "Warranty"].map((item) => (
              <a
                key={item}
                href={item === "Warranty" ? "#support" : "#products"}
                onClick={() => props.setMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-white/10"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function ProductCard(props: {
  product: Product;
  index: number;
  inCompare: boolean;
  inWishlist: boolean;
  onAdd: () => void;
  onCompare: () => void;
  onQuickView: () => void;
  onWishlist: () => void;
}) {
  const discount = Math.round((1 - props.product.price / props.product.mrp) * 100);
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay: props.index * 0.04 }}
      className="premium-border group overflow-hidden rounded-3xl bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lift dark:bg-white/10"
    >
      <div className="relative overflow-hidden rounded-[1.35rem] bg-zinc-100 dark:bg-white/10">
        <Image alt={props.product.name} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" height={520} src={props.product.image} width={700} />
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-ink">{props.product.badge}</span>
          <span className="rounded-full bg-electric px-3 py-1 text-xs font-semibold text-white">-{discount}%</span>
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button onClick={props.onWishlist} className={`focus-ring rounded-full p-3 backdrop-blur transition ${props.inWishlist ? "bg-red-500 text-white" : "bg-white/85 text-ink hover:bg-white"}`} aria-label="Add to wishlist">
            <Heart className="h-4 w-4" fill={props.inWishlist ? "currentColor" : "none"} />
          </button>
          <button onClick={props.onCompare} className={`focus-ring rounded-full p-3 backdrop-blur transition ${props.inCompare ? "bg-electric text-white" : "bg-white/85 text-ink hover:bg-white"}`} aria-label="Compare product">
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-electric">{props.product.condition}</p>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-500">
            <Star className="h-4 w-4" fill="currentColor" /> {props.product.rating}
          </span>
        </div>
        <h3 className="mt-2 text-xl font-semibold">{props.product.name}</h3>
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-zinc-600 dark:text-zinc-300">
          {[props.product.processor, props.product.memory, props.product.storage, props.product.display].map((spec) => (
            <span key={spec} className="rounded-2xl bg-zinc-100 px-3 py-2 dark:bg-white/10">{spec}</span>
          ))}
        </div>
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-2xl font-semibold">{formatPrice(props.product.price)}</p>
            <p className="text-sm text-zinc-500 line-through">{formatPrice(props.product.mrp)}</p>
          </div>
          <p className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">{props.product.stock}</p>
        </div>
        <div className="mt-5 grid grid-cols-[1fr_auto] gap-2">
          <button onClick={props.onAdd} className="focus-ring rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-electric dark:bg-white dark:text-ink">Add to cart</button>
          <button onClick={props.onQuickView} className="focus-ring rounded-full border border-zinc-200 px-4 py-3 text-sm font-semibold transition hover:border-electric hover:text-electric dark:border-white/10">View</button>
        </div>
      </div>
    </motion.article>
  );
}

function FeatureBands() {
  return (
    <section className="reveal mx-auto grid max-w-7xl gap-5 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
      {[
        ["Gaming Collection", "RTX-ready machines with thermal headroom and 165Hz displays.", "from-fuchsia-600 to-red-500"],
        ["Business Fleet", "Bulk-ready Latitude, EliteBook and ThinkPad devices with GST invoicing.", "from-zinc-900 to-blue-600"],
        ["Student Essentials", "Reliable daily laptops with SSD speed, webcam checks and warranty.", "from-cyan-500 to-emerald-400"]
      ].map(([title, text, tone]) => (
        <article key={title} className={`min-h-72 overflow-hidden rounded-3xl bg-gradient-to-br ${tone} p-7 text-white shadow-lift`}>
          <div className="mb-20 inline-flex rounded-full bg-white/18 px-3 py-1 text-xs font-semibold backdrop-blur">Curated edit</div>
          <h2 className="text-3xl font-semibold">{title}</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/82">{text}</p>
        </article>
      ))}
    </section>
  );
}

function ComparisonTable() {
  return (
    <section className="reveal mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionTitle eyebrow="Compare" title="Pick by real buying signals." action="Build comparison" />
      <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/10">
        {[
          ["Model", "Latitude 7420 Pro", "MacBook Air M2", "Legion 5 RTX"],
          ["Best for", "Corporate teams", "Creators and travel", "Gaming and rendering"],
          ["Warranty", "1 year included", "6 months included", "1 year brand warranty"],
          ["Battery health", "91%", "96%", "100%"],
          ["Performance score", "92/100", "95/100", "98/100"]
        ].map((row) => (
          <div key={row[0]} className="grid min-w-[720px] grid-cols-4 border-b border-zinc-100 last:border-b-0 dark:border-white/10">
            {row.map((cell, index) => (
              <div key={cell} className={`p-4 text-sm ${index === 0 ? "font-semibold text-zinc-500 dark:text-zinc-400" : "font-medium"}`}>{cell}</div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function QualityProcess() {
  return (
    <section className="reveal bg-white/70 py-16 dark:bg-white/[0.04]" id="support">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Certified refurbishing" title="A transparent 48-point quality check before dispatch." action="Warranty details" />
        <div className="grid gap-4 md:grid-cols-4">
          {["Diagnostics", "Cosmetic grading", "Battery benchmark", "Secure packing"].map((step, index) => (
            <div key={step} className="glass rounded-3xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-sm font-semibold text-white dark:bg-white dark:text-ink">{index + 1}</span>
              <h3 className="mt-8 text-lg font-semibold">{step}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">Every unit is inspected, benchmarked, cleaned and verified by technicians before it reaches your desk.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="reveal mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white py-6 dark:border-white/10 dark:bg-white/10">
        <div className="flex w-max animate-marquee gap-10 px-6 text-xl font-semibold text-zinc-400">
          {[...brands, ...brands].map((brand, index) => <span key={`${brand}-${index}`}>{brand}</span>)}
        </div>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {[
          ["The condition grading was honest, delivery was quick, and the laptop felt almost new.", "Startup founder"],
          ["We purchased a 22-laptop office batch with warranty documentation and smooth invoicing.", "Operations lead"],
          ["The gaming laptop recommendation was precise. Thermals, display and price were spot on.", "Design student"]
        ].map(([quote, role]) => (
          <blockquote key={role} className="rounded-3xl bg-white p-7 shadow-sm dark:bg-white/10">
            <div className="mb-5 flex text-amber-500">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4" fill="currentColor" />)}</div>
            <p className="leading-7 text-zinc-700 dark:text-zinc-200">&ldquo;{quote}&rdquo;</p>
            <footer className="mt-5 text-sm font-semibold text-electric">{role}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="reveal mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] bg-ink p-8 text-white shadow-lift dark:bg-white dark:text-ink lg:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-cyanSoft dark:text-electric">Deals, drops and bulk pricing</p>
            <h2 className="mt-3 text-4xl font-semibold">Get the next verified laptop deal before it sells out.</h2>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row">
            <input className="focus-ring min-h-14 flex-1 rounded-full border border-white/10 bg-white/10 px-5 text-sm outline-none placeholder:text-white/55 dark:border-zinc-200 dark:bg-zinc-100 dark:placeholder:text-zinc-500" placeholder="Email address" aria-label="Email address" />
            <button className="focus-ring rounded-full bg-white px-6 py-4 text-sm font-semibold text-ink transition hover:-translate-y-0.5 dark:bg-ink dark:text-white">Notify me</button>
          </form>
        </div>
      </div>
    </section>
  );
}

function CartDrawer(props: {
  cart: Record<string, number>;
  cartItems: Product[];
  cartTotal: number;
  setCart: (cart: Record<string, number>) => void;
  setCartOpen: (open: boolean) => void;
}) {
  const updateQuantity = (id: string, next: number) => {
    const updated = { ...props.cart };
    if (next <= 0) delete updated[id];
    else updated[id] = next;
    props.setCart(updated);
  };

  return (
    <motion.aside className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white p-5 shadow-2xl dark:bg-zinc-950" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }}>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Your cart</h2>
        <button className="focus-ring rounded-full p-3 hover:bg-zinc-100 dark:hover:bg-white/10" onClick={() => props.setCartOpen(false)} aria-label="Close cart"><X className="h-5 w-5" /></button>
      </div>
      <div className="mt-5 rounded-2xl bg-zinc-100 p-4 dark:bg-white/10">
        <div className="mb-3 flex items-center justify-between text-sm font-medium">
          <span>Free delivery progress</span>
          <span>{Math.min(100, Math.round((props.cartTotal / 50000) * 100))}%</span>
        </div>
        <div className="h-2 rounded-full bg-white dark:bg-zinc-800">
          <div className="h-2 rounded-full bg-gradient-to-r from-electric to-cyanSoft" style={{ width: `${Math.min(100, (props.cartTotal / 50000) * 100)}%` }} />
        </div>
      </div>
      <div className="mt-5 space-y-4">
        {props.cartItems.map((product) => (
          <div key={product.id} className="flex gap-4 rounded-3xl border border-zinc-200 p-3 dark:border-white/10">
            <Image alt={product.name} src={product.image} className="h-20 w-20 rounded-2xl object-cover" height={96} width={96} />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{product.name}</p>
              <p className="mt-1 text-sm text-zinc-500">{formatPrice(product.price)}</p>
              <div className="mt-3 flex w-fit items-center rounded-full border border-zinc-200 dark:border-white/10">
                <button className="p-2" onClick={() => updateQuantity(product.id, props.cart[product.id] - 1)} aria-label="Decrease quantity"><Minus className="h-4 w-4" /></button>
                <span className="px-3 text-sm font-semibold">{props.cart[product.id]}</span>
                <button className="p-2" onClick={() => updateQuantity(product.id, props.cart[product.id] + 1)} aria-label="Increase quantity"><Plus className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-5 bottom-5 rounded-3xl border border-zinc-200 bg-white p-4 shadow-lift dark:border-white/10 dark:bg-zinc-950">
        <div className="mb-3 flex items-center justify-between text-sm"><span>Coupon</span><span className="font-semibold text-electric">NME2026 applied</span></div>
        <div className="flex items-center justify-between text-xl font-semibold"><span>Total</span><span>{formatPrice(props.cartTotal)}</span></div>
        <button className="focus-ring mt-4 w-full rounded-full bg-ink px-5 py-4 text-sm font-semibold text-white transition hover:bg-electric dark:bg-white dark:text-ink">Checkout securely</button>
      </div>
    </motion.aside>
  );
}

function QuickView({ product, onClose, onAdd }: { product: Product; onClose: () => void; onAdd: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-ink/55 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="max-h-[92vh] w-full max-w-5xl overflow-auto rounded-[2rem] bg-white p-4 shadow-2xl dark:bg-zinc-950" initial={{ scale: 0.96, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 20 }}>
        <div className="grid gap-6 lg:grid-cols-2">
          <Image alt={product.name} src={product.image} className="h-full min-h-96 rounded-[1.5rem] object-cover" height={720} width={720} />
          <div className="p-2 lg:p-5">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-electric/10 px-3 py-1 text-sm font-semibold text-electric">{product.condition}</span>
              <button className="focus-ring rounded-full p-3 hover:bg-zinc-100 dark:hover:bg-white/10" onClick={onClose} aria-label="Close product"><X className="h-5 w-5" /></button>
            </div>
            <h2 className="mt-6 text-4xl font-semibold">{product.name}</h2>
            <p className="mt-3 text-zinc-600 dark:text-zinc-300">Large gallery, verified condition notes, EMI support, warranty cover, included charger and performance score in one view.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                ["Performance", `${product.score}/100`],
                ["Battery health", product.battery],
                ["Warranty", "1 year"],
                ["Availability", product.stock]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-zinc-100 p-4 dark:bg-white/10">
                  <p className="text-xs text-zinc-500">{label}</p>
                  <p className="mt-1 font-semibold">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-3xl border border-zinc-200 p-4 dark:border-white/10">
              {[product.processor, product.memory, product.storage, product.display].map((item) => (
                <p key={item} className="flex items-center gap-2 py-2 text-sm"><Check className="h-4 w-4 text-electric" /> {item}</p>
              ))}
            </div>
            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-3xl font-semibold">{formatPrice(product.price)}</p>
                <p className="text-sm text-zinc-500">EMI from Rs. {Math.round(product.price / 12).toLocaleString("en-IN")}/month</p>
              </div>
              <button onClick={onAdd} className="focus-ring rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:bg-electric dark:bg-white dark:text-ink">Buy now</button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function BottomNav({ cartCount, setCartOpen }: { cartCount: number; setCartOpen: (open: boolean) => void }) {
  const mobileItems: Array<[LucideIcon, string]> = [
    [Search, "Search"],
    [BadgePercent, "Offers"],
    [Zap, "Deals"],
    [ShoppingBag, "Cart"]
  ];

  return (
    <nav className="fixed inset-x-4 bottom-4 z-30 grid grid-cols-4 rounded-full border border-white/60 bg-white/86 p-2 shadow-lift backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-ink/86">
      {mobileItems.map(([Icon, label]) => (
        <button key={label} onClick={() => label === "Cart" && setCartOpen(true)} className="relative flex flex-col items-center gap-1 rounded-full px-2 py-2 text-[11px] font-semibold text-zinc-600 dark:text-zinc-300">
          <Icon className="h-5 w-5" />
          {label}
          {label === "Cart" && cartCount > 0 && <Badge count={cartCount} />}
        </button>
      ))}
    </nav>
  );
}

function SectionTitle({ eyebrow, title, action }: { eyebrow: string; title: string; action: string }) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-electric">{eyebrow}</p>
        <h2 className="mt-2 max-w-3xl text-3xl font-semibold sm:text-4xl">{title}</h2>
      </div>
      <a href="#products" className="focus-ring inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 px-4 py-2 text-sm font-semibold transition hover:border-electric hover:text-electric dark:border-white/10">
        {action} <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

function IconButton({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button className="focus-ring relative hidden rounded-full p-3 transition hover:bg-zinc-100 sm:block dark:hover:bg-white/10" aria-label={label}>
      {children}
    </button>
  );
}

function Badge({ count }: { count: number }) {
  return <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-electric px-1 text-[10px] font-bold text-white">{count}</span>;
}

function Footer() {
  return (
    <footer className="border-t border-zinc-200 px-4 py-12 dark:border-white/10">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white dark:bg-white dark:text-ink">N</span>
            <p className="font-semibold">Nme Advance Solution</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-600 dark:text-zinc-300">Premium laptops, workstations, desktops and certified renewed technology with reliable after-sales support.</p>
        </div>
        {[
          ["Shop", "Refurbished", "Gaming", "MacBooks", "Accessories"],
          ["Service", "Warranty", "Returns", "Store locator", "Order tracking"],
          ["Business", "Corporate enquiry", "Bulk deals", "GST invoice", "Live chat"]
        ].map((column) => (
          <div key={column[0]}>
            <p className="font-semibold">{column[0]}</p>
            <div className="mt-4 grid gap-3">
              {column.slice(1).map((link) => <a key={link} href="#products" className="text-sm text-zinc-600 transition hover:text-electric dark:text-zinc-300">{link}</a>)}
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
}
