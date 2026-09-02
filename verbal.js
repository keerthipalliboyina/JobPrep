import { initAuthGuard } from "./auth-guard.js";

// Initialize Auth Guard
initAuthGuard({
    requireAuth: true,
    redirectIfAuth: false
});

window.onload = function () {
    loadVerbal();
    setupModal();
};

window.searchTopic = searchTopic;
window.watchVideo = watchVideo;
window.viewNotes = viewNotes;
window.practiceQuestions = practiceQuestions;
window.takeQuiz = takeQuiz;

function loadVerbal() {
    const container = document.getElementById("topicContainer");
    if (!container) return;
    container.innerHTML = "";

    const topics = typeof aptitudeData !== "undefined" ? aptitudeData["Verbal Ability"] : null;
    if (!topics || topics.length === 0) {
        container.innerHTML = `<div class="empty-state"><h2>No topics found.</h2></div>`;
        return;
    }

    topics.forEach((topic) => {
        let tipsHTML = "";
        if (topic.tips) {
            tipsHTML = `
                <div class="tip-box">
                    <h3><i class="fa-solid fa-lightbulb"></i> Tips & Strategies</h3>
                    <ul>
                        ${topic.tips.map((t) => `<li>${t}</li>`).join("")}
                    </ul>
                </div>
            `;
        }

        let practiceHTML = "";
        if (topic.practice) {
            practiceHTML = `
                <div class="practice-box">
                    <h3><i class="fa-solid fa-pencil"></i> Practice Links</h3>
                    <ul>
                        ${topic.practice.map((p) => `<li><i class="fa-solid fa-arrow-up-right-from-square"></i> ${p}</li>`).join("")}
                    </ul>
                </div>
            `;
        }

        const card = document.createElement("div");
        card.className = "topic-card";
        card.innerHTML = `
            <div class="topic-card-header">
                <h2><i class="fa-solid fa-book-open"></i> ${topic.title}</h2>
            </div>
            ${tipsHTML}
            ${practiceHTML}
            <div class="button-group">
                <button class="btn btn-youtube" onclick="watchVideo('${topic.youtube || topic.title}')">
                    <i class="fa-brands fa-youtube"></i> Watch Tutorial
                </button>
                <button class="btn btn-notes" onclick="viewNotes('${escapeHtml(topic.title)}')">
                    <i class="fa-solid fa-file-lines"></i> Quick Notes
                </button>
                <button class="btn btn-practice" onclick="practiceQuestions('${escapeHtml(topic.title)}')">
                    <i class="fa-solid fa-laptop-code"></i> Practice
                </button>
                <button class="btn btn-quiz" onclick="takeQuiz('${escapeHtml(topic.title)}')">
                    <i class="fa-solid fa-vial"></i> Take Quiz
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

function searchTopic() {
    const keyword = document.getElementById("searchTopic").value.toLowerCase();
    document.querySelectorAll(".topic-card").forEach((card) => {
        const text = card.innerText.toLowerCase();
        card.style.display = text.includes(keyword) ? "block" : "none";
    });
}

function watchVideo(videoName) {
    const query = encodeURIComponent(videoName);
    window.open("https://www.youtube.com/results?search_query=" + query, "_blank");
}

function practiceQuestions() {
    window.open("https://www.indiabix.com/verbal-ability/questions-and-answers/", "_blank");
}

function viewNotes(topicTitle) {
    const topics = typeof aptitudeData !== "undefined" ? aptitudeData["Verbal Ability"] : null;
    const topic = topics ? topics.find((t) => t.title === topicTitle) : null;
    const modal = document.getElementById("notesModal");
    const modalTitle = document.getElementById("notesModalTitle");
    const modalBody = document.getElementById("notesModalBody");

    if (topic && modal) {
        modalTitle.textContent = topic.title;
        let content = `<h4>📖 Strategies & Tips:</h4><ul>${topic.tips.map((t) => `<li>${t}</li>`).join("")}</ul>`;
        modalBody.innerHTML = content;
        modal.style.display = "flex";
    }
}

function takeQuiz(topic) {
    localStorage.setItem("selectedTopic", topic);
    localStorage.setItem("selectedCategory", "Verbal");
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
