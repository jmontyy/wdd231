import { attractions } from "../data/attractions.mjs";

const grid = document.querySelector("#discover-grid");

attractions.forEach(place => {
    const card = document.createElement("article");
    card.className = "business-card";
    card.style.gridArea = place.id;

    const heading = document.createElement("h2");
    heading.textContent = place.name;

    const figure = document.createElement("figure");
    const image = document.createElement("img");
    image.src = place.image;
    image.alt = `Photo pending for ${place.name}`;
    image.width = 300;
    image.height = 200;
    image.loading = "lazy";
    figure.append(image);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    description.textContent = place.description;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "cta-button";
    button.textContent = "Learn More";
    button.setAttribute("aria-label", `Learn more about ${place.name}`);
    button.addEventListener("click", () => window.location.assign(place.url));

    card.append(heading, figure, address, description, button);
    grid.append(card);
});

const message = document.querySelector("#visit-message");
const now = Date.now();
const day = 86400000;
let lastVisit = 0;

try {
    lastVisit = Number(localStorage.getItem("discoverLastVisit"));
    localStorage.setItem("discoverLastVisit", String(now));
} catch (error) {
    // The gallery remains usable when storage is unavailable.
}

if (!lastVisit) {
    message.textContent = "Welcome! Let us know if you have any questions.";
} else if (now - lastVisit < day) {
    message.textContent = "Back so soon! Awesome!";
} else {
    const days = Math.floor((now - lastVisit) / day);
    message.textContent = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
}
