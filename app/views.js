// View builders for Japan in Numbers. Each function returns an HTML
// string for one route; charts are drawn as inline SVG from the data.

import { kpis, populationTrend, ageGroups, prefectures, economyTrend, vitalTrend, lifeFacts, sources } from "./data.js";

function fmt(n) { return n.toLocaleString("en-GB"); }

function lineChart(series, get, colour, unit, height = 210) {
  const w = 640, h = height, pad = 38;
  const vals = series.map(get);
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = (max - min) || 1;
  const lo = min - span * 0.12, hi = max + span * 0.12;
  const x = (i) => pad + (i * (w - pad * 2)) / (series.length - 1);
  const y = (v) => h - 30 - ((v - lo) / (hi - lo)) * (h - 62);
  const pts = series.map((d, i) => `${x(i).toFixed(1)},${y(get(d)).toFixed(1)}`).join(" ");
  const dots = series.map((d, i) => `<circle cx="${x(i)}" cy="${y(get(d))}" r="3.2" fill="${colour}"><title>${d.year}: ${get(d)}${unit}</title></circle>`).join("");
  const labels = series.map((d, i) => (i % 2 === 0 || i === series.length - 1)
    ? `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" class="axis">${d.year}</text>` : "").join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="line chart">
    <line x1="${pad}" y1="${h - 30}" x2="${w - pad}" y2="${h - 30}" class="grid"/>
    <polyline points="${pts}" fill="none" stroke="${colour}" stroke-width="2.6" stroke-linejoin="round"/>${dots}${labels}
    <text x="${pad}" y="16" class="axis">max ${max}${unit}</text>
    <text x="${w - pad}" y="16" text-anchor="end" class="axis">min ${min}${unit}</text></svg>`;
}

function barPairChart(series) {
  const w = 640, h = 230, pad = 38, bw = 16;
  const max = 2100000;
  const x = (i) => pad + 12 + i * ((w - pad * 2 - 20) / series.length);
  const y = (v) => h - 30 - (v / max) * (h - 62);
  let out = `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="births and deaths chart">
    <line x1="${pad}" y1="${h - 30}" x2="${w - pad}" y2="${h - 30}" class="grid"/>`;
  series.forEach((d, i) => {
    out += `<rect x="${x(i)}" y="${y(d.births)}" width="${bw}" height="${h - 30 - y(d.births)}" fill="#2563eb"><title>${d.year} births ${fmt(d.births)}</title></rect>`;
    out += `<rect x="${x(i) + bw + 2}" y="${y(d.deaths)}" width="${bw}" height="${h - 30 - y(d.deaths)}" fill="#dc2626"><title>${d.year} deaths ${fmt(d.deaths)}</title></rect>`;
    if (i % 2 === 0 || i === series.length - 1) out += `<text x="${x(i) + bw}" y="${h - 8}" text-anchor="middle" class="axis">${d.year}</text>`;
  });
  out += `<text x="${pad}" y="16" class="axis">blue = births · red = deaths</text></svg>`;
  return out;
}

export function overviewView() {
  const cards = kpis.map((k) => `<article class="kpi"><h3>${k.label}</h3><p class="kpi-value">${k.value}</p><p class="kpi-note">${k.note}</p><p class="kpi-delta">${k.delta}</p></article>`).join("");
  const ages = ageGroups.map((a) => `<div class="age-row"><span>${a.band}</span><div class="age-track"><div class="age-fill" style="width:${(a.share / 30 * 100).toFixed(1)}%"></div></div><b>${a.share}%</b><small>${a.millions} m</small></div>`).join("");
  return `<section class="hero"><h1>Japan, measured honestly.</h1>
    <p class="lede">A clear, source-cited tour of the country in numbers — how many people live here, how old they are, how the economy is doing, and how everyday life is changing. Every figure comes from an official Japanese statistical publication, named on the Sources page.</p>
    <p><a class="cta" href="#/population">Explore the population →</a> <a class="cta ghost" href="#/economy">See the economy →</a></p></section>
    <section><h2>The country at a glance</h2><div class="kpi-grid">${cards}</div></section>
    <section><h2>A century of population</h2><p>Japan's population rose for a hundred years, peaked at 128.06 million in 2010, and has fallen every year since. The 2024 estimate of 123.80 million is roughly the level of the early 1990s.</p>${lineChart(populationTrend, (d) => d.pop, "#0f766e", " m")}
    <h2>Who lives here, by age</h2><p>Almost three in ten residents are 65 or older, while children under 15 are just over one in ten — the age balance behind most of Japan's current policy debates.</p>${ages}</section>`;
}

export function populationView(query = "", sortKey = "pop") {
  const rows = prefectures
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sortKey === "name" ? a.name.localeCompare(b.name) : sortKey === "density" ? (b.pop / b.area) - (a.pop / a.area) : b.pop - a.pop)
    .map((p) => `<tr><td>${p.name}</td><td class="num">${fmt(p.pop)}</td><td class="num">${fmt(Math.round(p.pop / p.area))}</td><td>${p.capital}</td></tr>`).join("");
  return `<section><h1>Population &amp; prefectures</h1>
    <p class="lede">The 2020 Census counted 126,146,099 people. Tokyo alone holds 14.0 million — more than the eight least populous prefectures combined — while Hokkaido, the largest prefecture by land, has a density of just 63 people per km² against Tokyo's 6,403.</p>
    <div class="controls"><label>Filter prefectures <input id="pref-filter" type="search" placeholder="Type a name, e.g. Osa…" value="${query}"></label>
    <label>Sort by <select id="pref-sort"><option value="pop"${sortKey === "pop" ? " selected" : ""}>Population</option><option value="density"${sortKey === "density" ? " selected" : ""}>Density per km²</option><option value="name"${sortKey === "name" ? " selected" : ""}>Name A–Z</option></select></label></div>
    <div class="table-wrap"><table><thead><tr><th>Prefecture</th><th class="num">Population (2020)</th><th class="num">People / km²</th><th>Capital</th></tr></thead><tbody>${rows || '<tr><td colspan="4">No prefecture matches that filter.</td></tr>'}</tbody></table></div>
    <p class="fine">Showing the 25 most populous of 47 prefectures. Population: Population Census 2020. Area: Geospatial Information Authority of Japan. Densities are computed from those two series.</p>
    <h2>The turning point</h2><p>Natural change turned negative in 2007 and the gap has widened since: in 2024 there were 884,310 more deaths than births. Net migration partly offsets this — the foreign resident population reached a record 3.77 million at the end of 2024.</p>
    ${lineChart(populationTrend, (d) => d.pop, "#7c3aed", " m")}</section>`;
}

export function economyView() {
  return `<section><h1>Economy &amp; work</h1>
    <p class="lede">Japan remains one of the world's largest economies, with very low unemployment and — after three decades of flat prices — a recent return of inflation that has reshaped household budgets and monetary policy.</p>
    <h2>Nominal GDP, trillion yen</h2>${lineChart(economyTrend, (d) => d.gdp, "#2563eb", " tn yen")}
    <h2>Consumer price inflation, % per year</h2><p>Prices rose 2.7% in 2024 after 3.2% in 2023, the fastest sustained inflation since the early 1990s, driven by food and energy costs.</p>${lineChart(economyTrend, (d) => d.cpi, "#dc2626", "%")}
    <h2>Unemployment, % of the labour force</h2><p>The labour force reached a record 69.57 million in 2024, helped by rising participation among women and older workers; the job-to-applicant ratio stood at 1.25.</p>${lineChart(economyTrend, (d) => d.unemp, "#0f766e", "%")}
    <div class="note"><h3>How to read these numbers</h3><p>GDP here is nominal (current prices), so the recent rise reflects both real growth and higher prices. Real GDP grew 0.1% in 2024. Per-capita nominal GDP is roughly ¥4.9 million. All three series are annual averages or calendar-year totals from the publications listed under Sources.</p></div></section>`;
}

export function lifeView() {
  const facts = lifeFacts.map((f) => `<article class="fact"><h3>${f.title}</h3><p>${f.body}</p></article>`).join("");
  return `<section><h1>Life, births &amp; society</h1>
    <p class="lede">Fewer babies, longer lives, smaller households: the social statistics tell the story of a country adapting to demographic change earlier than almost any other.</p>
    <h2>Births and deaths</h2><p>Births fell below one million in 2016 and below 721,000 in 2024; deaths have exceeded births every year since 2007.</p>${barPairChart(vitalTrend)}
    <div class="fact-grid">${facts}</div></section>`;
}

export function sourcesView() {
  const items = sources.map((s) => `<li>${s}</li>`).join("");
  return `<section><h1>Sources &amp; method</h1>
    <p class="lede">Japan in Numbers is an independent explainer built for this competition. It is not an official government website. Every figure on the site is taken from one of the publications below; where a value is preliminary or an estimate, the page says so.</p>
    <ol class="sources">${items}</ol>
    <h2>Method notes</h2><p>Prefecture densities are computed by dividing Census 2020 populations by official land areas. Dollar conversions use an approximate 2024 average rate of ¥151 per US dollar and are marked as approximate. Charts are drawn directly from the tabulated values shipped with the site, so what you see is exactly what the data file holds — no hidden series.</p>
    <p>Spot an error? Figures were transcribed carefully, but the original publications above are always the authority.</p></section>`;
}
