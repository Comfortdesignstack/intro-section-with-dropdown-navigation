const dropdownButtons = document.querySelectorAll(".dropdown-btn");
const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");
const nav = document.querySelector("nav");


dropdownButtons.forEach(button => {

    button.addEventListener("click", (e) => {

        e.stopPropagation();

        const menu = button.nextElementSibling;
        const arrow = button.querySelector("img");

        dropdownButtons.forEach(otherButton => {

            if (otherButton !== button) {
                otherButton.nextElementSibling.classList.remove("show");
                otherButton.querySelector("img").classList.remove("rotate");
            }

        });

        menu.classList.toggle("show");
        arrow.classList.toggle("rotate");

    });

});


document.addEventListener("click", () => {

    dropdownButtons.forEach(button => {

        button.nextElementSibling.classList.remove("show");
        button.querySelector("img").classList.remove("rotate");

    });

});


menuBtn.addEventListener("click", () => {
    nav.classList.add("active");
});


closeBtn.addEventListener("click", () => {
    nav.classList.remove("active");
});