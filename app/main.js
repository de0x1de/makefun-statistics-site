// Router and interaction wiring for Japan in Numbers (hash routes, no
// server config needed: the site works from any static host).

import { overviewView, populationView, economyView, lifeView, sourcesView } from "./views.js";

const app = document.getElementById("app");
let prefQuery = "";
let prefSort = "pop";

function currentRoute() {
  const raw = location.hash.replace(/^#\/?/, "");
  return raw.split("/")[0] || "overview";
}

function markNav(route) {
  document.querySelectorAll("nav a[data-route]").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === route);
  });
}

function wirePopulation() {
  const filter = document.getElementById("pref-filter");
  const sort = document.getElementById("pref-sort");
  if (!filter || !sort) return;
  filter.addEventListener("input", () => {
    prefQuery = filter.value;
    const pos = filter.selectionStart;
    render();
    const again = document.getElementById("pref-filter");
    if (again) { again.focus(); again.setSelectionRange(pos, pos); }
  });
  sort.addEventListener("change", () => { prefSort = sort.value; render(); });
}

function render() {
  const route = currentRoute();
  markNav(route);
  if (route === "population") { app.innerHTML = populationView(prefQuery, prefSort); wirePopulation(); }
  else if (route === "economy") app.innerHTML = economyView();
  else if (route === "life") app.innerHTML = lifeView();
  else if (route === "sources") app.innerHTML = sourcesView();
  else app.innerHTML = overviewView();
  window.scrollTo(0, 0);
  if (route === "population") {
    const f = document.getElementById("pref-filter");
    if (f && prefQuery) { /* keep typed text without stealing focus on nav */ }
  }
}

window.addEventListener("hashchange", render);
render();
