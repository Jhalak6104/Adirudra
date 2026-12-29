import type { Metadata } from 'next';
import Link from 'next/link';

import ProductCard from '@/components/ProductCard';
import CatalogueFilters from '@/components/CatalogueFilters';
import CatalogueToolbar from '@/components/CatalogueToolbar';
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
  const title = type ? `${type}s` : site.pages.catalogue.title;
  return { title, description: site.pages.catalogue.intro };
}

export default async function CataloguePage({ searchParams }: { searchParams: Search }) {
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
          <Link href="/">Home</Link> / <span>{current.type || 'Catalogue'}</span>
        </nav>
        <h1 className="page-title">
          {current.type ? `${current.type}s` : site.pages.catalogue.title}
        </h1>
        <p className="section-intro">{site.pages.catalogue.intro}</p>
      </div>

      <div className="shell catalogue-layout">
        <CatalogueFilters current={current} origins={origins} rarities={rarities} types={types} />

        <section aria-label="Products">
          <CatalogueToolbar current={current} resultCount={list.length} />

          {list.length ? (
            <div className="product-grid">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>{site.pages.catalogue.emptyTitle}</h2>
              <p>{site.pages.catalogue.emptyText}</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
