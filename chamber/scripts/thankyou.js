const params = new URLSearchParams(window.location.search);
const output = document.querySelector("#application-data");

const fields = [
    ["First name", "first-name"],
    ["Last name", "last-name"],
    ["Email address", "email"],
    ["Mobile phone", "mobile"],
    ["Business/organization", "organization"],
    ["Application date and time", "timestamp"]
];

if (output) {
    fields.forEach(([label, key]) => {
        const term = document.createElement("dt");
        const detail = document.createElement("dd");
        const value = params.get(key);

        term.textContent = label;
        detail.textContent = key === "timestamp" && value
            ? new Date(value).toLocaleString()
            : (value || "Not provided");

        output.append(term, detail);
    });
}
