let toastTimer;

function showToast(type = "success", message) {
    const id = type === "success" ? "#toast-success" : "#toast-warning";
    const toast = document.querySelector(id);

    toast.classList.remove("hidden");
    toast.querySelector(".toast-message").innerHTML = message;

    if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
    }

    toastTimer = setTimeout(() => {
        hideToast();
    }, 3000);
}

function hideToast(type = "success") {
    if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
    }

    const id = type === "success" ? "#toast-success" : "#toast-warning";
    const toast = document.querySelector(id);
    toast.classList.add("hidden");
}

document
    .querySelector("#toast-success button")
    .addEventListener("click", () => hideToast());
document
    .querySelector("#toast-warning button")
    .addEventListener("click", () => hideToast("warning"));
