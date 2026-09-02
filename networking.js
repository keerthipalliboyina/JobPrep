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
window.practiceNetworking = practiceNetworking;
window.viewTopicNotes = viewTopicNotes;
window.takeQuiz = takeQuiz;

function loadTopic() {
    const topicSelect = document.getElementById("topicSelect");
    if (!topicSelect) return;
    const topic = topicSelect.value;
    const data = typeof networkingData !== "undefined" ? networkingData[topic] : null;
    const container = document.getElementById("topicContainer");
    if (!container) return;

    container.innerHTML = "";

    if (!data || data.length === 0) {
        container.innerHTML = `<div class="empty-state"><h2>No content available for ${topic} yet.</h2></div>`;
        return;
    }

    data.forEach((item) => {
        const interviewList = item.interview
            ? item.interview.map((q) => `<li><i class="fa-solid fa-circle-question"></i> ${q}</li>`).join("")
            : "";

        container.innerHTML += `
            <div class="topic-card">
                <div class="topic-card-header">
                    <h2><i class="fa-solid fa-network-wired"></i> ${item.title}</h2>
                </div>

                <div class="note-box">
                    <h3><i class="fa-solid fa-book-open"></i> Key Concepts & Revision Notes</h3>
                    <ul>
                        ${item.notes.map((note) => `<li>${note}</li>`).join("")}
                    </ul>
                </div>

                <div class="interview-box">
                    <h3><i class="fa-solid fa-comments"></i> Top Interview Questions</h3>
                    <ul>
                        ${interviewList}
                    </ul>
                </div>

                <div class="button-group">
                    <button class="btn btn-youtube" onclick="watchVideo('${item.youtube || item.title}')">
                        <i class="fa-brands fa-youtube"></i> Watch Tutorial
                    </button>
                    <button class="btn btn-practice" onclick="practiceNetworking()">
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

function practiceNetworking() {
    window.open("https://www.geeksforgeeks.org/computer-network-tutorials/", "_blank");
}

function viewTopicNotes(title) {
    const topic = document.getElementById("topicSelect").value;
    const items = typeof networkingData !== "undefined" ? networkingData[topic] : null;
    const item = items ? items.find((i) => i.title === title) || items[0] : null;

    const modal = document.getElementById("notesModal");
    const modalTitle = document.getElementById("notesModalTitle");
    const modalBody = document.getElementById("notesModalBody");

    if (item && modal) {
        modalTitle.textContent = item.title;
        modalBody.innerHTML = `
            <h4>📌 Core Concepts:</h4>
            <ul>${item.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
            <h4>❓ Interview Questions:</h4>
            <ul>${item.interview.map((q) => `<li><strong>${q}</strong></li>`).join("")}</ul>
        `;
        modal.style.display = "flex";
    }
}

function takeQuiz(topic) {
    localStorage.setItem("selectedTopic", topic);
    localStorage.setItem("selectedCategory", "Computer Networks");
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