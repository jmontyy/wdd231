import { createCard, validItem, readItem, saveItem, notice } from "./armory.js";

const form = document.querySelector("#entry");
const modal = document.querySelector("#confirm");
const fields = form.elements;
function preview() {
    const item = readItem(new FormData(form));
    item.name ||= "Weapon name";
    if (!Number.isInteger(item.tier)) item.tier = "—";
    if (!item.img.startsWith("https://")) item.img = "";
    document.querySelector("#preview").replaceChildren(createCard(item));
}

form.addEventListener("input", () => {
    fields.img.setCustomValidity("");
    preview();
});
form.addEventListener("submit", event => {
    event.preventDefault();
    const item = readItem(new FormData(form));
    if (!validItem(item)) {
        fields.img.setCustomValidity("Enter a valid HTTPS image URL.");
        form.reportValidity();
        return;
    }
    document.querySelector("#summary").textContent = `Save ${item.name} as a tier ${item.tier} ${item.class.toLowerCase()} weapon in this browser?`;
    modal.showModal();
});

document.querySelector("#save").addEventListener("click", () => {
    const item = readItem(new FormData(form));
    modal.close();
    try {
        saveItem(item);
    } catch {
        notice.textContent = "Could not save this weapon. Check that browser storage is available and has space.";
        notice.scrollIntoView();
        return;
    }
    fields.name.value = item.name;
    form.submit();
});

preview();
