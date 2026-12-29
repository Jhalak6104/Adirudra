export type FilterState = {
  q: string;
  type: string;
  origin: string;
  rarity: string;
  sort: string;
};

/** Build the /catalogue URL for a set of filters. Defaults are left out of the query. */
export function catalogueUrl(current: FilterState, changes: Partial<FilterState> = {}) {
  const next = { ...current, ...changes };
  const params = new URLSearchParams();
  if (next.q) params.set('q', next.q);
  if (next.type) params.set('type', next.type);
  if (next.origin) params.set('origin', next.origin);
  if (next.rarity) params.set('rarity', next.rarity);
  if (next.sort && next.sort !== 'featured') params.set('sort', next.sort);
  const qs = params.toString();
  return qs ? `/catalogue?${qs}` : '/catalogue';
}
