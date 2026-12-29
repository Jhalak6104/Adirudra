'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '@/content/site';
import { catalogueUrl, type FilterState } from '@/lib/catalogue-url';

/**
 * The filter sidebar only. The product grid is rendered on the server so the
 * listing is in the HTML for search engines; changing a filter navigates.
 */
export default function CatalogueFilters({
  current,
  origins,
  rarities,
  types
}: {
  current: FilterState;
  origins: string[];
  rarities: string[];
  types: readonly string[];
}) {
  const router = useRouter();
  const [q, setQ] = useState(current.q);

  useEffect(() => setQ(current.q), [current.q]);

  const go = (changes: Partial<FilterState>) =>
    router.push(catalogueUrl(current, changes), { scroll: false });

  // Debounce typing so every keystroke is not a navigation.
  useEffect(() => {
    if (q === current.q) return;
    const id = setTimeout(() => router.push(catalogueUrl(current, { q }), { scroll: false }), 300);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const group = (label: string, key: keyof FilterState, values: readonly string[]) => (
    <div className="filter-group">
      <h3>{label}</h3>
      <div>
        {values.map((v) => (
          <label className="check" key={v}>
            <input
              type="checkbox"
              checked={current[key] === v}
              onChange={() => go({ [key]: current[key] === v ? '' : v } as Partial<FilterState>)}
            />
            {v}
          </label>
        ))}
      </div>
    </div>
  );

  const hasFilters = Boolean(current.q || current.type || current.origin || current.rarity);

  return (
    <aside className="filters" id="filters" aria-label="Filters">
      <div className="field">
        <label htmlFor="q">Search</label>
        <input
          className="input"
          id="q"
          type="search"
          value={q}
          placeholder={site.pages.catalogue.searchPlaceholder}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {group('Type', 'type', types)}
      {group('Origin', 'origin', origins)}
      {group('Rarity', 'rarity', rarities)}

      {hasFilters && (
        <button
          className="text-link"
          type="button"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => router.push('/catalogue', { scroll: false })}
        >
          Clear all filters
        </button>
      )}
    </aside>
  );
}
