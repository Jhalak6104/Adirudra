import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import ProductCard from '@/components/ProductCard';
import ProductVisual from '@/components/ProductVisual';
import { site } from '@/content/site';
import { bySlug, formatPrice, inStock, products, related } from '@/lib/products';
import { enquiryLink, whatsappLink } from '@/lib/whatsapp';

type Params = { params: Promise<{ slug: string }> };

/** Every product gets a static page at build time. */
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return { title: site.pages.product.notFoundTitle };
  return {
    title: p.name,
    description: p.description.slice(0, 160),
    openGraph: { title: p.name, description: p.description.slice(0, 160) }
  };
}

const Shield = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const Chat = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z" />
  </svg>
);

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();

  const specs: [string, string | number][] = [
    ['Mukhi', p.mukhi],
    ['Origin', p.origin],
    ['Size', p.size],
    ['Weight', p.weight],
    ['Rarity', p.rarity]
  ];
  const also = related(p, 3);

  return (
    <>
      <div className="shell page-head">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/catalogue">Catalogue</Link> / <span>{p.name}</span>
        </nav>
      </div>

      <div className="shell">
        <div className="pdp">
          <div className="pdp__visual">
            <ProductVisual product={p} />
            {p.rarity !== 'Common' && (
              <span className={p.rarity.includes('Rare') ? 'badge badge--dark' : 'badge'}>
                {p.rarity}
              </span>
            )}
          </div>

          <div className="pdp__info">
            <p className="kicker">
              {p.type} · {p.origin}
            </p>
            <h1>{p.name}</h1>
            <p className="pdp__price">{formatPrice(p.price)}</p>
            <p className="pdp__tax">{site.pages.product.taxNote}</p>
            <p className="pdp__desc">{p.description}</p>

            <dl className="specs">
              {specs.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>

            <div className="buy-row">
              {inStock(p) ? (
                <a
                  className="enquire-btn enquire-btn--block enquire-btn--solid"
                  href={enquiryLink(p)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.pages.product.askLabel} <span aria-hidden="true">→</span>
                </a>
              ) : (
                <a
                  className="enquire-btn enquire-btn--block"
                  href={whatsappLink(
                    `Namaste, please let me know when ${p.name} (${p.id}) is available again.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Sold out — ask when it returns
                </a>
              )}
            </div>

            <div className="assurance">
              <div>
                {Shield}
                <span>
                  {p.certified ? site.pages.product.certified : site.pages.product.inspected}
                </span>
              </div>
              <div>
                {Chat}
                <a
                  className="text-link"
                  href={enquiryLink(p)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.pages.product.askLabel}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {also.length > 0 && (
        <section className="shell section" style={{ paddingTop: 0 }} aria-labelledby="relHeading">
          <div className="section-heading">
            <div>
              <p className="kicker">{site.pages.product.relatedKicker}</p>
              <h2 id="relHeading">{site.pages.product.relatedTitle}</h2>
            </div>
          </div>
          <div className="product-grid">
            {also.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
