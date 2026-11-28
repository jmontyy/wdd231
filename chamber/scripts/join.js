const timestampField = document.querySelector("#timestamp");

if (timestampField) {
    timestampField.value = new Date().toISOString();
}

document.querySelectorAll("[data-dialog]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        document.getElementById(link.dataset.dialog)?.showModal();
    });
});

document.querySelectorAll(".dialog-close").forEach(button => {
    button.addEventListener("click", () => button.closest("dialog").close());
});

document.querySelectorAll("dialog").forEach(dialog => {
    dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close();
    });
});
