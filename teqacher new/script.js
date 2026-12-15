
// =========================================
// STUDYSPACE FACULTY WORKSPACE
// Main application logic
// =========================================


// 1. DEMO DATA
// Replace these sample records with backend API responses.

let teacher = {
    name: "Teacher",
    email: "teacher@example.com",
    photo: ""
};

let classes = [
    {
        course: "B.Tech",
        branch: "CSE AI/ML",
        year: "1",
        section: "C",
        code: "C AI/ML 2630"
    },
    {
        course: "B.Tech",
        branch: "Mechanical",
        year: "1",
        section: "A",
        code: "A Mechanical 2630"
    },
    {
        course: "B.Tech",
        branch: "Electrical",
        year: "2",
        section: "B",
        code: "B Electrical 2530"
    }
];

let categories = ["Notes", "Assignment", "Model Paper", "PYQ"];
let selectedCategory = "Notes";
let selectedClass = null;
let selectedFile = null;
let selectedDiscussionId = null;

let documents = [
    {
        title: "Introduction to Programming",
        type: "Notes",
        classCode: "C AI/ML 2630",
        date: "Today"
    },
    {
        title: "Calculus Practice Questions",
        type: "Assignment",
        classCode: "C AI/ML 2630",
        date: "Yesterday"
    }
];

let announcements = [
    {
        title: "Welcome to the new semester",
        message: "Please check the uploaded study materials before the next class.",
        classCode: "C AI/ML 2630",
        date: "Today"
    }
];

let discussions = [
    {
        id: 1,
        student: "Aarav Sharma",
        classCode: "C AI/ML 2630",
        resource: "Introduction to Programming",
        question: "Could you explain the difference between a compiler and an interpreter?",
        type: "question",
        time: "10 minutes ago",
        replies: [],
        image: ""
    },
    {
        id: 2,
        student: "Riya Gupta",
        classCode: "B Electrical 2530",
        resource: "Electrical Engineering Notes",
        question: "I have a doubt about the second example in this chapter.",
        type: "question",
        time: "35 minutes ago",
        replies: [],
        image: ""
    }
];


// 2. HELPERS

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function refreshIcons() {
    if (window.lucide) lucide.createIcons();
}

function showFeedback(element, message, success = false) {
    element.textContent = message;
    element.className = success
        ? element.className.split(" ")[0] + " success"
        : element.className.split(" ")[0];
}


// 3. THEME SETTINGS
// Light theme is the default. The selected theme persists on this device.

function applyTheme(theme) {

    const validTheme = theme === "dark" ? "dark" : "light";

    document.body.dataset.theme = validTheme;

    document.querySelector('meta[name="theme-color"]').content =
        validTheme === "dark" ? "#0c1118" : "#f5f6f8";

    $("#menu-theme-label").textContent =
        validTheme === "dark" ? "Dark" : "Light";

    $$("[data-theme-choice]").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.themeChoice === validTheme
        );
    });

    try {
        localStorage.setItem("studyspace-teacher-theme", validTheme);
    } catch (error) {
        console.warn("Theme preference could not be saved.");
    }

}

let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("studyspace-teacher-theme") || "light";
} catch (error) {
    savedTheme = "light";
}

applyTheme(savedTheme);

$$("[data-theme-choice]").forEach(button => {
    button.addEventListener("click", () => {
        applyTheme(button.dataset.themeChoice);
        $("#theme-modal").classList.remove("open");
    });
});


// 4. SIDEBAR
// Sidebar starts open. The toggle hides or reveals it.

$("#sidebar-toggle").addEventListener("click", () => {

    document.body.classList.toggle("sidebar-collapsed");

    const collapsed = document.body.classList.contains("sidebar-collapsed");

    $("#sidebar-toggle").innerHTML = collapsed
        ? '<i data-lucide="panel-left-open"></i>'
        : '<i data-lucide="panel-left-close"></i>';

    $("#sidebar-toggle").setAttribute(
        "aria-label",
        collapsed ? "Open sidebar" : "Collapse sidebar"
    );

    refreshIcons();

});


// 5. PAGE NAVIGATION

const pageTitles = {
    dashboard: "Dashboard",
    documents: "Upload documents",
    discussions: "Discussions",
    announcements: "Announcements"
};

function openPage(pageName) {

    if (!pageTitles[pageName]) return;

    $$(".page-section").forEach(section => {
        section.classList.remove("active");
    });

    $$(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    $("#page-" + pageName).classList.add("active");
    $("#page-title").textContent = pageTitles[pageName];

    $("#profile-menu").classList.remove("open");

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (window.innerWidth <= 650) {
        document.body.classList.add("sidebar-collapsed");
    }

}

$$(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        openPage(button.dataset.page);
    });
});

// Dashboard shortcuts
$$("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        openPage(button.dataset.go);
    });
});


// 6. PROFILE DROPDOWN

$("#profile-trigger").addEventListener("click", event => {

    event.stopPropagation();

    const menu = $("#profile-menu");
    const isOpen = menu.classList.toggle("open");

    $("#profile-trigger").setAttribute("aria-expanded", String(isOpen));

});

document.addEventListener("click", event => {

    if (!event.target.closest(".profile-area")) {
        $("#profile-menu").classList.remove("open");
        $("#profile-trigger").setAttribute("aria-expanded", "false");
    }

});


// 7. MODAL HELPERS

function openModal(id) {
    $("#" + id).classList.add("open");
}

function closeModal(id) {
    $("#" + id).classList.remove("open");
}

$$("[data-close-modal]").forEach(button => {
    button.addEventListener("click", () => {
        button.closest(".modal-backdrop").classList.remove("open");
    });
});

$$(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", event => {
        if (event.target === backdrop) {
            backdrop.classList.remove("open");
        }
    });
});


// 8. PROFILE MENU ACTIONS

$$("[data-action]").forEach(button => {

    button.addEventListener("click", () => {

        $("#profile-menu").classList.remove("open");

        const action = button.dataset.action;

        if (action === "profile") {
            openModal("profile-modal");
        }

        if (action === "theme") {
            openModal("theme-modal");
        }

        if (action === "support") {
            openModal("support-modal");
        }

        if (action === "logout") {

            const confirmed = confirm("Are you sure you want to log out?");

            if (confirmed) {
                /*
                BACKEND CONNECTION:
                Call the logout endpoint here.
                Clear the authenticated session and redirect
                to the login page only after successful logout.
                */

                alert("Connect the backend logout endpoint here.");
            }

        }

    });

});

$("#support-button").addEventListener("click", () => {
    openModal("support-modal");
});


// 9. PROFILE DETAILS AND PROFILE PHOTO

function renderProfile() {

    $("#welcome-name").textContent = teacher.name;
    $("#menu-teacher-name").textContent = teacher.name;
    $("#menu-teacher-email").textContent = teacher.email;

    $("#profile-name-input").value = teacher.name;
    $("#profile-email-input").value = teacher.email;

    $("#header-avatar-fallback").textContent =
        teacher.name.trim().charAt(0).toUpperCase() || "T";

    $("#modal-avatar-fallback").textContent =
        teacher.name.trim().charAt(0).toUpperCase() || "T";

    const headerImage = $("#header-avatar");
    const modalImage = $("#modal-avatar");

    if (teacher.photo) {

        headerImage.src = teacher.photo;
        modalImage.src = teacher.photo;

        headerImage.hidden = false;
        modalImage.hidden = false;

        $("#header-avatar-fallback").hidden = true;
        $("#modal-avatar-fallback").hidden = true;

    } else {

        headerImage.hidden = true;
        modalImage.hidden = true;

        $("#header-avatar-fallback").hidden = false;
        $("#modal-avatar-fallback").hidden = false;

    }

}

$("#profile-photo-input").addEventListener("change", event => {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        $("#profile-feedback").textContent = "Please choose an image file.";
        return;
    }

    // Demo preview only. Production should upload this image to private storage.
    const reader = new FileReader();

    reader.onload = () => {
        teacher.photo = reader.result;
        renderProfile();
    };

    reader.readAsDataURL(file);

});

$("#save-profile-button").addEventListener("click", () => {

    const name = $("#profile-name-input").value.trim();
    const email = $("#profile-email-input").value.trim();

    if (!name || !email) {
        showFeedback($("#profile-feedback"), "Name and email are required.");
        return;
    }

    teacher.name = name;
    teacher.email = email;

    /*
    BACKEND CONNECTION:
    Update the authenticated teacher's profile through your API.
    Store the profile photo in storage and save its URL in the user record.
    */

    renderProfile();

    showFeedback($("#profile-feedback"), "Profile updated in this demo.", true);

});


// 10. CLASS CODE GENERATION
// These year suffixes are examples based on your proposed code format.
// Confirm the actual code convention with your college/backend team.

const yearCodes = {
    "1": "2630",
    "2": "2530",
    "3": "2430",
    "4": "2330"
};

function generateClassCode(section, branch, year) {

    const suffix = yearCodes[year];

    if (!section || !branch || !suffix) return "";

    return `${section} ${branch} ${suffix}`;

}

function findClassByCode(code) {

    return classes.find(item =>
        item.code.toLowerCase() === code.trim().toLowerCase()
    );

}


// 11. FIND CLASS USING CLASS CODE

$("#find-class-button").addEventListener("click", () => {

    const code = $("#class-code-search").value.trim();
    const feedback = $("#class-search-feedback");

    if (!code) {
        showFeedback(feedback, "Enter a class code first.");
        return;
    }

    const found = findClassByCode(code);

    if (!found) {
        showFeedback(
            feedback,
            "Class not found in your available classes. Check the details or contact your administrator."
        );
        return;
    }

    selectedClass = found;
    renderSelectedDestination();

    showFeedback(feedback, "Class found and selected.", true);

});

$("#class-code-search").addEventListener("keydown", event => {

    if (event.key === "Enter") {
        $("#find-class-button").click();
    }

});


// 12. FIND CLASS USING COURSE / BRANCH / YEAR / SECTION

$("#select-class-button").addEventListener("click", () => {

    const course = $("#course-select").value;
    const branch = $("#branch-select").value;
    const year = $("#year-select").value;
    const section = $("#section-select").value;

    const feedback = $("#class-search-feedback");

    if (!course || !branch || !year || !section) {
        showFeedback(feedback, "Select course, branch, year and section.");
        return;
    }

    const generatedCode = generateClassCode(section, branch, year);

    const found = classes.find(item =>
        item.course === course &&
        item.branch === branch &&
        item.year === year &&
        item.section === section &&
        item.code.toLowerCase() === generatedCode.toLowerCase()
    );

    if (!found) {
        showFeedback(
            feedback,
            `Generated code: ${generatedCode}. This class is not in your assigned class list.`
        );
        return;
    }

    selectedClass = found;
    $("#class-code-search").value = generatedCode;

    renderSelectedDestination();

    showFeedback(feedback, `Class selected: ${generatedCode}`, true);

});


// 13. SHOW SELECTED CLASS

function renderSelectedDestination() {

    if (!selectedClass) return;

    const name =
        `${selectedClass.course} · ${selectedClass.branch} · Year ${selectedClass.year} · Section ${selectedClass.section}`;

    $("#destination-name").textContent = name;
    $("#destination-code").textContent = selectedClass.code;

}


// 14. DOCUMENT CATEGORIES

function renderCategories() {

    const container = $("#category-grid");

    container.querySelectorAll(".category-card[data-category]").forEach(card => {
        card.remove();
    });

    const addButton = $("#add-category-button");

    categories.forEach(category => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "category-card";
        button.dataset.category = category;

        if (category === selectedCategory) {
            button.classList.add("selected");
        }

        const icon = document.createElement("i");
        icon.setAttribute("data-lucide", "file-text");

        const label = document.createElement("span");
        label.textContent = category;

        button.append(icon, label);

        button.addEventListener("click", () => {
            selectedCategory = category;
            renderCategories();
        });

        container.insertBefore(button, addButton);

    });

    refreshIcons();

}

$("#add-category-button").addEventListener("click", () => {

    $("#custom-category-row").classList.toggle("open");
    $("#custom-category-input").focus();

});

$("#save-category-button").addEventListener("click", () => {

    const input = $("#custom-category-input");
    const category = input.value.trim();

    if (!category) return;

    const alreadyExists = categories.some(item =>
        item.toLowerCase() === category.toLowerCase()
    );

    if (alreadyExists) {
        input.value = "";
        input.placeholder = "This category already exists";
        return;
    }

    /*
    BACKEND CONNECTION:
    Save custom categories in the database.
    Decide whether these categories belong to the teacher,
    the class, or the whole institution.
    */

    categories.push(category);
    selectedCategory = category;

    input.value = "";
    input.placeholder = "Example: Books";

    $("#custom-category-row").classList.remove("open");

    renderCategories();

});


// 15. FILE SELECTION AND DRAG/DROP

const dropZone = $("#drop-zone");
const fileInput = $("#document-file");

function setSelectedFile(file) {

    if (!file) return;

    const allowedExtensions =
        /\.(pdf|doc|docx|ppt|pptx|xls|xlsx|txt|jpg|jpeg|png|webp)$/i;

    if (!allowedExtensions.test(file.name)) {
        $("#selected-file-name").textContent = "Unsupported file format.";
        selectedFile = null;
        return;
    }

    selectedFile = file;
    $("#selected-file-name").textContent = file.name;

}

fileInput.addEventListener("change", () => {
    setSelectedFile(fileInput.files[0]);
});

dropZone.addEventListener("dragover", event => {
    event.preventDefault();
    dropZone.classList.add("dragging");
});

dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("dragging");
});

dropZone.addEventListener("drop", event => {

    event.preventDefault();
    dropZone.classList.remove("dragging");

    const file = event.dataTransfer.files[0];

    if (!file) return;

    setSelectedFile(file);

    // Make the selected file available to the upload form.
    const transfer = new DataTransfer();
    transfer.items.add(file);
    fileInput.files = transfer.files;

});


// 16. UPLOAD DOCUMENT

$("#upload-document-button").addEventListener("click", async () => {

    const title = $("#document-title").value.trim();
    const description = $("#document-description").value.trim();
    const feedback = $("#upload-feedback");
    const button = $("#upload-document-button");

    feedback.textContent = "";
    feedback.className = "form-feedback";

    if (!selectedClass) {
        showFeedback(feedback, "Select a destination class first.");
        return;
    }

    if (!title) {
        showFeedback(feedback, "Enter a document title.");
        return;
    }

    if (!selectedFile) {
        showFeedback(feedback, "Choose a document to upload.");
        return;
    }

    button.disabled = true;
    button.textContent = "Uploading...";

    /*
    BACKEND CONNECTION:

    Use FormData to send the file and its metadata.

    const formData = new FormData();

    formData.append("file", selectedFile);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", selectedCategory);
    formData.append("classCode", selectedClass.code);

    const response = await fetch("/api/teacher/documents", {
        method: "POST",
        credentials: "include",
        body: formData
    });

    Do not manually set Content-Type for FormData.

    Server responsibilities:
    - Authenticate the teacher.
    - Check their permission for the selected class.
    - Validate file type, size and content.
    - Store the file in private storage.
    - Save document metadata in the database.
    - Return the saved document record.

    */

    try {

        // FRONTEND DEMO ONLY — no file is stored on a server.

        await new Promise(resolve => setTimeout(resolve, 650));

        const record = {
            title,
            description,
            type: selectedCategory,
            classCode: selectedClass.code,
            fileName: selectedFile.name,
            date: new Date().toLocaleString()
        };

        documents.unshift(record);

        addActivity({
            type: "upload",
            title: `${teacher.name} uploaded ${title}`,
            classCode: selectedClass.code,
            time: "Just now"
        });

        renderDashboard();
        renderActivity();

        $("#document-title").value = "";
        $("#document-description").value = "";
        $("#document-file").value = "";
        $("#selected-file-name").textContent =
            "PDF, Word, PowerPoint, Excel, images and text files";

        selectedFile = null;

        showFeedback(
            feedback,
            "Demo complete. Connect the backend to store and publish this file.",
            true
        );

    } catch (error) {

        showFeedback(feedback, error.message || "Upload failed.");

    } finally {

        button.disabled = false;
        button.innerHTML = '<i data-lucide="upload-cloud"></i> Upload document';

        refreshIcons();

    }

});


// 17. DISCUSSIONS AND QUESTIONS

function renderDiscussionList() {

    const container = $("#thread-list");
    const filter = $("#discussion-filter").value;

    container.innerHTML = "";

    const visible = discussions.filter(item =>
        filter === "all" || item.classCode === filter
    );

    if (!visible.length) {
        container.innerHTML = '<div class="empty-message">No conversations found.</div>';
        return;
    }

    visible.forEach(item => {

        const answered = item.replies.length > 0;

        const card = document.createElement("button");
        card.type = "button";
        card.className = "thread-card";

        if (item.id === selectedDiscussionId) {
            card.classList.add("selected");
        }

        card.innerHTML = `
            <span class="thread-avatar">${escapeHTML(item.student.charAt(0))}</span>

            <span class="thread-details">
                <strong>${escapeHTML(item.student)}</strong>
                <p>${escapeHTML(item.question)}</p>
                <small>${escapeHTML(item.classCode)} · ${escapeHTML(item.resource)}</small>
            </span>

            <span class="thread-status ${answered ? "answered" : ""}">
                ${answered ? "Replied" : "Pending"}
            </span>
        `;

        card.addEventListener("click", () => {
            selectedDiscussionId = item.id;
            renderDiscussionList();
            renderConversation();
        });

        container.appendChild(card);

    });

}

function renderConversation() {

    const panel = $("#reply-panel");

    const item = discussions.find(thread =>
        thread.id === selectedDiscussionId
    );

    if (!item) {

        panel.innerHTML = `
            <div class="empty-reply">
                <i data-lucide="message-square"></i>
                <strong>Select a conversation</strong>
                <span>Choose a student question to read and reply.</span>
            </div>
        `;

        refreshIcons();
        return;

    }

    panel.innerHTML = `
        <div class="conversation-header">
            <h3>${escapeHTML(item.resource)}</h3>
            <p>${escapeHTML(item.classCode)} · ${escapeHTML(item.time)}</p>
        </div>

        <div class="conversation-message">
            <div class="message-meta">
                <strong>${escapeHTML(item.student)}</strong>
                <span>Student</span>
            </div>
            <p>${escapeHTML(item.question)}</p>
            ${item.image ? `<img class="message-image" src="${item.image}" alt="Student attachment">` : ""}
        </div>

        <div id="conversation-replies">
            ${item.replies.map(reply => `
                <div class="conversation-message">
                    <div class="message-meta">
                        <strong>${escapeHTML(reply.author)}</strong>
                        <span>${escapeHTML(reply.time)}</span>
                    </div>
                    <p>${escapeHTML(reply.message)}</p>
                    ${reply.image ? `<img class="message-image" src="${reply.image}" alt="Reply attachment">` : ""}
                </div>
            `).join("")}
        </div>

        <div class="reply-composer">
            <textarea id="reply-text" placeholder="Write your response to the student..."></textarea>

            <div class="reply-tools">
                <label class="attach-image-label">
                    <i data-lucide="image-plus"></i>
                    Attach image
                    <input type="file" id="reply-image" accept="image/*">
                </label>

                <button class="button button-primary" id="send-reply-button">
                    Reply <i data-lucide="send"></i>
                </button>
            </div>

            <div class="form-feedback" id="reply-feedback"></div>
        </div>
    `;

    refreshIcons();

    $("#send-reply-button").addEventListener("click", sendReply);

}

let replyImageData = "";

function sendReply() {

    const item = discussions.find(thread =>
        thread.id === selectedDiscussionId
    );

    if (!item) return;

    const message = $("#reply-text").value.trim();
    const feedback = $("#reply-feedback");

    if (!message && !replyImageData) {
        showFeedback(feedback, "Write a reply or attach an image.");
        return;
    }

    const reply = {
        author: teacher.name,
        message,
        image: replyImageData,
        time: "Just now"
    };

    /*
    BACKEND CONNECTION:
    Send the reply to the discussion API.
    Upload image attachments separately or through
    a multipart request. Verify teacher class access.
    */

    item.replies.push(reply);
    replyImageData = "";

    addActivity({
        type: "comment",
        title: `${teacher.name} replied to ${item.student}`,
        classCode: item.classCode,
        time: "Just now"
    });

    renderDiscussionList();
    renderConversation();
    renderActivity();
    updateCounts();

}

$("#discussion-filter").addEventListener("change", () => {
    renderDiscussionList();
});


// 18. ATTACH IMAGE TO A REPLY

document.addEventListener("change", event => {

    if (event.target.id !== "reply-image") return;

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        $("#reply-feedback").textContent = "Please select an image.";
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        replyImageData = reader.result;
        $("#reply-feedback").textContent = "Image attached.";
    };

    reader.readAsDataURL(file);

});


// 19. ANNOUNCEMENTS

function renderAnnouncementOptions() {

    const select = $("#announcement-class");
    const currentValue = select.value;

    select.innerHTML = "";

    const allOption = document.createElement("option");
    allOption.value = "";
    allOption.textContent = "Select a class";
    select.appendChild(allOption);

    classes.forEach(item => {

        const option = document.createElement("option");

        option.value = item.code;
        option.textContent = `${item.course} · ${item.branch} · ${item.code}`;

        select.appendChild(option);

    });

    if (classes.some(item => item.code === currentValue)) {
        select.value = currentValue;
    }

}

$("#publish-announcement-button").addEventListener("click", () => {

    const classCode = $("#announcement-class").value;
    const title = $("#announcement-title").value.trim();
    const message = $("#announcement-message").value.trim();
    const feedback = $("#announcement-feedback");

    if (!classCode || !title || !message) {
        showFeedback(feedback, "Choose a class and complete the title and message.");
        return;
    }

    const record = {
        title,
        message,
        classCode,
        date: new Date().toLocaleString()
    };

    /*
    BACKEND CONNECTION:
    Publish through the announcement API.
    The server must verify that the teacher is
    authorized to post to the selected class.
    */

    announcements.unshift(record);

    addActivity({
        type: "announcement",
        title: `${teacher.name} published "${title}"`,
        classCode,
        time: "Just now"
    });

    $("#announcement-title").value = "";
    $("#announcement-message").value = "";

    renderAnnouncements();
    renderActivity();
    renderDashboard();

    showFeedback(feedback, "Announcement published in this demo.", true);

});

function renderAnnouncements() {

    const container = $("#published-announcements");

    container.innerHTML = "";

    if (!announcements.length) {
        container.innerHTML = '<div class="empty-message">No announcements yet.</div>';
        return;
    }

    announcements.forEach(item => {

        const card = document.createElement("article");
        card.className = "announcement-card";

        card.innerHTML = `
            <strong>${escapeHTML(item.title)}</strong>
            <p>${escapeHTML(item.message)}</p>
            <small>${escapeHTML(item.classCode)} · ${escapeHTML(item.date)}</small>
        `;

        container.appendChild(card);

    });

}


// 20. COMBINED ACTIVITY FEED
// This feed combines activity across all the teacher's classes.

let activities = [
    {
        type: "question",
        title: "Aarav Sharma asked a question",
        detail: "Compiler vs interpreter",
        classCode: "C AI/ML 2630",
        time: "10 minutes ago"
    },
    {
        type: "question",
        title: "Riya Gupta asked a question",
        detail: "Doubt in the second example",
        classCode: "B Electrical 2530",
        time: "35 minutes ago"
    },
    {
        type: "upload",
        title: "New notes are available",
        detail: "Introduction to Programming",
        classCode: "C AI/ML 2630",
        time: "Yesterday"
    },
    {
        type: "announcement",
        title: "A class announcement was published",
        detail: "Welcome to the new semester",
        classCode: "C AI/ML 2630",
        time: "Yesterday"
    }
];

function addActivity(activity) {

    activities.unshift({
        ...activity,
        detail: activity.detail || "",
        time: activity.time || "Just now"
    });

}

const activityIcons = {
    question: "message-circle-question",
    comment: "message-square",
    upload: "file-up",
    announcement: "megaphone"
};

function renderActivity() {

    const container = $("#activity-list");
    const filter = $("#activity-filter").value;

    container.innerHTML = "";

    const visible = activities.filter(item =>
        filter === "all" || item.type === filter
    );

    if (!visible.length) {
        container.innerHTML = '<div class="empty-message">No activity in this category.</div>';
        return;
    }

    visible.forEach(item => {

        const row = document.createElement("article");
        row.className = "activity-item";

        const icon = activityIcons[item.type] || "activity";

        row.innerHTML = `
            <span class="activity-icon">
                <i data-lucide="${icon}"></i>
            </span>

            <div class="activity-content">
                <p><strong>${escapeHTML(item.title)}</strong></p>
                ${item.detail ? `<p>${escapeHTML(item.detail)}</p>` : ""}
                <small>${escapeHTML(item.classCode)} · ${escapeHTML(item.time)}</small>
            </div>

            <button class="activity-action" data-activity-action="${escapeHTML(item.type)}">
                ${item.type === "question" ? "View" : "Open"}
            </button>
        `;

        row.querySelector(".activity-action").addEventListener("click", () => {

            if (item.type === "question" || item.type === "comment") {

                const thread = discussions.find(discussion =>
                    discussion.classCode === item.classCode
                );

                if (thread) {
                    selectedDiscussionId = thread.id;
                    renderDiscussionList();
                    renderConversation();
                }

                openPage("discussions");

            } else if (item.type === "upload") {

                openPage("documents");

            } else {

                openPage("announcements");

            }

        });

        container.appendChild(row);

    });

    refreshIcons();

}

$("#activity-filter").addEventListener("change", renderActivity);


// 21. DASHBOARD COUNTS AND CLASS LIST

function updateCounts() {

    $("#stat-classes").textContent = classes.length;

    $("#stat-documents").textContent = documents.length + 10;

    $("#stat-questions").textContent =
        discussions.filter(item => item.replies.length === 0).length;

    $("#stat-announcements").textContent = announcements.length;

    $("#discussion-count").textContent =
        discussions.filter(item => item.replies.length === 0).length;

}

function renderDashboardClasses() {

    const container = $("#dashboard-classes");

    container.innerHTML = "";

    classes.forEach(item => {

        const row = document.createElement("div");
        row.className = "class-mini-row";

        row.innerHTML = `
            <div>
                <strong>${escapeHTML(item.course)} · ${escapeHTML(item.branch)}</strong>
                <small>Year ${escapeHTML(item.year)} · Section ${escapeHTML(item.section)}</small>
            </div>
            <span class="class-mini-code">${escapeHTML(item.code)}</span>
        `;

        container.appendChild(row);

    });

}

function renderDashboard() {

    updateCounts();
    renderDashboardClasses();
    renderAnnouncementOptions();

}


// 22. INITIALIZE THE WORKSPACE

function initializeWorkspace() {

    renderProfile();

    renderCategories();

    renderDashboard();

    renderActivity();

    renderDiscussionList();

    renderConversation();

    renderAnnouncements();

    refreshIcons();

}

initializeWorkspace();
