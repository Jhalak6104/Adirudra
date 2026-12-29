import Link from 'next/link';
import { site } from '@/content/site';

export default function NotFound() {
  return (
    <div className="shell section">
      <div className="empty-state">
        <h1 className="page-title">{site.pages.product.notFoundTitle}</h1>
        <p>{site.pages.product.notFoundText}</p>
        <p style={{ marginTop: 24 }}>
          <Link className="button button--dark" href="/catalogue">
            Browse the collection
          </Link>
        </p>
      </div>
    </div>
  );
}
