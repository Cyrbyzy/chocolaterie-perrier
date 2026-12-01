// Define the scroll threshold (in pixels)
const scrollThreshold = 950; // Change this to your desired value

// Scroll event handler
function handleScroll() {
  const scrolled = window.scrollY; // Get the current vertical scroll position
  if (scrolled > scrollThreshold) {
    tooltip.style.visibility = 'hidden'; // Hide the tooltip
  }
}

// Attach the scroll event listener to the window
window.addEventListener('scroll', handleScroll);

// Mapping of text content to URLs
const nameToURL = {
  "ACADE": "/acade",
  "Anne Peverelli": "/anne-peverelli",
  "Emmanuel Baud": "/emmanuel-baud",
  "La Charpente": "/la-charpente",
  "COPYSTART": "/copystart",
  "Cindy Jaunin": "/cindy-jaunin",
  "H.Projects": "/h-projects",
  "Joaquim Evers": "/joaquim-evers",
  "Editions Empreintes": "/editions-empreintes",
  "Eva Ascoli": "/eva-ascoli",
  "Florence Gaist/À bras le corps": "/florence-gaist",
  "Les amis de Jean Scheurer": "/jean-scheurer",
  "Lorenz Nussbaumber": "/lorenz-nussbaumber",
  "Maria Cristina Munari": "/maria-cristina-munari",
  "Marco K": "/marco-k",
  "Nora Delanoë": "/nora-delanoe",
  "Silvia Weber": "/silvia-weber",
  "Violaine Knecht/Chocolat Bleu": "/violaine-knecht",
  "Atelier-Musée Encre & Plomb": "/encre-plomb",
  "OÏKOM": "/oikom",
  "Meca Pro Automobile": "/meca-pro-automobile",
  "Atelier Poisson": "/atelier-poisson",
  "Interval Paysage": "/interval-paysage",
  "Jean-Claude Schauenberg": "/schauenberg",
  "Katherine Müller": "/katherine-muller",
  "Marc Batalla": "/marc-batalla",
  "Le club des aînés": "/le-club-des-aines",
  "PCi Ouest Lausannois": "/pci-ouest-lausannois",
  "Chocollectif": "/chocollectif",
  "PONT12": "/pont-12",
  "MK": "mk",
  "Lorenz Nussbaumer": "/lorenz-nussbaumer",
  "Dominique Troillet": "/dominique-troillet"
};

// Select all the groups with ids _1 to _9
const hoverElements = document.querySelectorAll('[id^="_"]');

// Ensure the tooltip element exists
let tooltip = document.getElementById('tooltip');
if (!tooltip) {
  tooltip = document.createElement('div');
  tooltip.id = 'tooltip';
  tooltip.style.visibility = 'hidden';
  tooltip.style.pointerEvents = 'auto';
  document.body.appendChild(tooltip);
}


// Each point lists the published ateliers whose « Bâtiment sur la carte » names it
// (window.perrierAteliers, from inc/selfserve.php), plus the names drawn on the map that are not
// atelier pages. A point with no atelier is hidden.
const ateliers = window.perrierAteliers || [];
hoverElements.forEach((element) => {
  element.dataset.point = element.id.slice(1);
  if (!ateliers.some((a) => a.point === element.dataset.point)) {
    element.style.display = 'none';
  }
});

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// The published atelier a name drawn on the map stands for, if any: by its link in nameToURL, or
// by the atelier's title at the start of the name, or as whole words inside it (« Exposition, bar
// Chocollectif » stands for Chocollectif).
function atelierForName(name) {
  const url = nameToURL[name];
  const slug = url ? url.replace(/\/+$/, '').split('/').pop() : null;
  const n = normalize(name);
  return ateliers.find((a) => {
    const t = normalize(a.title);
    return (slug && a.slug.indexOf(slug) === 0) || n.indexOf(t) === 0 || t.indexOf(n) === 0 || (' ' + n + ' ').indexOf(' ' + t + ' ') >= 0;
  });
}

function escapeHtml(s) {
  return s.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
}

// The list follows the names drawn on the map, in their order: a drawn name that stands for an
// atelier of this point becomes its link, a name drawn for an atelier now hidden or placed at
// another point is left out, and other drawn text stays as plain lines. Ateliers of this point
// with no drawn name are inserted among the links in alphabetical order.
function showTooltip(event) {
  const point = event.currentTarget.dataset.point;
  const drawn = Array.from(event.currentTarget.querySelectorAll('.names tspan')).map((t) => t.textContent.trim()).filter(Boolean);
  const here = ateliers.filter((a) => a.point === point);
  const entries = [];
  drawn.forEach((name) => {
    const a = atelierForName(name);
    if (a && a.point === point && !entries.some((e) => e.atelier === a)) {
      entries.push({ atelier: a, name: name });
    } else if (!a && !nameToURL[name]) {
      entries.push({ name: name });
    }
  });
  here.filter((a) => !entries.some((e) => e.atelier === a)).forEach((a) => {
    const at = entries.findIndex((e) => e.atelier && normalize(e.name) > normalize(a.title));
    entries.splice(at < 0 ? entries.length : at, 0, { atelier: a, name: a.title });
  });
  tooltip.innerHTML = entries.map((e) => e.atelier
    ? `<a href="${escapeHtml(e.atelier.url)}" style="color: white; display: block; text-decoration: none;">${escapeHtml(e.name)}</a>`
    : `<span style="display: block;">${escapeHtml(e.name)}</span>`).join('');
  tooltip.style.visibility = 'visible';
}


// Add only mouseover event to each hoverable element (removed mouseout event)
hoverElements.forEach((element) => {
  element.addEventListener('mouseover', showTooltip);
});

// Add a click event listener to the document to hide the tooltip when clicking outside
document.addEventListener('click', function(event) {
  if (!event.target.closest('#tooltip') && tooltip.style.visibility === 'visible') {
    tooltip.style.visibility = 'hidden';
  }
});

// Stop the click inside the tooltip from propagating up to the document
tooltip.addEventListener('click', function(event) {
  event.stopPropagation();
});