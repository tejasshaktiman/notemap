
// =========================================
// STUDYSPACE
// Access portal interactions
// =========================================


// MAIN ELEMENTS

const startButton = document.querySelector("#startButton");

const landingScreen = document.querySelector("#landingScreen");
const portal = document.querySelector("#portal");

const roleScreen = document.querySelector("#roleScreen");
const authScreen = document.querySelector("#authScreen");

const backButton = document.querySelector("#backButton");


// FORM ELEMENTS

const loginForm = document.querySelector("#loginForm");

const identityInput = document.querySelector("#identityInput");
const identityLabel = document.querySelector("#identityLabel");

const password = document.querySelector("#password");
const passwordToggle = document.querySelector("#passwordToggle");

const authTitle = document.querySelector("#authTitle");
const authDescription = document.querySelector("#authDescription");
const authRoleIcon = document.querySelector("#authRoleIcon");

const formMessage = document.querySelector("#formMessage");


// STORE THE SELECTED ROLE

let selectedRole = "";


// INITIALIZE ICONS

function refreshIcons() {
    lucide.createIcons();
}


// =========================================
// 1. OPEN THE BLACK ACCESS PORTAL
// =========================================

startButton.addEventListener("click", () => {

    portal.classList.add("active");

    // Lock background scrolling while the portal is open.
    document.body.style.overflow = "hidden";

});


// =========================================
// 2. SELECT STUDENT OR TEACHER
// =========================================

const roleCards = document.querySelectorAll(".role-card");

roleCards.forEach((card) => {

    card.addEventListener("click", () => {

        selectedRole = card.dataset.role;

        // Update the login screen according to selected role.
        if (selectedRole === "student") {

            authTitle.textContent = "Welcome, Student.";

            authDescription.textContent =
                "Verify your student credentials to enter your campus.";

            identityLabel.textContent =
                "CAMPUS REGISTRATION NUMBER";

            identityInput.placeholder = "Enter your CRN";

            authRoleIcon.innerHTML =
                '<i data-lucide="graduation-cap"></i>';

        } else {

            authTitle.textContent = "Welcome, Teacher.";

            authDescription.textContent =
                "Verify your faculty credentials to enter your workspace.";

            identityLabel.textContent =
                "FACULTY IDENTIFICATION NUMBER";

            identityInput.placeholder = "Enter your teacher ID";

            authRoleIcon.innerHTML =
                '<i data-lucide="scan-face"></i>';

        }

        // Switch from role selection to authentication.
        roleScreen.style.display = "none";

        authScreen.classList.add("active");

        // Clear previous form data.
        loginForm.reset();
        formMessage.textContent = "";

        refreshIcons();

        // Focus the first input.
        setTimeout(() => identityInput.focus(), 300);

    });

});


// =========================================
// 3. RETURN TO ROLE SELECTION
// =========================================

backButton.addEventListener("click", () => {

    authScreen.classList.remove("active");

    roleScreen.style.display = "flex";

    loginForm.reset();

    formMessage.textContent = "";

    password.type = "password";

    passwordToggle.innerHTML = '<i data-lucide="eye"></i>';

    refreshIcons();

});


// =========================================
// 4. SHOW / HIDE PASSWORD
// =========================================

passwordToggle.addEventListener("click", () => {

    const passwordIsHidden = password.type === "password";

    password.type = passwordIsHidden ? "text" : "password";

    passwordToggle.innerHTML = passwordIsHidden
        ? '<i data-lucide="eye-off"></i>'
        : '<i data-lucide="eye"></i>';

    passwordToggle.setAttribute(
        "aria-label",
        passwordIsHidden ? "Hide password" : "Show password"
    );

    refreshIcons();

});


// =========================================
// 5. LOGIN FORM
// =========================================

loginForm.addEventListener("submit", (event) => {

    // Prevent the browser from reloading the page.
    event.preventDefault();

    const identity = identityInput.value.trim();
    const classCode = document.querySelector("#classCode").value.trim();
    const enteredPassword = password.value;

    if (!identity || !classCode || !enteredPassword) {

        formMessage.textContent = "Please complete all fields.";

        return;

    }

    // Frontend demonstration only.
    // Real credential verification must happen on the backend.

    formMessage.textContent = "ACCESS GATEWAY READY — AUTHENTICATION NOT CONNECTED.";

});


// =========================================
// 6. FORGOT PASSWORD
// =========================================

document.querySelector("#forgotPassword").addEventListener("click", (event) => {

    event.preventDefault();

    formMessage.textContent =
        "Contact your class administrator for password assistance.";

});
