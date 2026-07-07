// elements

const portal = document.querySelector(".portal");
const door = document.querySelector(".door");
const button = document.getElementById("enterBtn");
const sidebar = document.querySelector(".sidebar");

// open door

button.addEventListener("click", () => {

    portal.classList.add("open");

    button.disabled = true;
    button.style.pointerEvents = "none";

});

// optional: close with escape

document.addEventListener("keydown", (e) => {

    if (e.key !== "Escape") return;

    portal.classList.remove("open");

    button.disabled = false;
    button.style.pointerEvents = "auto";

});

// optional: reopen on door click

door.addEventListener("click", () => {

    if (!portal.classList.contains("open")) return;

    portal.classList.remove("open");

    button.disabled = false;
    button.style.pointerEvents = "auto";

});