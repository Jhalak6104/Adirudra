import raw from '@/content/products.json';

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  /** Loose Bead | Mala | Bracelet | Pendant */
  type: string;
  origin: string;
  mukhi: number;
  size: string;
  weight: string;
  price: number;
  /** Common | Uncommon | Rare | Extremely Rare */
  rarity: string;
  featured: boolean;
  certified: boolean;
  stock: number;
  /** Path under /public, e.g. /assets/beads/five-mukhi.jpg. Empty renders a drawn placeholder. */
  image: string;
  description: string;
  keywords: string[];
};

export const products: Product[] = raw as Product[];

export const inStock = (p: Product) => p.stock > 0;

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);

export const types = ['Loose Bead', 'Mala', 'Bracelet', 'Pendant'] as const;

export const countOfType = (type: string) => products.filter((p) => p.type === type).length;

/** Featured first, then the rare pieces, for the home page strip. */
export const highlights = (limit: number) =>
  products
    .filter((p) => p.featured || p.rarity === 'Rare' || p.rarity === 'Extremely Rare')
    .slice(0, limit);

/** Same type first, then anything else, excluding the product itself. */
export const related = (p: Product, limit = 3) =>
  [...products.filter((o) => o.id !== p.id)]
    .sort((a, b) => Number(b.type === p.type) - Number(a.type === p.type))
    .slice(0, limit);

export const formatPrice = (n: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(n);

/** Sort keys offered on the catalogue page. */
export const sorters: Record<string, (a: Product, b: Product) => number> = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || a.price - b.price,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  mukhi: (a, b) => a.mukhi - b.mukhi,
  name: (a, b) => a.name.localeCompare(b.name)
};

export type Filters = {
  q?: string;
  type?: string;
  origin?: string;
  rarity?: string;
  sort?: string;
};

export function filterProducts(list: Product[], f: Filters) {
  const q = f.q?.trim().toLowerCase();
  let out = list.filter((p) => {
    if (f.type && p.type !== f.type) return false;
    if (f.origin && p.origin !== f.origin) return false;
    if (f.rarity && p.rarity !== f.rarity) return false;
    if (q) {
      const hay = [p.name, p.type, p.origin, p.rarity, p.description, `${p.mukhi} mukhi`, ...p.keywords]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const sort = sorters[f.sort ?? 'featured'] ?? sorters.featured;
  out = [...out].sort(sort);
  return out;
}

export const origins = Array.from(new Set(products.map((p) => p.origin))).sort();
export const rarities = ['Common', 'Uncommon', 'Rare', 'Extremely Rare'].filter((r) =>
  products.some((p) => p.rarity === r)
);
