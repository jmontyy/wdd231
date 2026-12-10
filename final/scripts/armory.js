const key = "terraria-armory.weapons.v1";
export const classes = ["Melee", "Ranged", "Magic", "Summon"];
export const notice = document.querySelector("#notice");

export function readItem(data) {
    const tier = data.get("tier");
    return {
        name: (data.get("name") || "").trim(),
        class: data.get("class"),
        img: (data.get("img") || "").trim(),
        tier: tier && tier.trim() ? Number(tier) : NaN
    };
}

export function validItem(item) {
    if (!item || typeof item.name !== "string" || !item.name.trim() || item.name.length > 80) return false;
    if (!classes.includes(item.class) || !Number.isInteger(item.tier) || item.tier < 0 || item.tier > 999) return false;
    try {
        return new URL(item.img).protocol === "https:";
    } catch {
        return false;
    }
}

export function savedItems() {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const items = JSON.parse(raw);
    if (!Array.isArray(items)) throw new Error("Invalid saved collection");
    return items.filter(validItem);
}

export function saveItem(item) {
    localStorage.setItem(key, JSON.stringify([...savedItems(), item]));
}

export async function loadCatalog() {
    try {
        const response = await fetch(new URL("../data/items.json", import.meta.url));
        if (!response.ok) throw new Error("Catalog unavailable");
        return await response.json();
    } catch {
        notice.textContent = "The built-in catalog could not load. Refresh to try again.";
        return [];
    }
}

export function createCard(item, loading = "eager") {
    const card = document.createElement("figure");
    card.className = "card";
    const art = document.createElement("div");
    art.className = "art";
    const img = new Image();
    img.alt = "";
    img.loading = loading;
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => { img.src = "images/unknown.png"; }, { once: true });
    img.src = item.img || "images/unknown.png";
    art.append(img);
    const caption = document.createElement("figcaption");
    const details = document.createElement("small");
    details.textContent = `${item.class} · Tier ${item.tier}`;
    const name = document.createElement("h3");
    name.textContent = item.name;
    caption.append(details, name);
    card.append(art, caption);
    return card;
}

const menu = document.querySelector("#menu");
menu.addEventListener("click", () => {
    const open = document.querySelector("#nav").classList.toggle("open");
    menu.title = open ? "Close navigation menu" : "Open navigation menu";
    menu.textContent = open ? "×" : "☰";
});
const clear = document.querySelector("#clear-dialog");
document.querySelector("#clear").addEventListener("click", () => clear.showModal());
document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelector("#erase").addEventListener("click", () => {
    clear.close();
    try {
        localStorage.removeItem(key);
        notice.textContent = "Saved weapons cleared.";
        window.dispatchEvent(new Event("armorychange"));
    } catch {
        notice.textContent = "Browser storage is unavailable.";
    }
});
window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) window.dispatchEvent(new Event("armorychange"));
});
