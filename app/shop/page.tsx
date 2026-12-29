import type { Metadata } from 'next';
import Link from 'next/link';

import ProductCard from '@/components/ProductCard';
import ShopFilters from '@/components/ShopFilters';
import ShopToolbar from '@/components/ShopToolbar';
import { site } from '@/content/site';
import { filterProducts, origins, products, rarities, types } from '@/lib/products';

type Search = Promise<Record<string, string | string[] | undefined>>;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';

export async function generateMetadata({
  searchParams
}: {
  searchParams: Search;
}): Promise<Metadata> {
  const sp = await searchParams;
  const type = one(sp.type);
  const title = type ? `${type}s` : site.pages.shop.title;
  return { title, description: site.pages.shop.intro };
}

export default async function ShopPage({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  const current = {
    q: one(sp.q),
    type: one(sp.type),
    origin: one(sp.origin),
    rarity: one(sp.rarity),
    sort: one(sp.sort) || 'featured'
  };

  // Filtering happens on the server, so the listing is in the delivered HTML.
  const list = filterProducts(products, current);

  return (
    <>
      <div className="shell page-head">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <span>{current.type || 'Shop'}</span>
        </nav>
        <h1 className="page-title">
          {current.type ? `${current.type}s` : site.pages.shop.title}
        </h1>
        <p className="section-intro">{site.pages.shop.intro}</p>
      </div>

      <div className="shell shop-layout">
        <ShopFilters current={current} origins={origins} rarities={rarities} types={types} />

        <section aria-label="Products">
          <ShopToolbar current={current} resultCount={list.length} />

          {list.length ? (
            <div className="product-grid">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>{site.pages.shop.emptyTitle}</h2>
              <p>{site.pages.shop.emptyText}</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
