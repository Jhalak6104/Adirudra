import type { Product } from '@/lib/products';

/**
 * A product photo when one exists, otherwise a drawn placeholder showing the
 * mukhi count. Product photos are not in the repo yet, so most render drawn.
 */
export default function ProductVisual({ product, small }: { product: Product; small?: boolean }) {
  if (product.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={product.image} alt={product.name} loading="lazy" />;
  }
  return (
    <div
      className={small ? 'placeholder placeholder--sm' : 'placeholder'}
      role="img"
      aria-label={product.name}
    >
      <span className="placeholder__number">{product.mukhi}</span>
      <span className="placeholder__label">Mukhi</span>
    </div>
  );
}
