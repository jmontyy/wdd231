import { createCard, readItem, validItem } from "./armory.js";

const item = readItem(new URLSearchParams(location.search));
if (validItem(item)) {
    document.querySelector("#result").replaceChildren(createCard(item));
    document.querySelector("#image-value").textContent = `Image URL: ${item.img}`;
} else {
    document.querySelector("#message").textContent = "No complete submission was found. Use the contribution form to add a weapon.";
}
