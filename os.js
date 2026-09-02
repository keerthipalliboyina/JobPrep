import { initAuthGuard, showToast } from "./auth-guard.js";

// Initialize Auth Guard
initAuthGuard({
    requireAuth: true,
    redirectIfAuth: false
});

window.onload = function () {
    loadTopic();
    setupModal();
};

window.loadTopic = loadTopic;
window.searchTopic = searchTopic;
window.watchVideo = watchVideo;
window.practiceOS = practiceOS;
window.viewTopicNotes = viewTopicNotes;
window.takeQuiz = takeQuiz;

function loadTopic() {
    const topicSelect = document.getElementById("topicSelect");
    if (!topicSelect) return;
    const topic = topicSelect.value;
    const data = typeof osData !== "undefined" ? osData[topic] : null;
    const container = document.getElementById("topicContainer");
    if (!container) return;

    container.innerHTML = "";

    if (!data || data.length === 0) {
        container.innerHTML = `<div class="empty-state"><h2>No content available for ${topic} yet.</h2></div>`;
        return;
    }

    data.forEach((item) => {
        const practiceList = item.practice
            ? item.practice.map((p) => `<li><i class="fa-solid fa-arrow-up-right-from-square"></i> ${p}</li>`).join("")
            : "";

        const interviewList = item.interview
            ? item.interview.map((q) => `<li><i class="fa-solid fa-circle-question"></i> ${q}</li>`).join("")
            : "";

        const syntaxBlock = item.syntax ? `
            <div class="syntax-box">
                <h3><i class="fa-solid fa-terminal"></i> Architecture / Concept Flow</h3>
                <pre><code>${escapeHtml(item.syntax)}</code></pre>
            </div>
        ` : "";

        const exampleBlock = item.example ? `
            <div class="example-box">
                <h3><i class="fa-solid fa-code"></i> Implementation / Code Example</h3>
                <pre><code>${escapeHtml(item.example)}</code></pre>
            </div>
        ` : "";

        container.innerHTML += `
            <div class="topic-card">
                <div class="topic-card-header">
                    <h2><i class="fa-solid fa-desktop"></i> ${item.title}</h2>
                </div>

                <div class="note-box">
                    <h3><i class="fa-solid fa-book-open"></i> Key Concepts & Revision Notes</h3>
                    <ul>
                        ${item.notes.map((note) => `<li>${note}</li>`).join("")}
                    </ul>
                </div>

                ${syntaxBlock}
                ${exampleBlock}

                <div class="interview-box">
                    <h3><i class="fa-solid fa-comments"></i> Top Interview Questions</h3>
                    <ul>
                        ${interviewList}
                    </ul>
                </div>

                <div class="practice-box">
                    <h3><i class="fa-solid fa-laptop-code"></i> Recommended Practice Resources</h3>
                    <ul>
                        ${practiceList}
                    </ul>
                </div>

                <div class="button-group">
                    <button class="btn btn-youtube" onclick="watchVideo('${item.youtube || item.title}')">
                        <i class="fa-brands fa-youtube"></i> Watch Tutorial
                    </button>
                    <button class="btn btn-practice" onclick="practiceOS()">
                        <i class="fa-solid fa-code"></i> Practice
                    </button>
                    <button class="btn btn-notes" onclick="viewTopicNotes('${escapeHtml(item.title)}')">
                        <i class="fa-solid fa-file-lines"></i> Full Notes
                    </button>
                    <button class="btn btn-quiz" onclick="takeQuiz('${escapeHtml(item.title)}')">
                        <i class="fa-solid fa-vial"></i> Take Quiz
                    </button>
                </div>
            </div>
        `;
    });
}

function searchTopic() {
    const keyword = document.getElementById("searchTopic").value.toLowerCase();
    document.querySelectorAll(".topic-card").forEach((card) => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(keyword) ? "block" : "none";
    });
}

function watchVideo(query) {
    window.open("https://www.youtube.com/results?search_query=" + encodeURIComponent(query), "_blank");
}

function practiceOS() {
    window.open("https://www.geeksforgeeks.org/operating-systems/", "_blank");
}

function viewTopicNotes(title) {
    const topic = document.getElementById("topicSelect").value;
    const items = typeof osData !== "undefined" ? osData[topic] : null;
    const item = items ? items.find((i) => i.title === title) || items[0] : null;

    const modal = document.getElementById("notesModal");
    const modalTitle = document.getElementById("notesModalTitle");
    const modalBody = document.getElementById("notesModalBody");

    if (item && modal) {
        modalTitle.textContent = item.title;
        modalBody.innerHTML = `
            <h4>📌 Core Principles:</h4>
            <ul>${item.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
            ${item.syntax ? `<h4>💻 Architecture / Representation:</h4><pre><code>${escapeHtml(item.syntax)}</code></pre>` : ""}
            ${item.example ? `<h4>📝 Code / Numerical Example:</h4><pre><code>${escapeHtml(item.example)}</code></pre>` : ""}
            <h4>❓ Interview Checklist:</h4>
            <ul>${item.interview.map((q) => `<li><strong>${q}</strong></li>`).join("")}</ul>
        `;
        modal.style.display = "flex";
    }
}

function takeQuiz(topic) {
    localStorage.setItem("selectedTopic", topic);
    localStorage.setItem("selectedCategory", "Operating Systems");
    window.location.href = "quiz.html";
}

function setupModal() {
    const modal = document.getElementById("notesModal");
    const closeBtn = document.getElementById("closeNotesModal");
    if (closeBtn && modal) {
        closeBtn.onclick = () => (modal.style.display = "none");
        window.addEventListener("click", (e) => {
            if (e.target === modal) modal.style.display = "none";
        });
    }
}

function escapeHtml(str) {
    if (!str) return "";
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
