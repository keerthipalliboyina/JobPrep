import { initAuthGuard } from "./auth-guard.js";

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
window.practiceOOPS = practiceOOPS;
window.viewTopicNotes = viewTopicNotes;
window.takeQuiz = takeQuiz;

function loadTopic() {
    const topicSelect = document.getElementById("topicSelect");
    if (!topicSelect) return;
    const topic = topicSelect.value;
    const data = typeof oopsData !== "undefined" ? oopsData[topic] : null;
    const container = document.getElementById("topicContainer");
    if (!container) return;

    container.innerHTML = "";

    if (!data || data.length === 0) {
        container.innerHTML = `<div class="empty-state"><h2>No content available for ${topic} yet.</h2></div>`;
        return;
    }

    data.forEach((item) => {
        const practiceList = item.practice
            ? item.practice.map((link) => `<li><i class="fa-solid fa-arrow-up-right-from-square"></i> ${link}</li>`).join("")
            : "";

        const interviewList = item.interview
            ? item.interview.map((q) => `<li><i class="fa-solid fa-circle-question"></i> ${q}</li>`).join("")
            : "";

        const codeBlock = item.code ? `
            <div class="code-box">
                <h3><i class="fa-solid fa-code"></i> Java Implementation</h3>
                <pre><code>${escapeHtml(item.code)}</code></pre>
            </div>
        ` : "";

        container.innerHTML += `
            <div class="topic-card">
                <div class="topic-card-header">
                    <h2><i class="fa-solid fa-mug-hot"></i> ${item.title}</h2>
                </div>

                <div class="note-box">
                    <h3><i class="fa-solid fa-book-open"></i> Key Concepts & Principles</h3>
                    <ul>
                        ${item.notes.map((note) => `<li>${note}</li>`).join("")}
                    </ul>
                </div>

                ${codeBlock}

                <div class="interview-box">
                    <h3><i class="fa-solid fa-comments"></i> Top Interview Questions</h3>
                    <ul>
                        ${interviewList}
                    </ul>
                </div>

                <div class="practice-box">
                    <h3><i class="fa-solid fa-laptop-code"></i> Recommended Practice</h3>
                    <ul>
                        ${practiceList}
                    </ul>
                </div>

                <div class="button-group">
                    <button class="btn btn-youtube" onclick="watchVideo('${item.youtube || item.title}')">
                        <i class="fa-brands fa-youtube"></i> Watch Tutorial
                    </button>
                    <button class="btn btn-practice" onclick="practiceOOPS()">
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

function watchVideo(video) {
    window.open("https://www.youtube.com/results?search_query=" + encodeURIComponent(video), "_blank");
}

function practiceOOPS() {
    window.open("https://www.hackerrank.com/domains/java", "_blank");
}

function viewTopicNotes(title) {
    const topic = document.getElementById("topicSelect").value;
    const items = typeof oopsData !== "undefined" ? oopsData[topic] : null;
    const item = items ? items.find((i) => i.title === title) || items[0] : null;

    const modal = document.getElementById("notesModal");
    const modalTitle = document.getElementById("notesModalTitle");
    const modalBody = document.getElementById("notesModalBody");

    if (item && modal) {
        modalTitle.textContent = item.title;
        modalBody.innerHTML = `
            <h4>📌 Core Concepts:</h4>
            <ul>${item.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
            ${item.code ? `<h4>💻 Java Code Example:</h4><pre><code>${escapeHtml(item.code)}</code></pre>` : ""}
            <h4>❓ Interview Checklist:</h4>
            <ul>${item.interview.map((q) => `<li><strong>${q}</strong></li>`).join("")}</ul>
        `;
        modal.style.display = "flex";
    }
}

function takeQuiz(topic) {
    localStorage.setItem("selectedTopic", topic);
    localStorage.setItem("selectedCategory", "OOPS");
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