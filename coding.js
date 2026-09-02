import { initAuthGuard, getUserProgress, saveUserProgress, toggleUserFavorite, getUserFavorites, getUserNotes, saveUserNote, showToast } from "./auth-guard.js";

let currentUid = null;
let currentTopic = "Arrays & Hashing";
let completedIndices = [];
let userFavorites = [];
let userNotesMap = {};
let activeNoteProblem = "";

// Initialize Auth Guard
initAuthGuard({
    requireAuth: true,
    redirectIfAuth: false,
    onUserReady: async (user, profile) => {
        if (user) {
            currentUid = user.uid;
            await loadUserData(user.uid);
            loadTopic();
        }
    }
});

async function loadUserData(uid) {
    try {
        const prog = await getUserProgress(uid, "coding");
        if (prog && prog[currentTopic]) {
            completedIndices = prog[currentTopic];
        } else {
            completedIndices = JSON.parse(localStorage.getItem(`coding_${currentTopic}`)) || [];
        }

        userFavorites = await getUserFavorites(uid);
        userNotesMap = await getUserNotes(uid);
    } catch (e) {
        console.warn("Using local fallback for user coding data:", e);
    }
}

window.onload = function () {
    loadTopic();
    setupModals();
};

window.loadTopic = loadTopic;
window.applyFilters = applyFilters;
window.toggleComplete = toggleComplete;
window.toggleFavorite = toggleFavorite;
window.openNotes = openNotes;
window.viewProblemDetails = viewProblemDetails;

export async function loadTopic() {
    const topicSelect = document.getElementById("topicSelect");
    if (!topicSelect) return;
    currentTopic = topicSelect.value;

    const progressTitle = document.getElementById("topicProgressTitle");
    if (progressTitle) progressTitle.textContent = currentTopic;

    if (currentUid) {
        const prog = await getUserProgress(currentUid, "coding");
        completedIndices = (prog && prog[currentTopic]) ? prog[currentTopic] : (JSON.parse(localStorage.getItem(`coding_${currentTopic}`)) || []);
    } else {
        completedIndices = JSON.parse(localStorage.getItem(`coding_${currentTopic}`)) || [];
    }

    applyFilters();
}

export function applyFilters() {
    const problems = typeof codingData !== "undefined" ? codingData[currentTopic] : [];
    const container = document.getElementById("problemContainer");
    if (!container) return;

    container.innerHTML = "";

    const searchKeyword = document.getElementById("searchProblem").value.toLowerCase().trim();
    const diffFilter = document.getElementById("difficultyFilter").value;
    const statusFilter = document.getElementById("statusFilter").value;
    const companyFilter = document.getElementById("companyFilter").value;

    if (!problems || problems.length === 0) {
        container.innerHTML = `<div class="empty-state"><h2>No problems found in ${currentTopic}.</h2></div>`;
        updateProgress(0, 0);
        return;
    }

    let filteredCount = 0;

    problems.forEach((problem, index) => {
        const isChecked = completedIndices.includes(index);
        const isFav = userFavorites.some((f) => f.title === problem.title);

        // Search Filter
        const titleMatch = problem.title.toLowerCase().includes(searchKeyword);
        const companyMatch = problem.companies && problem.companies.some((c) => c.toLowerCase().includes(searchKeyword));
        if (searchKeyword && !titleMatch && !companyMatch) return;

        // Difficulty Filter
        if (diffFilter !== "All" && problem.difficulty !== diffFilter) return;

        // Status Filter
        if (statusFilter === "Completed" && !isChecked) return;
        if (statusFilter === "Incomplete" && isChecked) return;
        if (statusFilter === "Favorites" && !isFav) return;

        // Company Filter
        if (companyFilter !== "All") {
            if (!problem.companies || !problem.companies.includes(companyFilter)) return;
        }

        filteredCount++;

        let difficultyClass = "easy";
        if (problem.difficulty === "Medium") difficultyClass = "medium";
        if (problem.difficulty === "Hard") difficultyClass = "hard";

        const companiesHTML = problem.companies
            ? problem.companies.map((c) => `<span class="badge company-badge">${c}</span>`).join("")
            : "";

        const hasNote = userNotesMap && userNotesMap[problem.title.replace(/[^a-zA-Z0-9_-]/g, "_")];

        container.innerHTML += `
            <div class="problem-card ${isChecked ? "is-completed" : ""}" data-index="${index}">
                <div class="problem-main">
                    <div class="problem-title-row">
                        <label class="custom-checkbox">
                            <input
                                type="checkbox"
                                ${isChecked ? "checked" : ""}
                                onchange="toggleComplete(${index})">
                            <span class="checkmark"></span>
                        </label>
                        <h3 class="problem-title" onclick="viewProblemDetails('${escapeHtml(problem.title)}')">${problem.title}</h3>
                    </div>

                    <div class="problem-badges">
                        <span class="badge ${difficultyClass}">${problem.difficulty}</span>
                        ${companiesHTML}
                    </div>
                </div>

                <div class="problem-actions">
                    <button
                        class="action-btn solve-btn"
                        onclick="window.open('${problem.leetcode}', '_blank')"
                        title="Solve on LeetCode">
                        <i class="fa-solid fa-arrow-up-right-from-square"></i> Solve
                    </button>

                    <button
                        class="action-btn details-btn"
                        onclick="viewProblemDetails('${escapeHtml(problem.title)}')"
                        title="View Solution Approach">
                        <i class="fa-solid fa-lightbulb"></i> Approach
                    </button>

                    <button
                        class="action-btn note-btn ${hasNote ? "has-note" : ""}"
                        onclick="openNotes('${escapeHtml(problem.title)}')"
                        title="Personal Notes">
                        <i class="fa-solid fa-pen-to-square"></i> ${hasNote ? "Notes (Saved)" : "Notes"}
                    </button>

                    <button
                        class="action-btn star-btn ${isFav ? "favorited" : ""}"
                        onclick="toggleFavorite('${escapeHtml(problem.title)}')"
                        title="Favorite">
                        <i class="fa-${isFav ? "solid" : "regular"} fa-star"></i>
                    </button>
                </div>
            </div>
        `;
    });

    if (filteredCount === 0) {
        container.innerHTML = `<div class="empty-state"><p>No problems match your selected filters.</p></div>`;
    }

    updateProgress(completedIndices.length, problems.length);
}

export async function toggleComplete(index) {
    if (completedIndices.includes(index)) {
        completedIndices = completedIndices.filter((i) => i !== index);
    } else {
        completedIndices.push(index);
    }

    localStorage.setItem(`coding_${currentTopic}`, JSON.stringify(completedIndices));

    if (currentUid) {
        const fullProg = (await getUserProgress(currentUid, "coding")) || {};
        fullProg[currentTopic] = completedIndices;
        await saveUserProgress(currentUid, "coding", fullProg);
    }

    applyFilters();
}

export async function toggleFavorite(title) {
    const problems = codingData[currentTopic] || [];
    const prob = problems.find((p) => p.title === title) || { title: title };

    const item = {
        title: title,
        category: "Coding",
        topic: currentTopic,
        difficulty: prob.difficulty || "Medium",
        leetcode: prob.leetcode || ""
    };

    const isFav = await toggleUserFavorite(currentUid, item);
    userFavorites = await getUserFavorites(currentUid);
    applyFilters();

    showToast(isFav ? "⭐ Added to Favorites!" : "Removed from Favorites.", isFav ? "success" : "info");
}

export function openNotes(title) {
    activeNoteProblem = title;
    const cleanId = title.replace(/[^a-zA-Z0-9_-]/g, "_");
    const existing = userNotesMap[cleanId] ? userNotesMap[cleanId].content : (localStorage.getItem(title + "_notes") || "");

    const notesModal = document.getElementById("notesModal");
    const nameEl = document.getElementById("notesProblemName");
    const textarea = document.getElementById("notesTextarea");

    if (notesModal && nameEl && textarea) {
        nameEl.textContent = "Problem: " + title;
        textarea.value = existing;
        notesModal.style.display = "flex";
    }
}

async function saveCurrentNote() {
    if (!activeNoteProblem) return;
    const textarea = document.getElementById("notesTextarea");
    const text = textarea ? textarea.value.trim() : "";
    const cleanId = activeNoteProblem.replace(/[^a-zA-Z0-9_-]/g, "_");

    await saveUserNote(currentUid, cleanId, {
        problem: activeNoteProblem,
        category: "Coding",
        topic: currentTopic,
        content: text
    });

    userNotesMap[cleanId] = { content: text };
    document.getElementById("notesModal").style.display = "none";
    applyFilters();
    showToast("📝 Note saved successfully!", "success");
}

export function viewProblemDetails(title) {
    const problems = codingData[currentTopic] || [];
    const prob = problems.find((p) => p.title === title);
    if (!prob) return;

    const modal = document.getElementById("problemModal");
    const modalTitle = document.getElementById("modalProblemTitle");
    const modalBody = document.getElementById("modalProblemBody");

    if (modal && modalTitle && modalBody) {
        modalTitle.textContent = prob.title;

        modalBody.innerHTML = `
            <div class="problem-meta-row">
                <span class="badge ${prob.difficulty.toLowerCase()}">${prob.difficulty}</span>
                <span class="meta-topic"><i class="fa-solid fa-folder"></i> ${currentTopic}</span>
                ${prob.companies ? prob.companies.map((c) => `<span class="badge company-badge">${c}</span>`).join("") : ""}
            </div>

            <div class="modal-section">
                <h4><i class="fa-solid fa-lightbulb"></i> Recommended Algorithmic Strategy</h4>
                <p>To solve <strong>${prob.title}</strong>, look for patterns relevant to <em>${currentTopic}</em>. Consider edge cases such as empty inputs, single element arrays, and duplicate values.</p>
            </div>

            <div class="modal-section">
                <h4><i class="fa-solid fa-clock"></i> Optimal Complexity</h4>
                <p><strong>Time Complexity:</strong> Typically O(N) or O(N log N) using optimal ${currentTopic} techniques.</p>
                <p><strong>Space Complexity:</strong> O(1) in-place or O(N) auxiliary data structure.</p>
            </div>

            <div class="modal-action-bar">
                <a href="${prob.leetcode}" target="_blank" class="btn btn-leetcode">
                    <i class="fa-solid fa-code"></i> Open and Solve on LeetCode
                </a>
            </div>
        `;

        modal.style.display = "flex";
    }
}

function updateProgress(completed, total) {
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
    const bar = document.getElementById("progressBar");
    const text = document.getElementById("progressText");

    if (bar) bar.style.width = `${percent}%`;
    if (text) text.textContent = `${completed} / ${total} Solved (${percent}%)`;
}

function setupModals() {
    const problemModal = document.getElementById("problemModal");
    const closeProblem = document.getElementById("closeProblemModal");
    if (closeProblem && problemModal) {
        closeProblem.onclick = () => (problemModal.style.display = "none");
    }

    const notesModal = document.getElementById("notesModal");
    const closeNotes = document.getElementById("closeNotesModal");
    const saveNotesBtn = document.getElementById("saveNotesBtn");

    if (closeNotes && notesModal) {
        closeNotes.onclick = () => (notesModal.style.display = "none");
    }

    if (saveNotesBtn) {
        saveNotesBtn.onclick = saveCurrentNote;
    }

    window.addEventListener("click", (e) => {
        if (e.target === problemModal) problemModal.style.display = "none";
        if (e.target === notesModal) notesModal.style.display = "none";
    });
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