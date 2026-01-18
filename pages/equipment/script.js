// Initialize Typed.js
document.addEventListener("DOMContentLoaded", () => {
  const typedSubtitle = new Typed("#typed-subtitle", {
    strings: [
      "Tools designed to elevate every brew",
      "From beginner to connoisseur",
      "Crafted for coffee perfection",
    ],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true,
    cursorChar: "|",
  });

  // Equipment detail modal handlers
  const detailModal = new bootstrap.Modal(
    document.getElementById("detailModal"),
  );

  document.querySelectorAll(".btn-detail").forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const equipmentId = this.dataset.id;
      const equipment = equipmentData[equipmentId];

      if (equipment) {
        // Update modal content
        document.getElementById("modalTitle").textContent = equipment.name;
        document.getElementById("modalDescription").textContent =
          equipment.description;
        document.getElementById("modalCoffee").textContent = equipment.coffee;

        // Build steps list
        const stepsList = document.getElementById("modalSteps");
        stepsList.innerHTML = "";
        equipment.steps.forEach((step) => {
          const li = document.createElement("li");
          li.textContent = step;
          stepsList.appendChild(li);
        });

        // Show modal
        detailModal.show();
      }
    });
  });
});

const equipmentData = {
  espresso: {
    name: "Espresso Machine",
    description:
      "Professional-grade espresso machine for crafting rich, intense shots with precision temperature control and steam wand for milk frothing.",
    steps: [
      "Fill the water reservoir with fresh, cold water",
      "Grind medium-fine espresso beans and tamp evenly into the portafilter",
      "Lock the portafilter into the group head",
      "Place cup under the spout and initiate extraction",
      "Extract for 25-30 seconds until you reach about 1-1.5 oz",
      "Allow espresso to settle for a few seconds before drinking",
    ],
    coffee: "Medium-dark roast, espresso blend (9-10 bar pressure recommended)",
  },
  french: {
    name: "French Press",
    description:
      "Classic immersion brewing method that highlights the full body and complex flavors of your coffee with a rich, smooth cup.",
    steps: [
      "Heat water to 195-205°F (90-96°C)",
      "Add coarse ground coffee to the empty French press (1:4 coffee to water ratio)",
      "Pour hot water and let bloom for 30 seconds",
      "Stir gently and add remaining water",
      "Place the lid on top without pressing down",
      "Steep for 4 minutes, then slowly press the plunger down",
      "Pour immediately into your cup",
    ],
    coffee: "Medium-dark roast, coarse grind for best results",
  },
  pourover: {
    name: "Pour-Over Kit",
    description:
      "Complete set with ceramic dripper, filters, and gooseneck kettle for precise, manual brewing control and clean, bright flavors.",
    steps: [
      "Place filter in the dripper and rinse with hot water",
      "Add medium-fine ground coffee (1:15 coffee to water ratio)",
      "Pour hot water (200°F) in circular motions, starting with a bloom pour",
      "Bloom for 45 seconds with just enough water to saturate grounds",
      "Continue pouring slowly in circular motions for 2-3 minutes total",
      "Wait for all water to drain through the grounds",
      "Enjoy your clean, flavorful cup of pour-over coffee",
    ],
    coffee: "Single-origin, light to medium roast, medium-fine grind",
  },
  aeropress: {
    name: "AeroPress",
    description:
      "Compact, portable brewer using air pressure for smooth, full-flavored coffee in seconds with easy cleanup.",
    steps: [
      "Insert a microfilter into the metal filter basket",
      "Add fine-medium ground coffee (about 0.3 oz per 5 oz water)",
      "Pour hot water (175-185°F) to fill the chamber",
      "Stir for 10 seconds to ensure all grounds are wet",
      "Attach the plunger and press down slowly over 30 seconds",
      "Use steady, even pressure until you hear a hissing sound",
      "Remove and enjoy your rich, smooth coffee",
    ],
    coffee: "Any roast level, fine-medium grind, versatile brewing",
  },
};
