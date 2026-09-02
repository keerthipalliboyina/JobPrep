import { initAuthGuard } from "./auth-guard.js";

// Initialize Auth Guard
initAuthGuard({
    requireAuth: true,
    redirectIfAuth: false
});

let currentCategory = "Quantitative Aptitude";

window.onload = function () {
    loadCategory("Quantitative Aptitude");
    setupModal();
};

window.loadCategory = loadCategory;
window.searchTopic = searchTopic;
window.watchVideo = watchVideo;
window.viewNotes = viewNotes;
window.practiceQuestions = practiceQuestions;
window.takeQuiz = takeQuiz;

function loadCategory(category) {
    currentCategory = category;
    const container = document.getElementById("topicContainer");
    if (!container) return;

    // Update active tab styling
    document.querySelectorAll(".cat-btn").forEach((btn) => {
        if (btn.innerText.includes(category)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    container.innerHTML = "";
    const topics = typeof aptitudeData !== "undefined" ? aptitudeData[category] : null;

    if (!topics || topics.length === 0) {
        container.innerHTML = `<div class="empty-state"><h2>No topics found for ${category}.</h2></div>`;
        return;
    }

    topics.forEach((topic) => {
        let formulasHTML = "";
        if (topic.formulas && topic.formulas.length > 0) {
            formulasHTML = `
                <div class="formula-box">
                    <h3><i class="fa-solid fa-square-root-variable"></i> Key Formulas & Equations</h3>
                    <ul>
                        ${topic.formulas.map((f) => `<li>${f}</li>`).join("")}
                    </ul>
                </div>
            `;
        }

        let tricksHTML = "";
        if (topic.tricks && topic.tricks.length > 0) {
            tricksHTML = `
                <div class="trick-box">
                    <h3><i class="fa-solid fa-bolt"></i> Shortcut Tricks & Patterns</h3>
                    <ul>
                        ${topic.tricks.map((t) => `<li>${t}</li>`).join("")}
                    </ul>
                </div>
            `;
        }

        let tipsHTML = "";
        if (topic.tips && topic.tips.length > 0) {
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
        if (topic.practice && topic.practice.length > 0) {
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
                <h2><i class="fa-solid fa-book"></i> ${topic.title}</h2>
            </div>

            ${formulasHTML}
            ${tricksHTML}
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

function practiceQuestions(topic) {
    window.open("https://www.indiabix.com/aptitude/questions-and-answers/", "_blank");
}

function viewNotes(topicTitle) {
    const topics = typeof aptitudeData !== "undefined" ? aptitudeData[currentCategory] : null;
    const topic = topics ? topics.find((t) => t.title === topicTitle) || topics[0] : null;

    const modal = document.getElementById("notesModal");
    const modalTitle = document.getElementById("notesModalTitle");
    const modalBody = document.getElementById("notesModalBody");

    if (topic && modal) {
        modalTitle.textContent = topic.title;
        let content = `<h4>📖 Overview:</h4><p>Master placement concepts for <strong>${topic.title}</strong>.</p>`;
        if (topic.formulas) {
            content += `<h4>📐 Formulas:</h4><ul>${topic.formulas.map((f) => `<li>${f}</li>`).join("")}</ul>`;
        }
        if (topic.tricks) {
            content += `<h4>⚡ Shortcuts:</h4><ul>${topic.tricks.map((t) => `<li>${t}</li>`).join("")}</ul>`;
        }
        if (topic.tips) {
            content += `<h4>💡 Strategy:</h4><ul>${topic.tips.map((t) => `<li>${t}</li>`).join("")}</ul>`;
        }
        modalBody.innerHTML = content;
        modal.style.display = "flex";
    }
}

function takeQuiz(topic) {
    localStorage.setItem("selectedTopic", topic);
    localStorage.setItem("selectedCategory", "Aptitude");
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