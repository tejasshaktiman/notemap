
/* =====================================================
   STUDYSPACE - STUDENT WORKSPACE
   Main application logic

   IMPORTANT:
   This is a frontend demo.
   Replace demo data functions with backend API calls.
===================================================== */


/* =====================================================
   1. DEMO DATA
===================================================== */

// BACKEND:
// Replace these sample records with data fetched using
// the authenticated student's class membership.

const student = {
    name: "Tejas Pal",
    crn: "26CSME030",
    classCode: "C AI/ML 2630",
    photo: ""
};

const subjects = [
    { id: "math", name: "Mathematics", code: "BAS103", icon: "calculator" },
    { id: "programming", name: "Programming", code: "ACS101", icon: "code" },
    { id: "electrical", name: "Electrical Engineering", code: "AEE101", icon: "zap" },
    { id: "chemistry", name: "Chemistry", code: "BAS102", icon: "flask-conical" },
    { id: "physics", name: "Physics", code: "BAS104", icon: "atom" },
    { id: "communication", name: "Professional Communication", code: "BAS105", icon: "messages-square" }
];

let resources = [
    {
        id: 1,
        title: "Introduction to Multivariable Calculus",
        subject: "Mathematics",
        code: "BAS103",
        category: "Notes",
        teacher: "Dr. Sharma",
        date: "12 Dec 2026",
        description: "Lecture notes covering partial derivatives and functions of several variables.",
        fileType: "PDF",
        views: 32
    },
    {
        id: 2,
        title: "C Programming - Unit 1",
        subject: "Programming",
        code: "ACS101",
        category: "Notes",
        teacher: "Prof. Verma",
        date: "11 Dec 2026",
        description: "Introduction to programming, tokens, variables and data types.",
        fileType: "PDF",
        views: 48
    },
    {
        id: 3,
        title: "DC Circuits Assignment",
        subject: "Electrical Engineering",
        code: "AEE101",
        category: "Assignment",
        teacher: "Dr. Mehta",
        date: "10 Dec 2026",
        description: "Practice problems on network theorems and DC circuits.",
        fileType: "PDF",
        views: 24
    },
    {
        id: 4,
        title: "Chemistry Model Question Paper",
        subject: "Chemistry",
        code: "BAS102",
        category: "Model Paper",
        teacher: "Dr. Singh",
        date: "09 Dec 2026",
        description: "Practice paper covering the current semester syllabus.",
        fileType: "PDF",
        views: 19
    },
    {
        id: 5,
        title: "Programming Previous Year Questions",
        subject: "Programming",
        code: "ACS101",
        category: "PYQ",
        teacher: "Prof. Verma",
        date: "08 Dec 2026",
        description: "Previous examination questions for practice.",
        fileType: "PDF",
        views: 55
    },
    {
        id: 6,
        title: "Electrical Engineering Reference Book",
        subject: "Electrical Engineering",
        code: "AEE101",
        category: "Book",
        teacher: "Dr. Mehta",
        date: "07 Dec 2026",
        description: "A recommended reference resource for the subject.",
        fileType: "PDF",
        views: 15
    }
];

let announcements = [
    {
        id: 1,
        title: "Mathematics assignment uploaded",
        message: "The latest mathematics assignment is now available in the resources section. Please review the questions.",
        subject: "Mathematics",
        teacher: "Dr. Sharma",
        date: "15 Dec 2026"
    },
    {
        id: 2,
        title: "Programming class update",
        message: "The next programming lecture will cover functions and arrays. Please revise the previous topic.",
        subject: "Programming",
        teacher: "Prof. Verma",
        date: "14 Dec 2026"
    },
    {
        id: 3,
        title: "Electrical Engineering notes",
        message: "New notes on AC circuits have been shared for the class.",
        subject: "Electrical Engineering",
        teacher: "Dr. Mehta",
        date: "13 Dec 2026"
    }
];

let queries = [
    {
        id: 101,
        title: "How does a transformer work?",
        subject: "Electrical Engineering",
        resourceId: 3,
        status: "pending",
        createdAt: "15 Dec 2026",
        messages: [
            {
                sender: "You",
                text: "Could you explain the basic working principle of a transformer?",
                date: "15 Dec 2026"
            }
        ]
    },
    {
        id: 102,
        title: "Doubt in integration question",
        subject: "Mathematics",
        resourceId: 1,
        status: "replied",
        createdAt: "14 Dec 2026",
        messages: [
            {
                sender: "You",
                text: "I am having trouble understanding this integration problem.",
                date: "14 Dec 2026"
            },
            {
                sender: "Dr. Sharma",
                text: "Start by identifying the suitable substitution. Then simplify the expression before integrating.",
                date: "15 Dec 2026"
            }
        ]
    },
    {
        id: 103,
        title: "C programming loops",
        subject: "Programming",
        resourceId: 2,
        status: "resolved",
        createdAt: "12 Dec 2026",
        messages: [
            {
                sender: "You",
                text: "What is the difference between while and do-while loops?",
                date: "12 Dec 2026"
            },
            {
                sender: "Prof. Verma",
                text: "A while loop checks the condition before execution. A do-while loop executes its body once before checking the condition.",
                date: "13 Dec 2026"
            }
        ]
    }
];

let notifications = [
    {
        id: 1,
        title: "New announcement",
        message: "Mathematics assignment uploaded.",
        icon: "megaphone"
    },
    {
        id: 2,
        title: "Teacher replied",
        message: "Dr. Sharma replied to your integration question.",
        icon: "message-circle"
    }
];

let bookmarks = [1, 2, 5];


/* =====================================================
   2. APP STATE
===================================================== */

// These values hold temporary interface state.
// Persistent user preferences are stored separately.

let activeQueryId = null;
let currentResourceId = null;
let pendingImage = null;
let profileImage = student.photo;
let toastTimer = null;

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => [...document.querySelectorAll(selector)];


/* =====================================================
   3. SECURITY / HTML HELPERS
===================================================== */

// Escape text before inserting it into HTML.
// This prevents user-generated text from being interpreted
// as HTML markup.
//
// BACKEND:
// The backend must also validate and sanitize all input.
// Frontend escaping is not a replacement for server security.

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function formatText(value = "") {
    return escapeHTML(value).replace(/\n/g, "<br>");
}

function getSubjectIcon(subjectName) {
    return subjects.find(subject => subject.name === subjectName)?.icon || "book-open";
}

function getResource(id) {
    return resources.find(resource => resource.id === Number(id));
}

function getStatusLabel(status) {
    return {
        pending: "Pending",
        replied: "Teacher replied",
        resolved: "Resolved"
    }[status] || "Pending";
}

function getStatusClass(status) {
    return `status-${status}`;
}

function renderIcons() {
    if (window.lucide) {
        lucide.createIcons();
    }
}


/* =====================================================
   4. TOAST MESSAGE
===================================================== */

function showToast(message) {
    const toast = $("#toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}


/* =====================================================
   5. NAVIGATION
===================================================== */

const pageTitles = {
    dashboard: "Dashboard",
    subjects: "My Subjects",
    resources: "Resources",
    queries: "My Queries",
    announcements: "Announcements",
    bookmarks: "Bookmarks",
    settings: "Appearance & Settings"
};

function navigateTo(pageName) {
    if (!pageTitles[pageName]) return;

    $$(".page").forEach(page => page.classList.remove("active"));
    $(`#page-${pageName}`)?.classList.add("active");

    $$(".nav-item[data-page]").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    $("#breadcrumbTitle").textContent = pageTitles[pageName];

    $("#profileMenu").classList.add("hidden");

    // Refresh dynamic content when opening a page.
    if (pageName === "dashboard") renderDashboard();
    if (pageName === "subjects") renderAllSubjects();
    if (pageName === "resources") renderAllResources();
    if (pageName === "queries") renderAllQueries();
    if (pageName === "announcements") renderAllAnnouncements();
    if (pageName === "bookmarks") renderBookmarks();
    if (pageName === "settings") updateSettingsControls();

    // On smaller screens, close the sidebar after navigation.
    if (window.innerWidth <= 850) {
        document.body.classList.add("sidebar-collapsed");
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    renderIcons();
}

// Sidebar navigation buttons.
$$(".nav-item[data-page]").forEach(button => {
    button.addEventListener("click", () => {
        navigateTo(button.dataset.page);
    });
});

// Buttons that navigate to another page.
$$("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        navigateTo(button.dataset.go);
    });
});


/* =====================================================
   6. SIDEBAR
===================================================== */

$("#sidebarToggle").addEventListener("click", () => {
    document.body.classList.toggle("sidebar-collapsed");

    // BACKEND:
    // Sidebar state can optionally be saved in the user's
    // profile preferences if it should sync across devices.
});


/* =====================================================
   7. STUDENT PROFILE
===================================================== */

function renderProfile() {
    const name = student.name || "Student";
    const initial = name.charAt(0).toUpperCase();

    $("#sidebarName").textContent = name;
    $("#welcomeHeading").innerHTML =
        `Welcome back, ${escapeHTML(name.split(" ")[0])} <span>✦</span>`;

    $("#sidebarAvatar").innerHTML = profileImage
        ? `<img src="${profileImage}" alt="Profile photo">`
        : initial;

    $("#topbarAvatar").innerHTML = profileImage
        ? `<img src="${profileImage}" alt="Profile photo">`
        : initial;

    $("#profileNameInput").value = name;
}

$("#profileMenuButton").addEventListener("click", event => {
    event.stopPropagation();
    $("#profileMenu").classList.toggle("hidden");
});

$("#editProfileButton").addEventListener("click", () => {
    $("#profileMenu").classList.add("hidden");
    $("#profileModal").classList.remove("hidden");
    $("#profileNameInput").value = student.name;
});

$("#topbarAvatar").addEventListener("click", () => {
    $("#profileModal").classList.remove("hidden");
    $("#profileNameInput").value = student.name;
});

$("#profileForm").addEventListener("submit", event => {
    event.preventDefault();

    const newName = $("#profileNameInput").value.trim();

    if (!newName) {
        showToast("Please enter your name.");
        return;
    }

    student.name = newName;

    // BACKEND:
    // Send the updated display name to the authenticated
    // student's profile endpoint.
    //
    // Example:
    // await api.patch("/api/student/profile", { name: newName });

    const photoFile = $("#profilePhotoInput").files[0];

    if (photoFile) {
        if (!photoFile.type.startsWith("image/") || photoFile.size > 2 * 1024 * 1024) {
            showToast("Choose a valid image under 2 MB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            profileImage = reader.result;
            finishProfileUpdate();
        };

        reader.readAsDataURL(photoFile);
    } else {
        finishProfileUpdate();
    }
});

function finishProfileUpdate() {
    renderProfile();
    closeModal("profileModal");
    showToast("Profile updated in this demo.");
}

$("#logoutButton").addEventListener("click", () => {
    // BACKEND:
    // Call the authentication provider's sign-out method.
    // Then clear session data and redirect to the login page.
    //
    // Example:
    // await supabase.auth.signOut();
    // window.location.href = "../login page/index.html";

    const shouldLogout = confirm("Are you sure you want to log out?");

    if (shouldLogout) {
        showToast("Connect the logout action to your authentication system.");
    }
});

$("#supportButton").addEventListener("click", () => {
    $("#profileMenu").classList.add("hidden");
    showToast("Connect this to your support or help centre.");
});


/* =====================================================
   8. DATE AND GREETING
===================================================== */

function renderDate() {
    const now = new Date();

    $("#todayLabel").textContent = now.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).toUpperCase();
}


/* =====================================================
   9. DASHBOARD RENDERING
===================================================== */

function renderDashboard() {
    $("#resourceStat").textContent = resources.length;
    $("#queryStat").textContent = queries.length;
    $("#bookmarkStat").textContent = bookmarks.length;

    const unanswered = queries.filter(query => query.status === "pending").length;
    $("#queryNavCount").textContent = unanswered;
    $("#updateStat").textContent = notifications.length;

    renderRecentResources();
    renderDashboardAnnouncements();
    renderDashboardSubjects();
    renderDashboardQueries();
}

function renderRecentResources() {
    const container = $("#recentResources");

    const recent = [...resources].slice(0, 4);

    container.innerHTML = recent.map(resource => `
        <div class="resource-row">
            <div class="file-icon"><i data-lucide="file-text"></i></div>

            <div class="resource-row-info">
                <strong>${escapeHTML(resource.title)}</strong>
                <span>${escapeHTML(resource.subject)} · ${escapeHTML(resource.category)}</span>
            </div>

            <button class="icon-button small" data-open-resource="${resource.id}"
                    aria-label="Open resource">
                <i data-lucide="arrow-up-right"></i>
            </button>
        </div>
    `).join("");

    renderIcons();
}

function renderDashboardAnnouncements() {
    $("#dashboardAnnouncements").innerHTML = announcements.slice(0, 2).map(item => `
        <article class="announcement-item">
            <strong>${escapeHTML(item.title)}</strong>
            <p>${escapeHTML(item.message)}</p>
            <small>${escapeHTML(item.teacher)} · ${escapeHTML(item.date)}</small>
        </article>
    `).join("") || `<p class="muted">No announcements yet.</p>`;
}

function renderDashboardSubjects() {
    $("#dashboardSubjects").innerHTML = subjects.slice(0, 4).map(subject => `
        <article class="subject-card">
            <div class="subject-card-top">
                <span class="subject-symbol"><i data-lucide="${subject.icon}"></i></span>
                <span class="muted">${escapeHTML(subject.code)}</span>
            </div>
            <h3>${escapeHTML(subject.name)}</h3>
            <button class="text-button" data-subject-filter="${escapeHTML(subject.name)}">
                View resources <i data-lucide="arrow-up-right"></i>
            </button>
        </article>
    `).join("");

    renderIcons();
}

function renderDashboardQueries() {
    $("#dashboardQueries").innerHTML = queries.slice(0, 3).map(query => `
        <button class="query-row" data-open-query="${query.id}">
            <div class="query-row-info">
                <strong>${escapeHTML(query.title)}</strong>
                <span>${escapeHTML(query.subject)} · ${escapeHTML(query.createdAt)}</span>
            </div>
            <span class="status-badge ${getStatusClass(query.status)}">
                ${getStatusLabel(query.status)}
            </span>
        </button>
    `).join("") || `<p class="muted">You haven't asked any questions yet.</p>`;
}


/* =====================================================
   10. SUBJECTS PAGE
===================================================== */

function renderAllSubjects() {
    $("#allSubjects").innerHTML = subjects.map(subject => {
        const count = resources.filter(item => item.subject === subject.name).length;

        return `
            <article class="subject-card">
                <div class="subject-card-top">
                    <span class="subject-symbol"><i data-lucide="${subject.icon}"></i></span>
                    <span class="muted">${escapeHTML(subject.code)}</span>
                </div>

                <h3>${escapeHTML(subject.name)}</h3>
                <p>${count} available resources</p>

                <button class="text-button" data-subject-filter="${escapeHTML(subject.name)}">
                    Explore subject <i data-lucide="arrow-up-right"></i>
                </button>
            </article>
        `;
    }).join("");

    renderIcons();
}


/* =====================================================
   11. RESOURCE FILTERS AND RENDERING
===================================================== */

function populateSubjectFilters() {
    const options = subjects.map(subject => `
        <option value="${escapeHTML(subject.name)}">${escapeHTML(subject.name)}</option>
    `).join("");

    $("#resourceSubjectFilter").innerHTML =
        `<option value="all">All subjects</option>${options}`;

    $("#questionSubject").innerHTML = subjects.map(subject => `
        <option value="${escapeHTML(subject.name)}">${escapeHTML(subject.name)}</option>
    `).join("");
}

function renderAllResources() {
    const search = $("#resourceSearch").value.trim().toLowerCase();
    const subject = $("#resourceSubjectFilter").value;
    const category = $("#resourceCategoryFilter").value;

    const filtered = resources.filter(resource => {
        const matchesSearch = [
            resource.title,
            resource.subject,
            resource.description,
            resource.category,
            resource.teacher
        ].join(" ").toLowerCase().includes(search);

        const matchesSubject = subject === "all" || resource.subject === subject;
        const matchesCategory = category === "all" || resource.category === category;

        return matchesSearch && matchesSubject && matchesCategory;
    });

    $("#resourceResultCount").textContent = `${filtered.length} resources`;

    $("#allResources").innerHTML = filtered.map(resource => `
        <article class="resource-card">
            <div class="resource-card-header">
                <div class="file-icon"><i data-lucide="file-text"></i></div>
                <span class="category-badge">${escapeHTML(resource.category)}</span>
            </div>

            <h3>${escapeHTML(resource.title)}</h3>
            <p>${escapeHTML(resource.subject)} · ${escapeHTML(resource.code)}</p>
            <p>${escapeHTML(resource.description)}</p>

            <div class="resource-card-footer">
                <small>${escapeHTML(resource.teacher)} · ${escapeHTML(resource.date)}</small>
                <div class="resource-actions">
                    <button class="icon-button small" data-bookmark="${resource.id}"
                            aria-label="Bookmark resource">
                        <i data-lucide="${bookmarks.includes(resource.id) ? "bookmark-check" : "bookmark"}"></i>
                    </button>
                    <button class="icon-button small" data-open-resource="${resource.id}"
                            aria-label="Open resource">
                        <i data-lucide="arrow-up-right"></i>
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    $("#resourceEmpty").classList.toggle("hidden", filtered.length !== 0);
    $("#allResources").classList.toggle("hidden", filtered.length === 0);

    renderIcons();
}

$("#resourceSearch").addEventListener("input", renderAllResources);
$("#resourceSubjectFilter").addEventListener("change", renderAllResources);
$("#resourceCategoryFilter").addEventListener("change", renderAllResources);


/* =====================================================
   12. RESOURCE VIEWER
===================================================== */

function openResource(resourceId) {
    const resource = getResource(resourceId);

    if (!resource) return;

    currentResourceId = resource.id;

    $("#viewerTitle").textContent = resource.title;
    $("#viewerInfo").textContent =
        `${resource.subject} · ${resource.category} · ${resource.teacher}`;

    $("#resourceModal").classList.remove("hidden");

    const isSaved = bookmarks.includes(resource.id);

    $("#viewerBookmarkButton").innerHTML = isSaved
        ? `<i data-lucide="bookmark-check"></i> Saved`
        : `<i data-lucide="bookmark"></i> Bookmark`;

    renderIcons();

    // BACKEND:
    // Request authorization for this resource using the
    // authenticated student's session.
    //
    // Example:
    // GET /api/resources/:resourceId/view
    //
    // The backend must check that the student belongs to
    // the resource's class before returning a protected
    // document viewer URL or page data.
    //
    // Do not expose private storage paths or unrestricted
    // permanent file URLs to the browser.
}

$("#viewerBookmarkButton").addEventListener("click", () => {
    toggleBookmark(currentResourceId);
    openResource(currentResourceId);
});

$("#viewerAskButton").addEventListener("click", () => {
    const resource = getResource(currentResourceId);

    if (!resource) return;

    closeModal("resourceModal");
    openQuestionModal(resource.subject, resource.id);
});


/* =====================================================
   13. BOOKMARKS
===================================================== */

function toggleBookmark(resourceId) {
    const id = Number(resourceId);

    if (bookmarks.includes(id)) {
        bookmarks = bookmarks.filter(bookmark => bookmark !== id);
        showToast("Removed from bookmarks.");
    } else {
        bookmarks.push(id);
        showToast("Resource bookmarked.");
    }

    // BACKEND:
    // Persist this change in a student_bookmarks table.
    // Suggested fields: student_id, resource_id, created_at.
    //
    // Use a unique constraint on student_id + resource_id
    // to prevent duplicate bookmarks.

    renderDashboard();
    renderAllResources();
    renderBookmarks();
}

function renderBookmarks() {
    const savedResources = resources.filter(resource =>
        bookmarks.includes(resource.id)
    );

    $("#bookmarkResources").innerHTML = savedResources.map(resource => `
        <article class="resource-card">
            <div class="resource-card-header">
                <div class="file-icon"><i data-lucide="file-text"></i></div>
                <span class="category-badge">${escapeHTML(resource.category)}</span>
            </div>
            <h3>${escapeHTML(resource.title)}</h3>
            <p>${escapeHTML(resource.subject)} · ${escapeHTML(resource.code)}</p>
            <div class="resource-card-footer">
                <small>${escapeHTML(resource.teacher)}</small>
                <div class="resource-actions">
                    <button class="icon-button small" data-bookmark="${resource.id}"
                            aria-label="Remove bookmark">
                        <i data-lucide="bookmark-check"></i>
                    </button>
                    <button class="icon-button small" data-open-resource="${resource.id}"
                            aria-label="Open resource">
                        <i data-lucide="arrow-up-right"></i>
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    $("#bookmarkEmpty").classList.toggle("hidden", savedResources.length > 0);
    $("#bookmarkResources").classList.toggle("hidden", savedResources.length === 0);

    renderIcons();
}


/* =====================================================
   14. QUERY SYSTEM
===================================================== */

function renderAllQueries() {
    const filter = $("#queryStatusFilter").value;

    const filtered = queries.filter(query =>
        filter === "all" || query.status === filter
    );

    $("#allQueries").innerHTML = filtered.map(query => `
        <button class="query-row ${activeQueryId === query.id ? "selected" : ""}"
                data-open-query="${query.id}">
            <div class="query-row-info">
                <strong>${escapeHTML(query.title)}</strong>
                <span>${escapeHTML(query.subject)} · ${escapeHTML(query.createdAt)}</span>
            </div>
            <span class="status-badge ${getStatusClass(query.status)}">
                ${getStatusLabel(query.status)}
            </span>
        </button>
    `).join("") || `<p class="muted">No questions in this category.</p>`;

    updateQueryCounts();
    renderIcons();
}

function updateQueryCounts() {
    const pending = queries.filter(query => query.status === "pending").length;
    const replied = queries.filter(query => query.status === "replied").length;
    const resolved = queries.filter(query => query.status === "resolved").length;

    $("#pendingCount").textContent = pending;
    $("#repliedCount").textContent = replied;
    $("#resolvedCount").textContent = resolved;

    $("#queryNavCount").textContent = pending;
    $("#queryStat").textContent = queries.length;
}

function openQuery(queryId) {
    const query = queries.find(item => item.id === Number(queryId));

    if (!query) return;

    activeQueryId = query.id;

    const relatedResource = getResource(query.resourceId);

    $("#queryDetail").innerHTML = `
        <div class="conversation-heading">
            <h3>${escapeHTML(query.title)}</h3>
            <p>${escapeHTML(query.subject)} · Asked ${escapeHTML(query.createdAt)}</p>
            ${relatedResource ? `
                <p>Related resource: ${escapeHTML(relatedResource.title)}</p>
            ` : ""}
            <span class="status-badge ${getStatusClass(query.status)}">
                ${getStatusLabel(query.status)}
            </span>
        </div>

        <div class="conversation-messages" id="conversationMessages">
            ${query.messages.map(message => `
                <article class="message ${message.sender === "You" ? "mine" : ""}">
                    <strong>${escapeHTML(message.sender)}</strong>
                    <p>${formatText(message.text)}</p>
                    ${message.image ? `<img src="${message.image}" alt="Question attachment">` : ""}
                    <small>${escapeHTML(message.date)}</small>
                </article>
            `).join("")}
        </div>

        ${query.status !== "resolved" ? `
            <form id="replyForm">
                <label class="field-label" for="replyMessage">Continue conversation</label>
                <textarea id="replyMessage" rows="3" maxlength="2000"
                    placeholder="Write a follow-up message..." required></textarea>
                <div class="modal-actions">
                    <button class="secondary-button resolve-button" type="button"
                            id="resolveQueryButton">
                        <i data-lucide="check-circle"></i> Mark resolved
                    </button>
                    <button class="primary-button" type="submit">
                        Send reply <i data-lucide="send"></i>
                    </button>
                </div>
            </form>
        ` : `
            <p class="muted">This question has been marked as resolved.</p>
            <button class="secondary-button resolve-button" id="reopenQueryButton">
                Reopen question
            </button>
        `}
    `;

    renderAllQueries();
    renderIcons();

    // Scroll conversation to the latest message.
    const messages = $("#conversationMessages");

    if (messages) {
        messages.scrollTop = messages.scrollHeight;
    }
}

$("#queryStatusFilter").addEventListener("change", renderAllQueries);


/* =====================================================
   15. CREATE A QUESTION
===================================================== */

function openQuestionModal(subjectName = subjects[0].name, resourceId = "") {
    $("#questionSubject").value = subjectName;

    updateQuestionResourceOptions();

    $("#questionResource").value = resourceId || "";
    $("#questionTitle").value = "";
    $("#questionMessage").value = "";
    $("#questionImage").value = "";
    $("#attachmentLabel").textContent = "Choose an image";
    $("#attachmentPreview").innerHTML = "";
    $("#attachmentPreview").classList.add("hidden");

    pendingImage = null;

    $("#questionModal").classList.remove("hidden");
}

$("#newQueryButton").addEventListener("click", () => {
    openQuestionModal();
});

$("#questionSubject").addEventListener("change", updateQuestionResourceOptions);

function updateQuestionResourceOptions() {
    const subjectName = $("#questionSubject").value;

    const options = resources.filter(resource =>
        resource.subject === subjectName
    );

    $("#questionResource").innerHTML = `
        <option value="">General subject question</option>
        ${options.map(resource => `
            <option value="${resource.id}">${escapeHTML(resource.title)}</option>
        `).join("")}
    `;
}


/* =====================================================
   16. QUESTION IMAGE ATTACHMENT
===================================================== */

$("#questionImage").addEventListener("change", event => {
    const file = event.target.files[0];

    pendingImage = null;

    if (!file) {
        $("#attachmentLabel").textContent = "Choose an image";
        $("#attachmentPreview").classList.add("hidden");
        return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
        showToast("Please choose a JPG, PNG or WebP image.");
        event.target.value = "";
        return;
    }

    // Demo limit: 3 MB.
    // The backend must enforce its own independent size limit.
    if (file.size > 3 * 1024 * 1024) {
        showToast("Image must be smaller than 3 MB.");
        event.target.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = () => {
        pendingImage = reader.result;

        $("#attachmentLabel").textContent = file.name;
        $("#attachmentPreview").innerHTML =
            `<img src="${reader.result}" alt="Selected attachment">`;

        $("#attachmentPreview").classList.remove("hidden");
    };

    reader.readAsDataURL(file);
});


/* =====================================================
   17. SUBMIT A QUESTION
===================================================== */

$("#questionForm").addEventListener("submit", event => {
    event.preventDefault();

    const subjectName = $("#questionSubject").value;
    const resourceId = Number($("#questionResource").value) || null;
    const title = $("#questionTitle").value.trim();
    const message = $("#questionMessage").value.trim();

    if (!title || !message) {
        showToast("Please complete your question.");
        return;
    }

    const newQuery = {
        id: Date.now(),
        title,
        subject: subjectName,
        resourceId,
        status: "pending",
        createdAt: new Date().toLocaleDateString("en-IN"),
        messages: [
            {
                sender: "You",
                text: message,
                date: new Date().toLocaleDateString("en-IN"),
                image: pendingImage
            }
        ]
    };

    // DEMO:
    // Add the question to the local array.
    // It will disappear on a full reload unless saved locally.
    //
    // BACKEND:
    // POST /api/questions
    //
    // Suggested request:
    // {
    //   subject_id,
    //   class_id,
    //   resource_id,
    //   title,
    //   message
    // }
    //
    // If there is an attachment:
    // 1. Upload it to private storage.
    // 2. Validate file content, MIME type and size on server.
    // 3. Save the attachment path in the question record.
    // 4. Check the authenticated student belongs to this class.
    //
    // Never trust the subject, class or student ID supplied
    // by the browser as proof of authorization.

    queries.unshift(newQuery);

    if (pendingImage) {
        newQuery.messages[0].image = pendingImage;
    }

    notifications.unshift({
        id: Date.now(),
        title: "Question submitted",
        message: "Your question has been added to your query history.",
        icon: "message-circle"
    });

    closeModal("questionModal");
    renderDashboard();
    renderAllQueries();

    navigateTo("queries");
    openQuery(newQuery.id);

    showToast("Your question has been submitted in this demo.");
});


/* =====================================================
   18. REPLY TO A CONVERSATION
===================================================== */

document.addEventListener("submit", event => {
    if (event.target.id !== "replyForm") return;

    event.preventDefault();

    const query = queries.find(item => item.id === activeQueryId);
    const message = $("#replyMessage").value.trim();

    if (!query || !message) return;

    if (query.status === "resolved") {
        showToast("Reopen this question before replying.");
        return;
    }

    query.messages.push({
        sender: "You",
        text: message,
        date: new Date().toLocaleDateString("en-IN")
    });

    // BACKEND:
    // POST /api/questions/:questionId/messages
    //
    // The server must check:
    // - User is authenticated.
    // - User belongs to the question's class.
    // - Conversation is not closed.
    //
    // A teacher reply should update the query status and
    // create a notification for the student.

    openQuery(query.id);
    showToast("Reply added in this demo.");
});


/* =====================================================
   19. RESOLVE / REOPEN QUESTIONS
===================================================== */

document.addEventListener("click", event => {
    const resolveButton = event.target.closest("#resolveQueryButton");
    const reopenButton = event.target.closest("#reopenQueryButton");

    if (resolveButton) {
        const query = queries.find(item => item.id === activeQueryId);

        if (!query) return;

        query.status = "resolved";

        // BACKEND:
        // PATCH /api/questions/:id/status
        // The backend should verify that the student owns
        // this query before changing its status.

        openQuery(query.id);
        renderDashboard();
        showToast("Question marked as resolved.");
    }

    if (reopenButton) {
        const query = queries.find(item => item.id === activeQueryId);

        if (!query) return;

        query.status = "pending";

        // BACKEND:
        // PATCH /api/questions/:id/status
        // Validate ownership and any reopening time limits.

        openQuery(query.id);
        renderDashboard();
        showToast("Question reopened.");
    }
});


/* =====================================================
   20. ANNOUNCEMENTS
===================================================== */

function renderAllAnnouncements() {
    $("#allAnnouncements").innerHTML = announcements.map(item => `
        <article class="announcement-page-card">
            <span class="category-badge">${escapeHTML(item.subject)}</span>
            <h3 style="margin-top:13px">${escapeHTML(item.title)}</h3>
            <p>${formatText(item.message)}</p>
            <small>${escapeHTML(item.teacher)} · ${escapeHTML(item.date)}</small>
        </article>
    `).join("") || `<p class="muted">No announcements yet.</p>`;
}


/* =====================================================
   21. NOTIFICATIONS
===================================================== */

function renderNotifications() {
    $("#notificationList").innerHTML = notifications.map(item => `
        <article class="notification-item">
            <span><i data-lucide="${item.icon || "bell"}"></i></span>
            <div>
                <strong>${escapeHTML(item.title)}</strong>
                <p>${escapeHTML(item.message)}</p>
            </div>
        </article>
    `).join("") || `<p class="muted">You're all caught up.</p>`;

    renderIcons();
}

$("#notificationButton").addEventListener("click", () => {
    $("#notificationPanel").classList.toggle("hidden");
    renderNotifications();
});

$("#closeNotifications").addEventListener("click", () => {
    $("#notificationPanel").classList.add("hidden");
});


/* =====================================================
   22. APPEARANCE CUSTOMIZATION
===================================================== */

// Default student preferences.
// All settings are saved in localStorage for this demo.

const defaultSettings = {
    theme: "dark",
    accent: "blue",
    customAccent: "",
    background: "default",
    density: "comfortable",
    columns: "2",
    sidebarLabels: true,
    reduceMotion: false,
    widgets: {
        stats: true,
        recent: true,
        announcements: true,
        subjects: true,
        queries: true
    }
};

const SETTINGS_KEY = "studyspace_student_appearance_v1";

let settings = loadSettings();

function loadSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));

        if (!saved || typeof saved !== "object") {
            return structuredClone(defaultSettings);
        }

        return {
            ...structuredClone(defaultSettings),
            ...saved,
            widgets: {
                ...defaultSettings.widgets,
                ...(saved.widgets || {})
            }
        };
    } catch {
        return structuredClone(defaultSettings);
    }
}

function saveSettings() {
    // BACKEND:
    // Optional: save these preferences to the student's profile.
    // This allows preferences to follow the student across devices.
    //
    // Example:
    // PATCH /api/student/preferences
    // { appearance: settings }

    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function applySettings() {
    let effectiveTheme = settings.theme;

    if (effectiveTheme === "system") {
        effectiveTheme = window.matchMedia("(prefers-color-scheme: light)").matches
            ? "light"
            : "dark";
    }

    document.body.dataset.theme = effectiveTheme;
    document.body.dataset.accent = settings.accent;
    document.body.dataset.background = settings.background;
    document.body.dataset.density = settings.density;
    document.body.dataset.columns = settings.columns;

    document.body.classList.toggle(
        "no-sidebar-labels",
        !settings.sidebarLabels
    );

    document.body.classList.toggle(
        "reduce-motion",
        settings.reduceMotion
    );

    // Custom colour overrides the selected preset.
    if (settings.customAccent) {
        document.documentElement.style.setProperty(
            "--accent",
            settings.customAccent
        );

        const rgb = hexToRgb(settings.customAccent);

        if (rgb) {
            document.documentElement.style.setProperty(
                "--accent-soft",
                `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.13)`
            );

            document.documentElement.style.setProperty(
                "--accent-border",
                `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.3)`
            );
        }
    } else {
        document.documentElement.style.removeProperty("--accent");
        document.documentElement.style.removeProperty("--accent-soft");
        document.documentElement.style.removeProperty("--accent-border");
    }

    // Show or hide dashboard widgets.
    Object.entries(settings.widgets).forEach(([widget, visible]) => {
        const element = document.querySelector(`[data-widget="${widget}"]`);

        if (element) {
            element.classList.toggle("hidden", !visible);
        }
    });

    updateSettingsControls();
}

function hexToRgb(hex) {
    const value = hex.replace("#", "");

    if (!/^[0-9a-fA-F]{6}$/.test(value)) return null;

    return {
        r: parseInt(value.slice(0, 2), 16),
        g: parseInt(value.slice(2, 4), 16),
        b: parseInt(value.slice(4, 6), 16)
    };
}

function changeSetting(key, value) {
    settings[key] = value;
    saveSettings();
    applySettings();
}


/* =====================================================
   23. THEME CONTROLS
===================================================== */

$$("[data-theme-choice]").forEach(button => {
    button.addEventListener("click", () => {
        settings.theme = button.dataset.themeChoice;
        settings.customAccent = "";

        saveSettings();
        applySettings();
    });
});

$$("[data-accent-choice]").forEach(button => {
    button.addEventListener("click", () => {
        settings.accent = button.dataset.accentChoice;
        settings.customAccent = "";

        saveSettings();
        applySettings();
    });
});

$("#customAccent").addEventListener("input", event => {
    settings.customAccent = event.target.value;
    saveSettings();
    applySettings();
});

$$("[data-background]").forEach(button => {
    button.addEventListener("click", () => {
        changeSetting("background", button.dataset.background);
    });
});


/* =====================================================
   24. LAYOUT CONTROLS
===================================================== */

$$("[data-density-choice]").forEach(button => {
    button.addEventListener("click", () => {
        changeSetting("density", button.dataset.densityChoice);
    });
});

$$("[data-columns-choice]").forEach(button => {
    button.addEventListener("click", () => {
        changeSetting("columns", button.dataset.columnsChoice);
    });
});

$("#sidebarLabelsToggle").addEventListener("change", event => {
    changeSetting("sidebarLabels", event.target.checked);
});

$("#reduceMotionToggle").addEventListener("change", event => {
    changeSetting("reduceMotion", event.target.checked);
});

$$("[data-widget-toggle]").forEach(input => {
    input.addEventListener("change", event => {
        const widget = event.target.dataset.widgetToggle;

        settings.widgets[widget] = event.target.checked;

        saveSettings();
        applySettings();
    });
});


/* =====================================================
   25. SETTINGS CONTROL STATE
===================================================== */

function updateSettingsControls() {
    $$("[data-theme-choice]").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.themeChoice === settings.theme
        );
    });

    $$("[data-accent-choice]").forEach(button => {
        button.classList.toggle(
            "selected",
            !settings.customAccent &&
            button.dataset.accentChoice === settings.accent
        );
    });

    $("#customAccent").value =
        settings.customAccent || getPresetColour(settings.accent);

    $$("[data-background]").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.background === settings.background
        );
    });

    $$("[data-density-choice]").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.densityChoice === settings.density
        );
    });

    $$("[data-columns-choice]").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.columnsChoice === settings.columns
        );
    });

    $("#sidebarLabelsToggle").checked = settings.sidebarLabels;
    $("#reduceMotionToggle").checked = settings.reduceMotion;

    $$("[data-widget-toggle]").forEach(input => {
        input.checked = settings.widgets[input.dataset.widgetToggle];
    });
}

function getPresetColour(name) {
    const colours = {
        blue: "#8ab4f8",
        purple: "#b7a0ff",
        green: "#8bd9ae",
        orange: "#ffb879",
        pink: "#f3a6d5",
        red: "#ff8585"
    };

    return colours[name] || colours.blue;
}

$("#resetSettingsButton").addEventListener("click", () => {
    settings = structuredClone(defaultSettings);

    saveSettings();
    applySettings();

    showToast("Appearance settings reset.");
});

// Follow system theme changes while System mode is selected.
window.matchMedia("(prefers-color-scheme: light)")
    .addEventListener("change", () => {
        if (settings.theme === "system") {
            applySettings();
        }
    });


/* =====================================================
   26. GLOBAL CLICK HANDLERS
===================================================== */

document.addEventListener("click", event => {

    // Open a resource.
    const resourceButton = event.target.closest("[data-open-resource]");

    if (resourceButton) {
        openResource(resourceButton.dataset.openResource);
    }

    // Bookmark / unbookmark a resource.
    const bookmarkButton = event.target.closest("[data-bookmark]");

    if (bookmarkButton) {
        toggleBookmark(bookmarkButton.dataset.bookmark);
    }

    // Open a query.
    const queryButton = event.target.closest("[data-open-query]");

    if (queryButton) {
        openQuery(queryButton.dataset.openQuery);
    }

    // Filter resources by a clicked subject.
    const subjectButton = event.target.closest("[data-subject-filter]");

    if (subjectButton) {
        const subjectName = subjectButton.dataset.subjectFilter;

        navigateTo("resources");

        $("#resourceSubjectFilter").value = subjectName;
        renderAllResources();
    }

    // Close a modal by clicking its close button.
    const closeButton = event.target.closest("[data-close]");

    if (closeButton) {
        closeModal(closeButton.dataset.close);
    }

    // Close profile menu if clicking outside.
    if (!event.target.closest("#sidebarProfile") &&
        !event.target.closest("#profileMenu")) {
        $("#profileMenu").classList.add("hidden");
    }

    // Close notification panel when clicking outside.
    if (!event.target.closest("#notificationPanel") &&
        !event.target.closest("#notificationButton")) {
        $("#notificationPanel").classList.add("hidden");
    }

    // Close modal if clicking the dark overlay itself.
    if (event.target.classList.contains("modal-overlay")) {
        event.target.classList.add("hidden");
    }
});


/* =====================================================
   27. MODAL HELPERS
===================================================== */

function closeModal(id) {
    document.getElementById(id)?.classList.add("hidden");
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        $$(".modal-overlay").forEach(modal => {
            modal.classList.add("hidden");
        });

        $("#notificationPanel").classList.add("hidden");
        $("#profileMenu").classList.add("hidden");
    }
});


/* =====================================================
   28. INITIALIZATION
===================================================== */

function initializeApp() {
    renderDate();
    renderProfile();
    populateSubjectFilters();

    // Restore appearance preferences.
    applySettings();

    // Render initial application data.
    renderDashboard();
    renderAllSubjects();
    renderAllResources();
    renderAllQueries();
    renderAllAnnouncements();
    renderBookmarks();
    renderNotifications();

    // Restore the default dashboard page.
    navigateTo("dashboard");

    renderIcons();
}

initializeApp();


/* =====================================================
   BACKEND CONNECTION CHECKLIST
===================================================== */

/*
When the backend is ready, replace the demo arrays and
local actions with authenticated API calls.

Suggested API structure:

AUTHENTICATION
GET    /api/student/me
POST   /api/auth/logout

SUBJECTS
GET    /api/student/subjects

RESOURCES
GET    /api/resources
GET    /api/resources/:id
GET    /api/resources/:id/view

BOOKMARKS
GET    /api/student/bookmarks
POST   /api/student/bookmarks/:resourceId
DELETE /api/student/bookmarks/:resourceId

QUESTIONS
GET    /api/student/questions
POST   /api/questions
GET    /api/questions/:id
POST   /api/questions/:id/messages
PATCH  /api/questions/:id/status

ANNOUNCEMENTS
GET    /api/student/announcements

NOTIFICATIONS
GET    /api/student/notifications
PATCH  /api/student/notifications/:id/read

PROFILE AND PREFERENCES
PATCH  /api/student/profile
PATCH  /api/student/preferences

SECURITY REQUIREMENTS
1. Authenticate every private request.
2. Resolve the student ID from the server-side session.
3. Verify class membership before returning resources.
4. Verify the student owns a question before editing it.
5. Verify class membership before posting messages.
6. Keep uploaded resources in private storage.
7. Validate uploaded images on the server.
8. Rate-limit question and reply endpoints.
9. Do not expose service-role keys in frontend JavaScript.
10. Treat all browser-provided IDs and fields as untrusted.

The browser is the interface. The backend is the authority.
*/
