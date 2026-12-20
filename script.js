// 1. grab the glass from the page
const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;


// 3. when a key is pressed...
document.onkeydown = function (event) {
    switch (event.key) {
        case "ArrowUp": y = Math.min(Math.max(y - 10, 0), 300); break;
        case "ArrowDown": y = Math.min(Math.max(y + 10, 0), 300); break;
        case "ArrowLeft": x = Math.min(Math.max(x - 10, 0), 600); break;
        case "ArrowRight": x = Math.min(Math.max(x + 10, 0), 600); break;
        default: return;
    }

    // d. move: put the glass at the new position
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    for (const candy of candies) {
        if (x === candy.offsetLeft && y === candy.offsetTop) {
            candy.classList.add("big");
            stage.classList.add("open-" + candy.id);
        } else {
            candy.classList.remove("big");
            stage.classList.remove("open-" + candy.id);
        }
    }
};