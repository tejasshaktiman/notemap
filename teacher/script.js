
// =========================================
// TEACHER STUDYSPACE — INTERACTIONS
// =========================================


// 1. DEMO DATA
// Replace this sample data with classes returned by your backend.

let classes = [
    {
        course: "B.Tech",
        branch: "CSE AI/ML",
        section: "C",
        year: "1st Year",
        code: "C AI/ML 2630"
    }
];

let selectedClass = classes[0];
let selectedType = "Notes";
let selectedFile = null;

let uploadedFiles = [];


// 2. HTML ELEMENTS

const classSearch = document.getElementById("class-search");
const searchResults = document.getElementById("search-results");

const selectedClassName = document.getElementById("selected-class-name");
const selectedClassCode = document.getElementById("selected-class-code");
const destinationPreview = document.getElementById("destination-preview");

const classBuilder = document.getElementById("class-builder");
const customTypeBuilder = document.getElementById("custom-type-builder");

const fileInput = document.getElementById("file-input");
const uploadArea = document.getElementById("upload-area");
const fileName = document.getElementById("file-name");

const uploadMessage = document.getElementById("upload-message");
const classMessage = document.getElementById("class-message");


// 3. CLASS DISPLAY

function updateSelectedClass() {

    if (!selectedClass) return;

    const name = `${selectedClass.course} · ${selectedClass.branch} · Section ${selectedClass.section} · ${selectedClass.year}`;

    selectedClassName.textContent = name;
    selectedClassCode.textContent = selectedClass.code;
    destinationPreview.textContent = selectedClass.code;

}


// 4. SEARCH CLASSES BY NAME OR CODE

function searchClasses(query) {

    searchResults.innerHTML = "";

    if (!query.trim()) return;

    const matches = classes.filter((item) => {

        const searchable = [
            item.course,
            item.branch,
            item.section,
            item.year,
            item.code
        ].join(" ").toLowerCase();

        return searchable.includes(query.toLowerCase());

    });

    if (matches.length === 0) {

        searchResults.innerHTML = `
            <div class="no-results">
                No matching class found. You can create a class below.
            </div>
        `;

        return;

    }

    matches.forEach((item) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "search-result";

        const info = document.createElement("span");
        const title = document.createElement("strong");
        const details = document.createElement("small");

        title.textContent = `${item.course} · ${item.branch}`;
        details.textContent = `Section ${item.section} · ${item.year} · ${item.code}`;

        info.append(title, details);

        const arrow = document.createElement("span");
        arrow.innerHTML = '<i data-lucide="arrow-up-right"></i>';

        button.append(info, arrow);

        button.addEventListener("click", () => {

            selectedClass = item;

            updateSelectedClass();

            searchResults.innerHTML = "";
            classSearch.value = "";

        });

        searchResults.appendChild(button);

    });

    lucide.createIcons();

}

classSearch.addEventListener("input", () => {
    searchClasses(classSearch.value);
});


// 5. CHANGE CLASS SELECTION

document.getElementById("change-class").addEventListener("click", () => {
    classSearch.focus();
});


// 6. OPEN / CLOSE CLASS BUILDER

document.getElementById("create-class-button").addEventListener("click", () => {
    classBuilder.classList.add("open");
});

document.getElementById("close-builder").addEventListener("click", () => {
    classBuilder.classList.remove("open");
    classMessage.textContent = "";
});


// 7. CREATE A CLASS

document.getElementById("save-class").addEventListener("click", () => {

    const course = document.getElementById("course").value;
    const branch = document.getElementById("branch").value;
    const section = document.getElementById("section").value;
    const year = document.getElementById("year").value;
    const code = document.getElementById("new-class-code").value.trim();

    if (!course || !branch || !section || !year || !code) {

        classMessage.textContent = "Please complete all class details.";
        return;

    }

    const duplicate = classes.some((item) =>
        item.code.toLowerCase() === code.toLowerCase()
    );

    if (duplicate) {

        classMessage.textContent = "A class with this code already exists.";
        return;

    }

    const newClass = {
        course,
        branch,
        section,
        year,
        code
    };

    /*
    BACKEND CONNECTION:
    Send newClass to your class creation API.
    Example: POST /api/teacher/classes

    The server must check whether the teacher
    is allowed to create or manage this class.
    */

    classes.push(newClass);

    selectedClass = newClass;

    updateSelectedClass();
    renderClasses();

    classMessage.textContent = "Class created successfully!";
    classMessage.style.color = "#a4e7c5";

    classBuilder.classList.remove("open");

    document.getElementById("new-class-code").value = "";

});


// 8. RENDER TEACHER'S CLASSES

function renderClasses() {

    const container = document.getElementById("class-list");

    container.innerHTML = "";

    classes.forEach((item) => {

        const row = document.createElement("div");
        row.className = "class-row";

        row.innerHTML = `
            <div class="class-row-icon">
                <i data-lucide="graduation-cap"></i>
            </div>

            <div class="class-row-info">
                <strong>${escapeHTML(item.course)} · ${escapeHTML(item.branch)}</strong>
                <span>Section ${escapeHTML(item.section)} · ${escapeHTML(item.year)}</span>
            </div>

            <span class="class-row-code">${escapeHTML(item.code)}</span>
        `;

        container.appendChild(row);

    });

    document.getElementById("class-count").textContent = classes.length;

    document.getElementById("section-count").textContent =
        new Set(classes.map(item => item.section)).size;

    lucide.createIcons();

}


// 9. SELECT DOCUMENT TYPE

document.querySelectorAll(".type-card[data-type]").forEach((card) => {

    card.addEventListener("click", () => {

        document.querySelectorAll(".type-card").forEach((item) => {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

        selectedType = card.dataset.type;

        customTypeBuilder.classList.remove("open");

    });

});


// 10. ADD CUSTOM DOCUMENT TYPE

document.getElementById("add-custom-type").addEventListener("click", () => {

    customTypeBuilder.classList.toggle("open");

    document.getElementById("custom-type-name").focus();

});

document.getElementById("save-custom-type").addEventListener("click", () => {

    const input = document.getElementById("custom-type-name");
    const name = input.value.trim();

    if (!name) return;

    const card = document.createElement("button");

    card.type = "button";
    card.className = "type-card selected";
    card.dataset.type = name;

    const icon = document.createElement("i");
    icon.setAttribute("data-lucide", "file-text");

    const label = document.createElement("span");
    label.textContent = name;

    card.append(icon, label);

    document.querySelectorAll(".type-card").forEach((item) => {
        item.classList.remove("selected");
    });

    document.getElementById("add-custom-type").before(card);

    selectedType = name;

    card.addEventListener("click", () => {

        document.querySelectorAll(".type-card").forEach((item) => {
            item.classList.remove("selected");
        });

        card.classList.add("selected");
        selectedType = name;

    });

    input.value = "";
    customTypeBuilder.classList.remove("open");

    lucide.createIcons();

});


// 11. FILE SELECTION

fileInput.addEventListener("change", () => {

    selectedFile = fileInput.files[0] || null;

    if (selectedFile) {

        fileName.textContent = selectedFile.name;

    } else {

        fileName.textContent = "Maximum file size will be set by the server.";

    }

});


// Drag and drop support

uploadArea.addEventListener("dragover", (event) => {

    event.preventDefault();
    uploadArea.classList.add("dragging");

});

uploadArea.addEventListener("dragleave", () => {

    uploadArea.classList.remove("dragging");

});

uploadArea.addEventListener("drop", (event) => {

    event.preventDefault();
    uploadArea.classList.remove("dragging");

    const file = event.dataTransfer.files[0];

    if (!file) return;

    const allowed = /\.(pdf|doc|docx|ppt|pptx)$/i.test(file.name);

    if (!allowed) {

        uploadMessage.textContent = "Please select a supported document.";
        return;

    }

    selectedFile = file;

    fileInput.files = event.dataTransfer.files;
    fileName.textContent = file.name;

});


// 12. UPLOAD RESOURCE

document.getElementById("upload-button").addEventListener("click", async () => {

    const title = document.getElementById("file-title").value.trim();

    uploadMessage.className = "message";
    uploadMessage.textContent = "";

    if (!selectedClass) {

        uploadMessage.textContent = "Please select a destination class.";
        return;

    }

    if (!title) {

        uploadMessage.textContent = "Please enter a resource title.";
        return;

    }

    if (!selectedFile) {

        uploadMessage.textContent = "Please select a file to upload.";
        return;

    }

    const allowed = /\.(pdf|doc|docx|ppt|pptx)$/i.test(selectedFile.name);

    if (!allowed) {

        uploadMessage.textContent = "Unsupported file format.";
        return;

    }

    const uploadButton = document.getElementById("upload-button");

    uploadButton.disabled = true;
    uploadButton.textContent = "Uploading...";

    /*
    BACKEND CONNECTION:
    
    Replace the demo section with FormData + fetch.

    const formData = new FormData();

    formData.append("file", selectedFile);
    formData.append("title", title);
    formData.append("type", selectedType);
    formData.append("classCode", selectedClass.code);

    const response = await fetch("/api/teacher/resources", {
        method: "POST",
        credentials: "include",
        body: formData
    });

    The backend must authenticate the teacher,
    verify their permission for the class,
    validate file type and size, and store the file
    in private storage with authorized access.
    */

    try {

        // Temporary frontend demonstration.
        await new Promise(resolve => setTimeout(resolve, 800));

        uploadedFiles.unshift({
            title,
            type: selectedType,
            classCode: selectedClass.code,
            fileName: selectedFile.name,
            date: new Date().toLocaleDateString()
        });

        renderRecentFiles();

        document.getElementById("file-title").value = "";

        fileInput.value = "";
        selectedFile = null;

        fileName.textContent =
            "Maximum file size will be set by the server.";

        uploadMessage.textContent =
            "Demo upload complete. Connect the backend to store the actual file.";

        uploadMessage.classList.add("success");

        document.getElementById("file-count").textContent =
            uploadedFiles.length;

    } catch (error) {

        uploadMessage.textContent = error.message || "Upload failed.";

    } finally {

        uploadButton.disabled = false;

        uploadButton.innerHTML =
            'Upload resource <i data-lucide="arrow-up-right"></i>';

        lucide.createIcons();

    }

});


// 13. RENDER RECENT UPLOADS

function renderRecentFiles() {

    const container = document.getElementById("recent-list");

    container.innerHTML = "";

    if (uploadedFiles.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                <i data-lucide="files"></i>
                <strong>No uploads yet</strong>
                <span>Your uploaded resources will appear here.</span>
            </div>
        `;

        lucide.createIcons();
        return;

    }

    uploadedFiles.forEach((file) => {

        const row = document.createElement("div");
        row.className = "recent-row";

        row.innerHTML = `
            <div class="recent-icon">
                <i data-lucide="file-text"></i>
            </div>

            <div class="recent-info">
                <strong>${escapeHTML(file.title)}</strong>
                <span>${escapeHTML(file.type)} · ${escapeHTML(file.classCode)} · ${escapeHTML(file.fileName)}</span>
            </div>
        `;

        container.appendChild(row);

    });

    lucide.createIcons();

}


// 14. SAFE TEXT FOR HTML RENDERING

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}


// 15. INITIALIZE PAGE

updateSelectedClass();
renderClasses();
renderRecentFiles();

lucide.createIcons();
