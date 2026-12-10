import { createCard, loadCatalog, savedItems, notice } from "./armory.js";

const catalog = await loadCatalog();
const search = document.querySelector("#search");
const buttons = [...document.querySelectorAll(".buttons button")];

function render() {
    let saved = [];
    try {
        saved = savedItems();
    } catch {
        notice.textContent = "Your saved weapons could not be read.";
    }
    const enabled = buttons.filter(button => button.classList.contains("selected")).map(button => button.textContent);
    const query = search.value.trim().toLowerCase();
    const matches = [...catalog, ...saved].filter(item => enabled.includes(item.class) && item.name.toLowerCase().includes(query));
    const tiers = [...new Set(matches.map(item => item.tier))].sort((a, b) => a - b);
    document.querySelector("#count").textContent = matches.length
        ? `${matches.length} weapon${matches.length === 1 ? "" : "s"}`
        : "No matching weapons. Try another name or enable a class.";
    document.querySelector("#tiers").replaceChildren(...tiers.map(tier => {
        const section = document.createElement("section");
        const heading = document.createElement("h2");
        heading.className = "tier-label";
        const number = document.createElement("strong");
        number.textContent = tier;
        heading.append("Tier ", number);
        const row = document.createElement("div");
        row.className = "row";
        row.tabIndex = 0;
        row.append(...matches.filter(item => item.tier === tier).map(item => createCard(item, "lazy")));
        section.append(heading, row);
        return section;
    }));
}

buttons.forEach(button => button.addEventListener("click", () => {
    button.classList.toggle("selected");
    render();
}));
search.addEventListener("input", render);
window.addEventListener("armorychange", render);
window.addEventListener("pageshow", render);
render();
