
/* =========================================
   STUDYSPACE — SIGNUP EXPERIENCE
========================================= */

// Main page stages
const welcomeStage = document.getElementById("welcomeStage");
const signupStage = document.getElementById("signupStage");
const loadingStage = document.getElementById("loadingStage");

// Buttons
const getStartedButton = document.getElementById("getStartedButton");
const backButton = document.getElementById("backButton");
const enterButton = document.getElementById("enterButton");

// Form elements
const signupForm = document.getElementById("signupForm");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const formError = document.getElementById("formError");

let selectedRole = "student";
let animationStarted = false;


/* =========================================
   1. SWITCH BETWEEN THE WELCOME AND SIGNUP
========================================= */

function showStage(stageToShow) {
    [welcomeStage, signupStage, loadingStage].forEach(stage => {
        stage.classList.remove("active");
    });

    stageToShow.classList.add("active");
}

getStartedButton.addEventListener("click", () => {
    showStage(signupStage);
});

backButton.addEventListener("click", () => {
    showStage(welcomeStage);
});


/* =========================================
   2. STUDENT / TEACHER ROLE SELECTION
========================================= */

const roleOptions = document.querySelectorAll(".role-option");
const identityLabel = document.getElementById("identityLabel");
const identityInput = document.getElementById("crn");

roleOptions.forEach(option => {
    option.addEventListener("click", () => {

        roleOptions.forEach(button => {
            button.classList.remove("selected");
        });

        option.classList.add("selected");
        selectedRole = option.dataset.role;

        // The student enters a CRN.
        // The teacher enters their Teacher ID.
        if (selectedRole === "teacher") {
            identityLabel.textContent = "Teacher ID";
            identityInput.placeholder = "Enter your Teacher ID";
        } else {
            identityLabel.textContent = "CRN";
            identityInput.placeholder = "Enter your CRN";
        }
    });
});


/* =========================================
   3. SHOW / HIDE PASSWORD
========================================= */

document.querySelectorAll(".password-toggle").forEach(button => {

    button.addEventListener("click", () => {

        const target = document.getElementById(button.dataset.target);

        if (target.type === "password") {
            target.type = "text";
            button.textContent = "Hide";
        } else {
            target.type = "password";
            button.textContent = "Show";
        }
    });
});


/* =========================================
   4. THE CHARACTERS FOLLOW THE CURSOR
========================================= */

const pupils = document.querySelectorAll(".eye i");
const charactersArea = document.getElementById("charactersArea");

let lookingAway = false;

function moveEyes(event) {

    if (lookingAway) return;

    const eyes = document.querySelectorAll(".eye");

    eyes.forEach(eye => {

        const pupil = eye.querySelector("i");
        const rect = eye.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const angle = Math.atan2(
            event.clientY - centerY,
            event.clientX - centerX
        );

        const distance = 3.5;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        pupil.style.transform = `translate(${x}px, ${y}px)`;
    });
}

document.addEventListener("mousemove", moveEyes);


/* =========================================
   5. CHARACTERS LOOK AWAY WHEN PASSWORD
      FIELDS ARE FOCUSED
========================================= */

const passwordFields = document.querySelectorAll(
    "#password, #confirmPassword"
);

function setLookingAway() {

    lookingAway = true;

    pupils.forEach(pupil => {
        // Move pupils towards the outer edge.
        pupil.style.transform = "translate(-5px, 0)";
    });
}

function resumeLooking() {
    lookingAway = false;
}

passwordFields.forEach(field => {
    field.addEventListener("focus", setLookingAway);
    field.addEventListener("blur", resumeLooking);
});


/* =========================================
   6. VALIDATE THE SIGNUP FORM
========================================= */

signupForm.addEventListener("submit", event => {

    event.preventDefault();

    formError.textContent = "";

    const identity = identityInput.value.trim();
    const classCode = document.getElementById("classCode").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!identity || !classCode || !email) {
        formError.textContent = "Please complete all the fields.";
        return;
    }

    if (password.value.length < 8) {
        formError.textContent = "Password must contain at least 8 characters.";
        return;
    }

    if (password.value !== confirmPassword.value) {
        formError.textContent = "Your passwords do not match.";
        return;
    }

    // FRONTEND DEMO:
    // Replace this section with your backend registration request.
    //
    // Send selectedRole, identity, classCode, email and password
    // to your registration API.
    //
    // The server must verify:
    // - The CRN or Teacher ID belongs to the user.
    // - The class code is valid.
    // - The user is allowed to join that class.
    // - The email is verified as required.
    // - The password is securely hashed.
    //
    // Only start the animation after the server confirms success.

    startLoadingExperience();
});


/* =========================================
   7. START THE BLACK-SCREEN EXPERIENCE
========================================= */


function startLoadingExperience() {

    if (animationStarted) return;

    animationStarted = true;

    // Switch to the black loading screen.
    showStage(loadingStage);

    // Reset the animation.
    logoBrand.classList.remove("visible");
    enterButton.classList.remove("visible");
    loadingStage.classList.remove("glowing");

    animationStart = null;
    animationFinished = false;

    // Wait for the browser to render the loading screen.
    requestAnimationFrame(() => {

        resizeCanvas();

        // Start the animation after canvas dimensions are ready.
        requestAnimationFrame(animateLogo);
    });
}



/* =========================================
   8. PARTICLE LOGO ANIMATION
========================================= */

const canvas = document.getElementById("logoCanvas");
const ctx = canvas.getContext("2d");

const logoBrand = document.getElementById("loadingBrand");
const progressBar = document.getElementById("progressBar");
const loadingMessage = document.getElementById("loadingMessage");

const loadingMessages = [
    "A LITTLE SPARK. A NEW BEGINNING.",
    "BUILDING YOUR SPACE...",
    "BRINGING EVERYTHING TOGETHER...",
    "YOUR SPACE IS ALMOST READY."
];

const logoPath = new Path2D(
    "M 174 55 C 145 22 77 25 57 68 C 29 128 183 105 181 164 C 179 218 99 230 57 185"
);

let width = 0;
let height = 0;
let particles = [];
let pathPoints = [];
let animationStart = null;
let animationFinished = false;

const TRACE_DURATION = 3000;
const TOTAL_DURATION = 7500;


/* Set canvas resolution correctly for different screens. */


function resizeCanvas() {

    const rect = canvas.getBoundingClientRect();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = rect.width;
    height = rect.height;

    // Prevent a zero-sized canvas.
    if (width === 0 || height === 0) {
        width = Math.min(window.innerWidth * 0.9, 500);
        height = Math.min(window.innerWidth * 0.9, 500);
    }

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createParticles();
}



/* Sample points along the logo path. */

function createParticles() {

    particles = [];
    pathPoints = [];

    const scale = Math.min(width, height) / 310;

    const offsetX = width / 2 - 120 * scale;
    const offsetY = height / 2 - 120 * scale;

    // Generate points using the same S-shaped logo curve.
    const totalPoints = 220;

    for (let i = 0; i <= totalPoints; i++) {

        const t = i / totalPoints;

        // The path is represented by the same SVG-style curve.
        // This samples the curve from a hidden SVG-free approximation.
        const point = getLogoPoint(t);

        const targetX = offsetX + point.x * scale;
        const targetY = offsetY + point.y * scale;

        pathPoints.push({
            x: targetX,
            y: targetY
        });

        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            targetX,
            targetY,
            size: Math.random() * 1.3 + 0.6,
            delay: Math.random() * 0.2
        });
    }
}


/* A smooth S-like curve, sampled into particle positions. */

function getLogoPoint(t) {

    // First curve: upper half.
    if (t < 0.5) {

        const p = t * 2;

        return {
            x: bezier(174, 145, 77, 57, p),
            y: bezier(55, 22, 68, 68, p)
        };
    }

    // Second curve: lower half.
    const p = (t - 0.5) * 2;

    return {
        x: bezier(57, 183, 181, 99, p),
        y: bezier(68, 105, 185, 230, p)
    };
}


/* Cubic Bezier helper. */

function bezier(p0, p1, p2, p3, t) {

    const inverse = 1 - t;

    return (
        inverse * inverse * inverse * p0 +
        3 * inverse * inverse * t * p1 +
        3 * inverse * t * t * p2 +
        t * t * t * p3
    );
}


/* Draw the moving spark and its glowing trail. */

function drawSpark(progress) {

    const index = Math.min(
        Math.floor(progress * (pathPoints.length - 1)),
        pathPoints.length - 1
    );

    const spark = pathPoints[index];

    // Light trail.
    ctx.beginPath();

    const trailStart = Math.max(0, index - 30);

    for (let i = trailStart; i <= index; i++) {

        const point = pathPoints[i];

        if (i === trailStart) {
            ctx.moveTo(point.x, point.y);
        } else {
            ctx.lineTo(point.x, point.y);
        }
    }

    ctx.strokeStyle = "rgba(100, 170, 255, 0.65)";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.shadowColor = "#65aaff";
    ctx.shadowBlur = 22;
    ctx.stroke();

    // Spark head.
    ctx.beginPath();
    ctx.arc(spark.x, spark.y, 3.5, 0, Math.PI * 2);

    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "#9bcaff";
    ctx.shadowBlur = 25;
    ctx.fill();

    ctx.shadowBlur = 0;
}


/* Draw the particles gathering into the logo. */

function drawParticles(progress) {

    particles.forEach((particle, index) => {

        const start = index / particles.length;

        const localProgress = Math.max(
            0,
            Math.min(1, (progress - start * 0.35) / 0.65)
        );

        const eased = 1 - Math.pow(1 - localProgress, 3);

        particle.x +=
            (particle.targetX - particle.x) * eased * 0.12;

        particle.y +=
            (particle.targetY - particle.y) * eased * 0.12;

        const opacity = Math.min(1, progress * 1.5);

        ctx.beginPath();
        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(160, 205, 255, ${opacity})`;
        ctx.shadowColor = "#6caeff";
        ctx.shadowBlur = 10;
        ctx.fill();
    });

    ctx.shadowBlur = 0;
}


/* Main animation loop. */

function animateLogo(timestamp) {

    if (!animationStart) animationStart = timestamp;

    const elapsed = timestamp - animationStart;

    const traceProgress = Math.min(1, elapsed / TRACE_DURATION);
    const totalProgress = Math.min(1, elapsed / TOTAL_DURATION);

    ctx.clearRect(0, 0, width, height);

    if (elapsed < TRACE_DURATION) {
        drawSpark(traceProgress);
    }

    const particleProgress = Math.max(
        0,
        Math.min(1, (elapsed - 300) / 3000)
    );

    drawParticles(particleProgress);

    // Loading progress.
    progressBar.style.width = `${totalProgress * 100}%`;

    // Change the loading messages over time.
    if (elapsed < 1800) {
        loadingMessage.textContent = loadingMessages[0];
    } else if (elapsed < 3500) {
        loadingMessage.textContent = loadingMessages[1];
    } else if (elapsed < 5500) {
        loadingMessage.textContent = loadingMessages[2];
    } else {
        loadingMessage.textContent = loadingMessages[3];
    }

    // Reveal the StudySpace wordmark after the logo forms.
    if (elapsed > TRACE_DURATION + 400) {
        logoBrand.classList.add("visible");
        loadingStage.classList.add("glowing");
    }

    // Animation finished.
    if (totalProgress >= 1 && !animationFinished) {

        animationFinished = true;

        loadingMessage.textContent = "YOUR SPACE IS READY.";

        enterButton.classList.add("visible");
    }

    if (!animationFinished) {
        requestAnimationFrame(animateLogo);
    }
}


/* =========================================
   9. ENTER THE CORRECT DASHBOARD
========================================= */

enterButton.addEventListener("click", () => {

    if (selectedRole === "teacher") {

        // Change this to your actual teacher dashboard route.
        window.location.href = "../teacher space/index.html";

    } else {

        // Student dashboard route.
        window.location.href = "../my space page/index.html";
    }
});


/* =========================================
   10. SMALL PAGE DETAILS
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
