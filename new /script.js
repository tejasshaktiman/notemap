
// =========================================
// STUDYSPACE — LOGIN LOGIC
// =========================================


// 1. Get HTML elements

const roleSection = document.getElementById("role-section");
const formSection = document.getElementById("form-section");

const roleCards = document.querySelectorAll(".role-card");

const continueButton = document.getElementById("continue-button");
const backButton = document.getElementById("back-button");

const loginForm = document.getElementById("login-form");

const identityInput = document.getElementById("identity");
const classCodeInput = document.getElementById("class-code");
const passwordInput = document.getElementById("password");

const identityLabel = document.getElementById("identity-label");

const formTitle = document.getElementById("form-title");
const formEyebrow = document.getElementById("form-eyebrow");
const formDescription = document.getElementById("form-description");

const formRoleIcon = document.getElementById("form-role-icon");

const passwordToggle = document.getElementById("password-toggle");

const loginButton = document.getElementById("login-button");
const loginButtonText = document.getElementById("login-button-text");

const formMessage = document.getElementById("form-message");

const forgotButton = document.getElementById("forgot-button");

let selectedRole = "student";


// 2. Update footer year

document.getElementById("current-year").textContent =
    new Date().getFullYear();


// 3. Select a role

roleCards.forEach((card) => {

    card.addEventListener("click", () => {

        selectedRole = card.dataset.role;

        // Visually highlight the selected role.
        roleCards.forEach((item) => {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

        // Update the page theme.
        document.body.dataset.role = selectedRole;

    });

});


// 4. Continue to the login form

continueButton.addEventListener("click", () => {

    configureLoginForm();

    roleSection.classList.add("hidden");
    formSection.classList.add("visible");

    // Put the cursor in the first input.
    setTimeout(() => {
        identityInput.focus();
    }, 350);

});


// 5. Change form content according to role

function configureLoginForm() {

    clearMessage();

    // STUDENT LOGIN
    if (selectedRole === "student") {

        formEyebrow.textContent = "STUDENT ACCESS";

        formTitle.textContent = "Welcome back.";

        formDescription.textContent =
            "Enter your details to access your learning space.";

        identityLabel.textContent =
            "CAMPUS REGISTRATION NUMBER";

        identityInput.placeholder = "Enter your CRN";

        formRoleIcon.innerHTML =
            '<i data-lucide="graduation-cap"></i>';

        loginButtonText.textContent = "Enter StudySpace";

    }

    // TEACHER LOGIN
    else {

        formEyebrow.textContent = "FACULTY ACCESS";

        formTitle.textContent = "Welcome, teacher.";

        formDescription.textContent =
            "Sign in to manage your classes and resources.";

        identityLabel.textContent =
            "FACULTY IDENTIFICATION NUMBER";

        identityInput.placeholder = "Enter your teacher ID";

        formRoleIcon.innerHTML =
            '<i data-lucide="presentation"></i>';

        loginButtonText.textContent = "Access Faculty Space";

    }

    // Refresh icons after changing their HTML.
    lucide.createIcons();

}


// 6. Go back to role selection

backButton.addEventListener("click", () => {

    formSection.classList.remove("visible");
    roleSection.classList.remove("hidden");

    clearMessage();

    passwordInput.value = "";

});


// 7. Show / hide password

passwordToggle.addEventListener("click", () => {

    const isHidden = passwordInput.type === "password";

    passwordInput.type = isHidden ? "text" : "password";

    passwordToggle.innerHTML = isHidden
        ? '<i data-lucide="eye-off"></i>'
        : '<i data-lucide="eye"></i>';

    passwordToggle.setAttribute(
        "aria-label",
        isHidden ? "Hide password" : "Show password"
    );

    lucide.createIcons();

});


// 8. Display form messages

function showMessage(message, type = "error") {

    formMessage.textContent = message;

    formMessage.className = "form-message";

    if (type === "success") {
        formMessage.classList.add("success");
    }

}

function clearMessage() {

    formMessage.textContent = "";
    formMessage.className = "form-message";

}


// 9. Forgot password

forgotButton.addEventListener("click", () => {

    showMessage(
        "Please contact your class administrator to reset your password."
    );

});


// 10. Login form submission

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    clearMessage();

    const identity = identityInput.value.trim();
    const classCode = classCodeInput.value.trim();
    const password = passwordInput.value;

    // Basic frontend validation.
    if (!identity || !classCode || !password) {

        showMessage("Please fill in all three fields.");

        return;

    }

    // Prevent multiple submissions.
    loginButton.disabled = true;
    loginButtonText.textContent = "Connecting...";


    /*
    =========================================
    BACKEND INTEGRATION — IMPORTANT
    =========================================

    Replace the demo section below when the
    backend authentication API is ready.

    Suggested API endpoint:

    POST /api/auth/login

    Example request body:

    {
        role: "student",
        identity: "YOUR_CRN",
        classCode: "YOUR_CLASS_CODE",
        password: "YOUR_PASSWORD"
    }

    The backend should:
    1. Validate the selected role.
    2. Find the student using their CRN,
       or teacher using their teacher ID.
    3. Verify class membership / permissions.
    4. Verify the password securely.
    5. Create a secure session.
    6. Return the user's authorized dashboard URL.

    IMPORTANT:
    Never store plain-text passwords.
    Never put database service keys here.
    Use secure, HTTP-only session cookies.
    */


    try {

        // TEMPORARY DEMO — remove when API is connected.

        await new Promise(resolve => setTimeout(resolve, 900));

        showMessage(
            "Login interface is ready. Backend authentication is not connected yet.",
            "success"
        );

        /*
        BACKEND VERSION — replace the demo above:

        const response = await fetch("/api/auth/login", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "include",

            body: JSON.stringify({
                role: selectedRole,
                identity: identity,
                classCode: classCode,
                password: password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Login failed.");
        }

        // The backend should return an authorized destination.
        window.location.href = result.redirectUrl;
        */

    }

    catch (error) {

        showMessage(error.message || "Something went wrong.");

    }

    finally {

        loginButton.disabled = false;

        loginButtonText.textContent =
            selectedRole === "student"
                ? "Enter StudySpace"
                : "Access Faculty Space";

    }

});


// 11. Initialize icons

lucide.createIcons();
