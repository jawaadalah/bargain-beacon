// Bargain Beacon — rendering: deal cards, the deal detail page, and the
// stats bar. Everything shown comes from data.js; nothing is fetched.

import { DEALS, CATEGORIES, STORES, CHECKED_ON, CHECKED_NOTE } from './data.js';
import { discountPct, saving, money, VERDICTS, filterDeals, sortDeals, othersInGroup, cheapestInGroup, totals } from './filters.js';

export function storeLabel(id) {
  return (STORES.find((s) => s.id === id) || { label: id }).label;
}

export function categoryLabel(id) {
  return (CATEGORIES.find((c) => c.id === id) || { label: id }).label;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function verdictChip(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="chip verdict-${deal.verdict}" title="${esc(v.hint)}">${v.label}</span>`;
}

function dealCard(deal) {
  const pct = discountPct(deal);
  const best = cheapestInGroup(DEALS, deal);
  const beat = best.id !== deal.id ? `<span class="beat">Cheaper at ${storeLabel(best.store)}: ${money(best.sale)}</span>` : '';
  return `<article class="card">
    <div class="card-top"><span class="store">${storeLabel(deal.store)}</span>${verdictChip(deal)}</div>
    <h3><a href="#/deal/${deal.id}">${esc(deal.name)}</a></h3>
    <p class="cat">${categoryLabel(deal.category)}</p>
    <p class="prices"><span class="sale">${money(deal.sale)}</span> <span class="usual">${money(deal.usual)}</span> <span class="off">−${pct}%</span></p>
    <p class="save">You save ${money(saving(deal))}</p>
    ${beat}
    <p class="checked">Checked ${CHECKED_ON} · ${esc(deal.source)}</p>
    <a class="cta" href="${esc(deal.link)}" target="_blank" rel="noopener">View at ${storeLabel(deal.store)} ↗</a>
  </article>`;
}

function statsBar(list) {
  const t = totals(list);
  return `<section class="stats" aria-label="Deal summary">
    <div><strong>${t.count}</strong><span>verified deals</span></div>
    <div><strong>${t.newLows}</strong><span>new all-time lows</span></div>
    <div><strong>${t.avgPct}%</strong><span>average discount</span></div>
    <div><strong>${money(t.saved)}</strong><span>total savings</span></div>
  </section>`;
}

function toolbar(state) {
  const catOpts = ['<option value="">All categories</option>'].concat(
    CATEGORIES.map((c) => `<option value="${c.id}"${state.category === c.id ? ' selected' : ''}>${c.label}</option>`)).join('');
  const storeOpts = ['<option value="">All stores</option>'].concat(
    STORES.map((s) => `<option value="${s.id}"${state.store === s.id ? ' selected' : ''}>${s.label}</option>`)).join('');
  const sortOpts = [
    ['best', 'Best deals first'], ['discount', 'Biggest % off'], ['saving', 'Biggest $ saving'],
    ['price-low', 'Lowest price'], ['price-high', 'Highest price'],
  ].map(([v, l]) => `<option value="${v}"${state.sort === v ? ' selected' : ''}>${l}</option>`).join('');
  const pctOpts = [['', 'Any discount'], ['25', '25% off or more'], ['40', '40% off or more'], ['50', '50% off or more']]
    .map(([v, l]) => `<option value="${v}"${String(state.minPct || '') === v ? ' selected' : ''}>${l}</option>`).join('');
  return `<section class="toolbar">
    <label>Search <input id="q" type="search" placeholder="Try “AirPods”, “TV”, “laptop”…" value="${esc(state.q || '')}"></label>
    <label>Category <select id="category">${catOpts}</select></label>
    <label>Store <select id="store">${storeOpts}</select></label>
    <label>Discount <select id="minPct">${pctOpts}</select></label>
    <label>Sort <select id="sort">${sortOpts}</select></label>
  </section>`;
}

export function renderHome(root, state) {
  const filtered = sortDeals(filterDeals(DEALS, state), state.sort || 'best');
  const chips = [];
  if (state.category) chips.push(`Category: ${categoryLabel(state.category)}`);
  if (state.store) chips.push(`Store: ${storeLabel(state.store)}`);
  if (state.minPct) chips.push(`${state.minPct}% off or more`);
  if (state.q) chips.push(`“${state.q}”`);
  root.innerHTML = `
    <h1>Black Friday 2026 — every deal checked today</h1>
    <p class="lede">Real prices, read at the store on ${CHECKED_ON}. No invented listings, no stale sales: each deal shows its usual price, its discount, when it was checked, and whether it is really a deal.</p>
    ${statsBar(DEALS)}
    ${toolbar(state)}
    ${chips.length ? `<p class="active-filters">Showing ${filtered.length} of ${DEALS.length} deals — ${chips.map(esc).join(' · ')} <a href="#/">clear</a></p>` : `<p class="active-filters">Showing all ${DEALS.length} deals, best first.</p>`}
    <div class="grid">${filtered.map(dealCard).join('') || '<p class="empty">No deals match those filters. Try clearing one.</p>'}</div>
    <p class="method">${esc(CHECKED_NOTE)} Sources: 9to5Toys Black Friday main event; Best Buy Black Friday release (17 Nov 2026); TradingView / Benzinga Black Friday roundup — all read 27 Nov 2026.</p>`;
}

export function renderDetail(root, id) {
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    root.innerHTML = `<p class="empty">That deal is not on the board. <a href="#/">Back to all deals</a></p>`;
    return;
  }
  const pct = discountPct(deal);
  const others = othersInGroup(DEALS, deal);
  const compare = others.map((o) => `<li>${storeLabel(o.store)}: <strong>${money(o.sale)}</strong> (was ${money(o.usual)}, −${discountPct(o)}%) — <a href="${esc(o.link)}" target="_blank" rel="noopener">view at ${storeLabel(o.store)} ↗</a></li>`).join('');
  root.innerHTML = `
    <p class="back"><a href="#/">← All deals</a></p>
    <article class="detail">
      <div class="card-top"><span class="store">${storeLabel(deal.store)}</span>${verdictChip(deal)}</div>
      <h1>${esc(deal.name)}</h1>
      <p class="cat">${categoryLabel(deal.category)}</p>
      <p class="prices big"><span class="sale">${money(deal.sale)}</span> <span class="usual">${money(deal.usual)}</span> <span class="off">−${pct}%</span></p>
      <p class="save">You save ${money(saving(deal))} off the usual price.</p>
      <p class="verdict-note">${esc(VERDICTS[deal.verdict].hint)}</p>
      <p class="checked">Price checked ${CHECKED_ON} · Source: ${esc(deal.source)}</p>
      <a class="cta big" href="${esc(deal.link)}" target="_blank" rel="noopener">View at ${storeLabel(deal.store)} ↗</a>
      ${others.length ? `<h2>Same product, other stores</h2><ul class="compare">${compare}</ul>` : ''}
      <h2>Why this verdict</h2>
      <p>The sale price was read at the store (or in a deals source naming the store) on ${CHECKED_ON}. The discount is the sale price against the usual price the same source shows, so the percentage adds up. A NEW LOW means the source calls it the lowest price ever; a STRONG DEAL is a deep cut; a ROUTINE SALE is a modest one — buy it only if you need it now.</p>
    </article>`;
}

export function renderCategory(root, catId, state) {
  const cat = CATEGORIES.find((c) => c.id === catId);
  if (!cat) {
    root.innerHTML = `<p class="empty">No such category. <a href="#/">Back to all deals</a></p>`;
    return;
  }
  renderHome(root, { ...state, category: catId });
  const h1 = root.querySelector('h1');
  if (h1) h1.textContent = `${cat.label} — Black Friday deals`;
}
