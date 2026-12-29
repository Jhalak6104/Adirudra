'use client';

import { useRouter } from 'next/navigation';
import { catalogueUrl, type FilterState } from '@/lib/catalogue-url';

const SORTS: [string, string][] = [
  ['featured', 'Sort: Featured'],
  ['price-asc', 'Price: low to high'],
  ['price-desc', 'Price: high to low'],
  ['mukhi', 'Mukhi: low to high'],
  ['name', 'Name: A–Z']
];

/** Result count, the mobile filter toggle and the sort control. */
export default function CatalogueToolbar({
  current,
  resultCount
}: {
  current: FilterState;
  resultCount: number;
}) {
  const router = useRouter();

  // The sidebar is a sibling in the page, so toggle it by class.
  function toggleFilters(e: React.MouseEvent<HTMLButtonElement>) {
    const panel = document.getElementById('filters');
    if (!panel) return;
    const open = panel.classList.toggle('is-open');
    e.currentTarget.setAttribute('aria-expanded', String(open));
  }

  return (
    <div className="toolbar">
      <p className="result-count" aria-live="polite">
        {resultCount} product{resultCount === 1 ? '' : 's'}
      </p>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
        <button
          className="button button--outline filter-toggle"
          type="button"
          aria-expanded={false}
          aria-controls="filters"
          style={{ minHeight: 46 }}
          onClick={toggleFilters}
        >
          Filters
        </button>
        <select
          className="select"
          aria-label="Sort products"
          value={current.sort}
          onChange={(e) => router.push(catalogueUrl(current, { sort: e.target.value }), { scroll: false })}
        >
          {SORTS.map(([v, label]) => (
            <option key={v} value={v}>
              {label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
