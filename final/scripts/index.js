import { createCard, loadCatalog } from "./armory.js";

const items = await loadCatalog();
const featured = items.filter((item, index) => items.findIndex(other => other.class === item.class) === index);
const previous = document.querySelector("#prev");
const next = document.querySelector("#next");
let index = 0;

function show(offset) {
    index = (index + offset + featured.length) % featured.length;
    document.querySelector("#slide").replaceChildren(createCard(featured[index]));
    document.querySelector("#position").textContent = `${index + 1} / ${featured.length}`;
    document.querySelector("#markers").replaceChildren(...featured.map((_, position) => {
        const marker = document.createElement("i");
        marker.classList.toggle("active", position === index);
        return marker;
    }));
}

previous.disabled = next.disabled = featured.length < 2;
previous.addEventListener("click", () => show(-1));
next.addEventListener("click", () => show(1));
if (featured.length) show(0);
