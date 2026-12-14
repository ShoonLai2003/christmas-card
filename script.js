const snow = document.querySelector(".snow");

for (let i = 0; i < 55; i++) {
  const flake = document.createElement("span");flake.className = "snowflake";

  const duration = 9 + Math.random() * 9;

  flake.style.left = `${Math.random() * 100}%`;
  flake.style.setProperty("--size", `${2 + Math.random() * 4}px`);
  flake.style.setProperty("--opacity", 0.25 + Math.random() * 0.5);
  flake.style.setProperty("--duration", `${duration}s`);
  flake.style.setProperty("--delay", `${-Math.random() * duration}s`);
  flake.style.setProperty("--drift", `${Math.random() * 60 - 30}px`);

  snow.appendChild(flake);
}
const lightButton = document.querySelector(".light-button");
const treeStar = document.querySelector(".tree-star");
const santaFlight = document.querySelector(".santa-flight");
const treeTiers = document.querySelectorAll(".tree-tier");

const lightColors = ["#ffd36d", "#ff7895", "#a5efff", "#b5ffd2"];
const bulbs = [];

treeTiers.forEach((tier, tierIndex) => {
  const row = document.createElement("div");row.className = "tree-lights";

  const bulbCount = 7 - tierIndex * 2;

  for (let i = 0; i < bulbCount; i++) {const bulb = document.createElement("span");bulb.className = "tree-light";
    bulb.style.setProperty("--light-color",lightColors[bulbs.length % lightColors.length]);
    row.appendChild(bulb);bulbs.push(bulb);
  }

  tier.appendChild(row);
});

lightButton.addEventListener("click", () => {
  lightButton.disabled = true;lightButton.textContent = "Lighting up…";

  bulbs.forEach((bulb, index) => {
    setTimeout(() => {bulb.classList.add("is-lit");}, index * 95);
  });

  setTimeout(() => {treeStar.classList.add("is-lit");lightButton.textContent = "Tree lit!";santaFlight.classList.add("is-flying");}, bulbs.length * 95);
});
const envelope = document.querySelector(".envelope");

santaFlight.addEventListener("animationend", (event) => {if (event.target !== santaFlight) return;envelope.hidden = false;
  envelope.classList.add("is-arriving");envelope.focus({ preventScroll: true });
});

const christmasCard = document.querySelector(".christmas-card");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

envelope.addEventListener("click", () => {envelope.disabled = true;envelope.classList.add("is-open");

  setTimeout(() => {envelope.hidden = true;christmasCard.showModal();}, reduceMotion.matches ? 0 : 780);
});

christmasCard.addEventListener("close", () => {
  envelope.classList.remove("is-open", "is-arriving");envelope.disabled = false;santaFlight.classList.remove("is-flying");

  bulbs.forEach((bulb) => bulb.classList.remove("is-lit"));treeStar.classList.remove("is-lit");

  lightButton.disabled = false;lightButton.textContent = "Light up the tree";lightButton.focus();
});