
/* =========================================
   STUDYSPACE
   Homepage functionality
========================================= */


// MOBILE MENU: Opens and closes the navigation menu

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        // Keep the accessibility state in sync with the menu.
        menuToggle.setAttribute("aria-expanded", isOpen);

        // Change the menu icon depending on its state.
        menuToggle.innerHTML = isOpen
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        lucide.createIcons();
    });


    // Close the menu after selecting a navigation link.
    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = '<i data-lucide="menu"></i>';

            lucide.createIcons();
        });

    });

}


// FOOTER: Automatically displays the current year.

const currentYear = document.querySelector("#currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// INITIALISE: Confirms that the homepage JavaScript has loaded.

console.log("StudySpace homepage loaded.");
