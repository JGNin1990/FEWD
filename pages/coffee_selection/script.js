// DOM Elements
const coffeeGrid = document.getElementById("coffeeGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

// Initialize Typed.js for subtitle animation
document.addEventListener("DOMContentLoaded", () => {
  new Typed("#typed-text", {
    strings: [
      "Explore our blends and single-origin coffees",
      "Discover flavors from around the world",
      "Find your perfect brew",
    ],
    typeSpeed: 40,
    backSpeed: 30,
    loop: true,
    backDelay: 2000,
  });

  // Initial render
  renderCoffees(coffees);
});

// Render coffee cards
function renderCoffees(coffeesToRender) {
  coffeeGrid.innerHTML = "";
  console.log("hello");
  if (coffeesToRender.length === 0) {
    noResults.style.display = "block";
    resultCount.textContent = "No results found";
    return;
  }

  noResults.style.display = "none";
  resultCount.textContent = `Showing ${coffeesToRender.length} coffee${coffeesToRender.length !== 1 ? "s" : ""}`;

  coffeesToRender.forEach((coffee, index) => {
    const card = document.createElement("div");
    card.className = "coffee-card";
    card.style.setProperty("--card-index", index);

    const tastingNotesHTML = coffee.tastingNotes
      .map((note) => `<span class="note-badge">${note}</span>`)
      .join("");

    card.innerHTML = `
            <img src="${coffee.image}" alt="${coffee.name}" class="coffee-image">
            <h3 class="coffee-name">${coffee.name}</h3>
            <p class="coffee-description">${coffee.description}</p>
            <div class="coffee-meta">
                <div class="meta-item">
                    <span class="meta-label">Brewing:</span> ${coffee.brewingMethod}
                </div>
                <div class="tasting-notes">${tastingNotesHTML}</div>
            </div>
            <div class="card-buttons">
                <button class="btn-details" onclick="showDetails(${coffee.id})">View Details</button>
            </div>
        `;

    coffeeGrid.appendChild(card);
  });
}

// Filter coffees based on search input
function filterCoffees() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm === "") {
    renderCoffees(coffees);
    return;
  }

  const filtered = coffees.filter((coffee) => {
    const name = coffee.name.toLowerCase();
    const description = coffee.description.toLowerCase();
    const notes = coffee.tastingNotes.join(" ").toLowerCase();
    const method = coffee.brewingMethod.toLowerCase();

    return (
      name.includes(searchTerm) ||
      description.includes(searchTerm) ||
      notes.includes(searchTerm) ||
      method.includes(searchTerm)
    );
  });

  renderCoffees(filtered);
}

// Show coffee details in modal
function showDetails(coffeeId) {
  const coffee = coffees.find((c) => c.id === coffeeId);

  if (!coffee) return;

  document.getElementById("modalCoffeeTitle").textContent = coffee.name;
  document.getElementById("modalCoffeeImage").src = coffee.image;
  document.getElementById("modalCoffeeImage").alt = coffee.name;
  document.getElementById("modalOrigin").textContent = coffee.origin;
  document.getElementById("modalRoast").textContent = coffee.roastLevel;
  document.getElementById("modalTasting").textContent =
    coffee.tastingNotes.join(", ");
  document.getElementById("modalBrewing").textContent = coffee.brewingMethod;
  document.getElementById("modalTips").textContent = coffee.tips;

  const modal = new bootstrap.Modal(document.getElementById("coffeeModal"));
  modal.show();
}

// Search event listeners
searchInput.addEventListener("input", filterCoffees);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    filterCoffees();
  }
});

const coffees = [
  {
    id: 1,
    name: "Ethiopian Yirgacheffe",
    description:
      "Single-origin from the birthplace of coffee with floral and fruity notes.",
    image: "../../images/home/art_of_pour.jpg",
    tastingNotes: ["Floral", "Blueberry", "Tea-like"],
    brewingMethod: "Pour Over",
    origin: "Yirgacheffe, Ethiopia",
    roastLevel: "Light",
    tips: "Brew at 200°F for 3-4 minutes to highlight delicate flavors.",
  },
  {
    id: 2,
    name: "Colombian Huila",
    description:
      "Balanced, smooth coffee with chocolate and caramel undertones.",
    image: "../../images/home/art_of_pour.jpg",
    tastingNotes: ["Chocolate", "Caramel", "Nutty"],
    brewingMethod: "Espresso",
    origin: "Huila, Colombia",
    roastLevel: "Medium",
    tips: "Perfect for espresso; extract for 25-30 seconds for rich crema.",
  },
  {
    id: 3,
    name: "Kenyan AA",
    description: "Bright and complex with wine-like acidity and berry notes.",
    image: "../../images/home/art_of_pour.jpg",
    tastingNotes: ["Citrus", "Blackberry", "Wine-like"],
    brewingMethod: "Chemex",
    origin: "Central Kenya",
    roastLevel: "Medium-Light",
    tips: "Use Chemex with medium-coarse grounds for clean, vibrant cup.",
  },
  {
    id: 4,
    name: "Brazilian Cerrado",
    description: "Full-bodied with sweet, chocolatey flavor and low acidity.",
    image: "../../images/home/art_of_pour.jpg",
    tastingNotes: ["Chocolate", "Walnut", "Brown Sugar"],
    brewingMethod: "French Press",
    origin: "Cerrado, Brazil",
    roastLevel: "Dark",
    tips: "Coarse grind in French press for 4 minutes; don't overbrew.",
  },
  {
    id: 5,
    name: "Guatemalan Huehuetenango",
    description: "Complex blend with spice notes and subtle fruit undertones.",
    image: "../../images/home/art_of_pour.jpg",
    tastingNotes: ["Spice", "Plum", "Smoke"],
    brewingMethod: "AeroPress",
    origin: "Huehuetenango, Guatemala",
    roastLevel: "Medium-Dark",
    tips: "Try the inverted method for 2 minutes; add 10-second bloom.",
  },
  {
    id: 6,
    name: "Indonesian Sumatra",
    description: "Earthy and full-bodied with herbal notes and low acidity.",
    image: "../../images/home/art_of_pour.jpg",
    tastingNotes: ["Earthy", "Herbal", "Tobacco"],
    brewingMethod: "Moka Pot",
    origin: "Sumatra, Indonesia",
    roastLevel: "Dark",
    tips: "Use finely ground beans for strong, intense flavor in Moka pot.",
  },
  {
    id: 7,
    name: "Costa Rican Tarrazú",
    description: "Smooth with chocolate sweetness and subtle red fruit notes.",
    image: "../../images/home/art_of_pour.jpg",
    tastingNotes: ["Chocolate", "Strawberry", "Sweet"],
    brewingMethod: "Pour Over",
    origin: "Tarrazú, Costa Rica",
    roastLevel: "Medium",
    tips: "Medium grind at 195°F; ideal for daily morning cup.",
  },
  {
    id: 8,
    name: "Peruvian Andean Blend",
    description: "Mild and balanced with citrus notes and smooth finish.",
    image: "../../images/home/art_of_pour.jpg",
    tastingNotes: ["Citrus", "Almond", "Vanilla"],
    brewingMethod: "Drip",
    origin: "Andes, Peru",
    roastLevel: "Light-Medium",
    tips: "Great for drip machines; complements pastries well.",
  },
];
