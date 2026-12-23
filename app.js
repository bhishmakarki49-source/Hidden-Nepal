const icons = {
  heart:
    '\n<svg\n  class="lucide lucide-heart"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />\n</svg>\n',
  search:
    '\n<svg\n  class="lucide lucide-search"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m21 21-4.34-4.34" />\n  <circle cx="11" cy="11" r="8" />\n</svg>\n',
  "locate-fixed":
    '\n<svg\n  class="lucide lucide-locate-fixed"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <line x1="2" x2="5" y1="12" y2="12" />\n  <line x1="19" x2="22" y1="12" y2="12" />\n  <line x1="12" x2="12" y1="2" y2="5" />\n  <line x1="12" x2="12" y1="19" y2="22" />\n  <circle cx="12" cy="12" r="7" />\n  <circle cx="12" cy="12" r="3" />\n</svg>\n',
  "arrow-right":
    '\n<svg\n  class="lucide lucide-arrow-right"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M5 12h14" />\n  <path d="m12 5 7 7-7 7" />\n</svg>\n',
  "chevron-left":
    '\n<svg\n  class="lucide lucide-chevron-left"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m15 18-6-6 6-6" />\n</svg>\n',
  "chevron-right":
    '\n<svg\n  class="lucide lucide-chevron-right"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m9 18 6-6-6-6" />\n</svg>\n',
  "sliders-horizontal":
    '\n<svg\n  class="lucide lucide-sliders-horizontal"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M10 5H3" />\n  <path d="M12 19H3" />\n  <path d="M14 3v4" />\n  <path d="M16 17v4" />\n  <path d="M21 12h-9" />\n  <path d="M21 19h-5" />\n  <path d="M21 5h-7" />\n  <path d="M8 10v4" />\n  <path d="M8 12H3" />\n</svg>\n',
  x: '\n<svg\n  class="lucide lucide-x"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M18 6 6 18" />\n  <path d="m6 6 12 12" />\n</svg>\n',
  "map-pin":
    '\n<svg\n  class="lucide lucide-map-pin"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />\n  <circle cx="12" cy="10" r="3" />\n</svg>\n',
  mountain:
    '\n<svg\n  class="lucide lucide-mountain"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z" />\n</svg>\n',
  waves:
    '\n<svg\n  class="lucide lucide-waves"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M2 12q2.5 2 5 0t5 0 5 0 5 0" />\n  <path d="M2 19q2.5 2 5 0t5 0 5 0 5 0" />\n  <path d="M2 5q2.5 2 5 0t5 0 5 0 5 0" />\n</svg>\n',
  trees:
    '\n<svg\n  class="lucide lucide-trees"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0" />\n  <path d="M7 16v6" />\n  <path d="M13 19v3" />\n  <path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" />\n</svg>\n',
  landmark:
    '\n<svg\n  class="lucide lucide-landmark"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M10 18v-7" />\n  <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />\n  <path d="M14 18v-7" />\n  <path d="M18 18v-7" />\n  <path d="M3 22h18" />\n  <path d="M6 18v-7" />\n</svg>\n',
  "layout-grid":
    '\n<svg\n  class="lucide lucide-layout-grid"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="7" height="7" x="3" y="3" rx="1" />\n  <rect width="7" height="7" x="14" y="3" rx="1" />\n  <rect width="7" height="7" x="14" y="14" rx="1" />\n  <rect width="7" height="7" x="3" y="14" rx="1" />\n</svg>\n',
  house:
    '\n<svg\n  class="lucide lucide-house"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />\n  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />\n</svg>\n',
};
// Name, area, category, latitude, longitude, season and travel notes
const places = [
  [
    "Phoksundo Lake",
    "Dolpa, Karnali",
    "Lakes",
    29.2,
    82.95,
    "September–October",
    "Trek through the Phoksundo River valley to Ringmo for views over the turquoise lake. Plan for altitude, park entry and trekking permits with a local agency.",
  ],
  [
    "Bandipur",
    "Tanahun, Gandaki",
    "Villages",
    27.94,
    84.41,
    "October–April",
    "Walk through the Newar bazaar before breakfast, then climb to Thani Mai for views over the hills. Take the uphill road from Dumre.",
  ],
  [
    "Kanyam Tea Gardens",
    "Ilam, Koshi",
    "Nature",
    26.87,
    88.07,
    "October–May",
    "Follow the ridges through tea country and stop for a cup of local tea. Keep to public paths and ask before entering working gardens.",
  ],
  [
    "Mardi Himal",
    "Kaski, Gandaki",
    "Mountains",
    28.46,
    83.93,
    "March–April or October–November",
    "From Pokhara, plan a multi-day trek through rhododendron forest to the ridge below Machhapuchhre. Check trail conditions, permits and altitude precautions.",
  ],
  [
    "Boudhanath Stupa",
    "Kathmandu, Bagmati",
    "Culture",
    27.721,
    85.362,
    "October–March",
    "Join the clockwise walk around the stupa at dusk. Look for small courtyards off the main square and ask before photographing rituals.",
  ],
  [
    "Begnas Lake",
    "Pokhara, Kaski, Gandaki",
    "Lakes",
    28.17,
    84.1,
    "October–April",
    "Head east of central Pokhara for a quiet morning by the water. Hire a boat at the lakeside and wear a life jacket.",
  ],
  [
    "Tindhare Waterfall",
    "Kavre, Bagmati",
    "Nature",
    27.47,
    85.58,
    "September–November",
    "Travel via Dhulikhel and the roads toward Kaphaldanda for a hike to the falls. Confirm the route locally and avoid the slippery approach after heavy rain.",
  ],
  [
    "Kagbeni",
    "Mustang, Gandaki",
    "Villages",
    28.84,
    83.78,
    "March–May or September–November",
    "Explore the stone lanes and monastery above the Kali Gandaki valley. Check permits before traveling farther into Upper Mustang.",
  ],
  [
    "Chitwan National Park",
    "Chitwan, Bagmati",
    "Nature",
    27.57,
    84.49,
    "October–March",
    "Start in Sauraha and arrange a guided wildlife safari. Look for one-horned rhinos from a safe distance and follow park instructions.",
  ],
].map(([name, area, type, lat, lon, season, notes], id) => ({
  id,
  name,
  area,
  type,
  lat,
  lon,
  season,
  notes,
}));
const $ = (s) => document.querySelector(s),
  modal = $("dialog"),
  input = $("input");
document
  .querySelectorAll("i")
  .forEach((i) => (i.outerHTML = icons[i.dataset.icon]));
let saved = [];
try {
  saved = JSON.parse(localStorage.hiddenNepal || "[]");
} catch {}
let favorites = false,
  category = "All",
  region = "",
  query = "",
  locationPoint = null,
  message = "",
  request = 0;
const categories = {
  All: "layout-grid",
  Mountains: "mountain",
  Lakes: "waves",
  Villages: "house",
  Nature: "trees",
  Culture: "landmark",
};
function distance(p) {
  const rad = Math.PI / 180,
    { latitude: a, longitude: b } = locationPoint;
  return (
    12742 *
    Math.asin(
      Math.sqrt(
        Math.sin(((a - p.lat) * rad) / 2) ** 2 +
          Math.cos(a * rad) *
            Math.cos(p.lat * rad) *
            Math.sin(((b - p.lon) * rad) / 2) ** 2,
      ),
    )
  );
}
function render() {
  $("#count").textContent = saved.length || "";
  $("#saved").setAttribute("aria-pressed", favorites);
  $("#title").textContent = favorites
    ? "Saved places"
    : locationPoint
      ? "Closest destinations"
      : query
        ? "Search results"
        : "Explore destinations";
  $("#filter").innerHTML = icons["sliders-horizontal"] + (region || "Filters");
  $("#chips").innerHTML = Object.entries(categories)
    .map(
      ([name, icon]) =>
        `<button aria-pressed="${category === name}">${icons[icon]}${name}</button>`,
    )
    .join("");
  const results = places.filter(
    (p) =>
      (!favorites || saved.includes(p.name)) &&
      (!region || p.area.endsWith(region)) &&
      (category === "All" || category === p.type) &&
      [p.name, p.type, p.area, p.notes].join(" ").toLowerCase().includes(query),
  );
  if (locationPoint) results.sort((a, b) => distance(a) - distance(b));
  $("#status").textContent =
    message ||
    (locationPoint
      ? "Approximate straight-line distances"
      : query
        ? "Results for “" + query + "”"
        : "");
  if (
    favorites ||
    query ||
    region ||
    locationPoint ||
    message ||
    !results.length
  )
    $("#status").insertAdjacentHTML(
      "beforeend",
      ' <button onclick="reset()">Show all places</button>',
    );
  $("#grid").innerHTML =
    results
      .map(
        (p) =>
          `<div class="card"><button class="open" data-id="${p.id}"><img src="assets/${p.id}.webp" alt=""><strong>${p.name}</strong><small>${icons["map-pin"]}${p.area}${locationPoint ? " · " + Math.round(distance(p)) + " km" : ""}</small></button><button class="heart" aria-label="Save ${p.name}" aria-pressed="${saved.includes(p.name)}" data-save="${p.id}">${icons.heart}</button></div>`,
      )
      .join("") ||
    (favorites && !saved.length
      ? "Tap a heart to save your first destination."
      : "No matches. Try a different place or filter.");
}
function reset() {
  request++;
  favorites = false;
  category = "All";
  region = query = input.value = message = "";
  locationPoint = null;
  render();
}
function show() {
  render();
  $("#places").scrollIntoView();
}
$("form").onsubmit = (e) => {
  e.preventDefault();
  const value = input.value;
  reset();
  input.value = value;
  query = value.trim().toLowerCase();
  show();
};
$("#saved").onclick = () => {
  const on = !favorites;
  reset();
  favorites = on;
  show();
};
$(".links a").onclick = reset;
$("#chips").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    category = b.textContent.trim();
    render();
    $("#chips [aria-pressed=true]").focus({ preventScroll: true });
  }
};
document.querySelectorAll(".near").forEach(
  (b) =>
    (b.onclick = () => {
      reset();
      const token = request;
      message = "Finding your location…";
      show();
      function fail() {
        if (token === request) {
          message =
            "Location unavailable. Search by district or filter by province.";
          render();
        }
      }
      if (!navigator.geolocation) return fail();
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (token === request) {
            locationPoint = pos.coords;
            message = "";
            render();
          }
        },
        fail,
        { timeout: 10000 },
      );
    }),
);
function popup(html) {
  $("article").innerHTML = html;
  modal.showModal();
}
$("#close").onclick = () => modal.close();
$("#about").onclick = () =>
  popup(
    "<h2>Hidden Nepal</h2><p>Explore a small collection of places across Nepal. Search by district or choose Near me to sort by distance. Your coordinates stay in your browser, and hearts save places on this device.</p><p>Images are AI illustrations. Confirm routes and permits locally.</p>",
  );
$("#filter").onclick = () => {
  popup(
    '<h2>Filter by province</h2><select aria-label="Province"><option value="">All provinces</option>' +
      [...new Set(places.map((p) => p.area.split(", ").pop()))]
        .map((r) => "<option>" + r + "</option>")
        .join("") +
      '</select><button class="primary">Apply filters</button>',
  );
  $("select").value = region;
  $("article button").onclick = () => {
    region = $("select").value;
    modal.close();
    render();
  };
};
function detail(p) {
  popup(
    `<img src="assets/${p.id}.webp" alt=""><h2>${p.name}</h2>${p.area} · ${p.type}<p>${p.notes}</p><p>Best time · ${p.season}</p><a class="primary" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + ", Nepal")}">Open in Google Maps ↗</a>`,
  );
}
$("#grid").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.id) return detail(places[b.dataset.id]);
  const name = places[b.dataset.save].name;
  saved = saved.includes(name)
    ? saved.filter((n) => n !== name)
    : [...saved, name];
  try {
    localStorage.hiddenNepal = JSON.stringify(saved);
  } catch {
    message = "Saves are temporary in this browser.";
  }
  render();
  $('[data-save="' + b.dataset.save + '"]')?.focus({ preventScroll: true });
};
let slide = 0;
function landscape(step) {
  slide = (slide + step + 3) % 3;
  const [file, label, id] = [
    ["hero", "Annapurna Region", 3],
    [0, "Phoksundo Lake", 0],
    [2, "Kanyam Tea Gardens", 2],
  ][slide];
  $("header").style.backgroundImage = "url(assets/" + file + ".webp)";
  $("#caption").innerHTML = icons["map-pin"] + label;
  $("#caption").onclick = () => detail(places[id]);
}
$("#next").onclick = () => landscape(1);
$("#prev").onclick = () => landscape(-1);
landscape(0);
render();
