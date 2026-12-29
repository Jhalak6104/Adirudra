'use client';

import Link from 'next/link';
import { useState } from 'react';
import ProductVisual from './ProductVisual';
import { formatPrice, inStock, type Product } from '@/lib/products';
import { enquiryLink } from '@/lib/whatsapp';

function Badge({ p }: { p: Product }) {
  if (!inStock(p)) return <span className="badge">Sold out</span>;
  if (p.rarity === 'Extremely Rare' || p.rarity === 'Rare')
    return <span className="badge badge--dark">{p.rarity}</span>;
  if (p.featured) return <span className="badge">Bestseller</span>;
  return null;
}

export default function ProductCard({ product: p }: { product: Product }) {
  // On touch screens the hover panel is opened with the "+" button instead.
  const [open, setOpen] = useState(false);
  const href = `/product/${p.slug}`;
  const specs: [string, string | number][] = [
    ['Mukhi', p.mukhi],
    ['Origin', p.origin],
    ['Size', p.size],
    ['Weight', p.weight],
    ['Rarity', p.rarity],
    ['Certificate', p.certified ? 'Lab tested' : '—']
  ];

  return (
    <article className={open ? 'product-card is-open' : 'product-card'}>
      <div className="product-card__media">
        <Link className="product-card__visual" href={href} tabIndex={-1} aria-hidden="true">
          <ProductVisual product={p} />
        </Link>
        <Badge p={p} />
        <div
          className="product-card__details"
          id={`details-${p.id}`}
          aria-hidden={!open}
        >
          <p className="product-card__details-kicker">
            {p.type} · {p.origin}
          </p>
          <p className="product-card__desc">{p.description}</p>
          <dl className="product-card__specs">
            {specs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="product-card__details-foot">
            <span>{inStock(p) ? 'Available' : 'Sold out'}</span>
            <span>View details →</span>
          </div>
        </div>
        <button
          className="product-card__info"
          type="button"
          aria-expanded={open}
          aria-controls={`details-${p.id}`}
          aria-label={`Show details for ${p.name}`}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>

      <Link className="product-card__link" href={href}>
        <div className="product-card__content">
          <div className="product-card__meta">
            <span>{p.type}</span>
            <span>·</span>
            <span>{p.origin}</span>
          </div>
          <h3>{p.name}</h3>
          <div className="product-card__facts">
            <span>{p.size}</span>
            <span>{p.weight}</span>
            {p.certified && <span>Lab certified</span>}
          </div>
        </div>
      </Link>

      <div className="product-card__bottom">
        <span className="price">{formatPrice(p.price)}</span>
        <a
          className="enquire-btn"
          href={enquiryLink(p)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${p.name} on WhatsApp`}
        >
          Enquire
        </a>
      </div>
    </article>
  );
}
