// Bargain Beacon — pure deal logic: no DOM here, so the rules are testable
// on their own. All money is in US dollars.

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saving(deal) {
  return Math.round((deal.usual - deal.sale) * 100) / 100;
}

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

export const VERDICTS = {
  'new-low': { label: 'NEW LOW', hint: 'Lowest price ever, per the source that checked it.' },
  strong: { label: 'STRONG DEAL', hint: 'A deep cut — 25% or more off, or the lowest yet seen.' },
  routine: { label: 'ROUTINE SALE', hint: 'A modest cut, or a first small cut on a new product.' },
};

export function verdictRank(deal) {
  return { 'new-low': 0, strong: 1, routine: 2 }[deal.verdict] ?? 2;
}

// Best-first ordering: verdict, then biggest percentage, then biggest
// dollar saving, then lowest sale price.
export function scoreSort(a, b) {
  const v = verdictRank(a) - verdictRank(b);
  if (v) return v;
  const p = discountPct(b) - discountPct(a);
  if (p) return p;
  const s = saving(b) - saving(a);
  if (s) return s;
  return a.sale - b.sale;
}

export function filterDeals(deals, opts) {
  const q = (opts.q || '').trim().toLowerCase();
  return deals.filter((d) => {
    if (opts.category && d.category !== opts.category) return false;
    if (opts.store && d.store !== opts.store) return false;
    if (opts.minPct && discountPct(d) < opts.minPct) return false;
    if (opts.verdict && d.verdict !== opts.verdict) return false;
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q))) return false;
    return true;
  });
}

export function sortDeals(deals, mode) {
  const list = [...deals];
  if (mode === 'discount') list.sort((a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a));
  else if (mode === 'saving') list.sort((a, b) => saving(b) - saving(a) || discountPct(b) - discountPct(a));
  else if (mode === 'price-low') list.sort((a, b) => a.sale - b.sale);
  else if (mode === 'price-high') list.sort((a, b) => b.sale - a.sale);
  else list.sort(scoreSort);
  return list;
}

// Same product at another store: the cheapest listing wins the group.
export function othersInGroup(deals, deal) {
  if (!deal.group) return [];
  return deals.filter((d) => d.group === deal.group && d.id !== deal.id);
}

export function cheapestInGroup(deals, deal) {
  if (!deal.group) return deal;
  return deals.filter((d) => d.group === deal.group).sort((a, b) => a.sale - b.sale)[0];
}

export function totals(deals) {
  const saved = deals.reduce((t, d) => t + saving(d), 0);
  const avg = deals.length ? Math.round(deals.reduce((t, d) => t + discountPct(d), 0) / deals.length) : 0;
  const lows = deals.filter((d) => d.verdict === 'new-low').length;
  return { count: deals.length, saved: Math.round(saved), avgPct: avg, newLows: lows };
}
