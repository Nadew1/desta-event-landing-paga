const form = document.getElementById("event-form");
const list = document.getElementById("event-list");
const emptyState = document.getElementById("empty-state");
const template = document.getElementById("event-item-template");
const themeToggle = document.getElementById("theme-toggle");
const packageGrid = document.getElementById("package-grid");

const PACKAGES = {
  Conference: ["A/V setup", "Coffee service", "Branded stage design"],
  Wedding: ["Floral decor", "Photography", "Live band"],
  Workshop: ["Training kits", "Breakout room", "Lunch buffet"],
  Party: ["DJ booth", "Photo corner", "Custom cake"],
};

let events = loadEvents();

renderPackages("Conference");
renderEvents();
hydrateTheme();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const eventRecord = {
    id: crypto.randomUUID(),
    name: document.getElementById("event-name").value.trim(),
    date: document.getElementById("event-date").value,
    type: document.getElementById("event-type").value,
    guests: Number(document.getElementById("event-guests").value),
  };

  events.unshift(eventRecord);
  persistEvents();
  renderEvents();
  renderPackages(eventRecord.type);
  form.reset();
});

themeToggle.addEventListener("click", () => {
  const root = document.documentElement;
  const isDark = root.classList.toggle("dark");
  localStorage.setItem("desta-theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
});

function renderEvents() {
  list.innerHTML = "";
  emptyState.hidden = events.length > 0;

  for (const eventRecord of events) {
    const node = template.content.firstElementChild.cloneNode(true);
    node.querySelector(".event-title").textContent = eventRecord.name;
    node.querySelector(".event-meta").textContent = `${eventRecord.type} • ${eventRecord.date} • ${eventRecord.guests} guests`;

    node.querySelector("button").addEventListener("click", () => {
      events = events.filter((candidate) => candidate.id !== eventRecord.id);
      persistEvents();
      renderEvents();
    });

    list.append(node);
  }
}

function renderPackages(type) {
  packageGrid.innerHTML = "";

  PACKAGES[type].forEach((item) => {
    const card = document.createElement("article");
    card.className = "package";
    card.innerHTML = `<h3>${type}</h3><p>${item}</p>`;
    packageGrid.append(card);
  });
}

function persistEvents() {
  localStorage.setItem("desta-events", JSON.stringify(events));
}

function loadEvents() {
  const raw = localStorage.getItem("desta-events");
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function hydrateTheme() {
  const storedTheme = localStorage.getItem("desta-theme");
  if (storedTheme === "dark") {
    document.documentElement.classList.add("dark");
    themeToggle.textContent = "☀️ Light mode";
  }
}
