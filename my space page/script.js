
/* =========================================
   MY STUDY SPACE
   JavaScript functionality
========================================= */


// WELCOME: Controls the student's welcome message.
// Later, the name will come from the login system.

const studentName = "Student";

const welcomeHeading = document.querySelector(".welcome-section h1");

if (welcomeHeading) {
    welcomeHeading.textContent = `Welcome back, ${studentName}.`;
}


// SUBJECTS: Controls how subject cards expand and collapse.
// Only one subject can remain open at a time.

const subjectCards = document.querySelectorAll(".subject-card");

subjectCards.forEach((card) => {

    card.addEventListener("toggle", () => {

        // Ignore the card if it was just closed.
        if (!card.open) return;

        // Close every other subject card.
        subjectCards.forEach((otherCard) => {

            if (otherCard !== card) {
                otherCard.open = false;
            }

        });

    });

});


// UPDATES: Temporary data for dashboard notifications.
// Later, these values will come from the backend.

const updates = {
    notes: 0,
    assignments: 0,
    questions: 0,
    announcements: 0
};

// Check the dashboard data in the browser console.
console.log("Dashboard loaded:", updates);

/* =========================================
   SUBJECT SEARCH
   Filters subjects by name or subject code
========================================= */

const subjectSearch = document.querySelector("#subjectSearch");

const noResults = document.querySelector("#noResults");

if (subjectSearch && noResults) {

    subjectSearch.addEventListener("input", () => {

        // Get the search text and convert it to lowercase.
        const searchText = subjectSearch.value.trim().toLowerCase();

        let visibleSubjects = 0;

        // Check every subject card.
        subjectCards.forEach((card) => {

            const subjectName = card.querySelector("h3").textContent.toLowerCase();
            const subjectCode = card.querySelector(".subject-info p").textContent.toLowerCase();

            // Match the search against the subject name or code.
            const matches =
                subjectName.includes(searchText) ||
                subjectCode.includes(searchText);

            // Hide subjects that don't match.
            card.hidden = !matches;

            if (matches) {
                visibleSubjects++;
            }

        });

        // Show a message if no subjects match.
        noResults.hidden = visibleSubjects !== 0;

    });

}