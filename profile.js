import {
    initAuthGuard,
    fetchUserProfile,
    updateUserProfile,
    getUserProgress,
    getUserFavorites,
    getUserNotes,
    deleteUserNote,
    getQuizResults,
    showToast
} from "./auth-guard.js";

let currentUid = null;

// Initialize Auth Guard
initAuthGuard({
    requireAuth: true,
    redirectIfAuth: false,
    onUserReady: async (user, profile) => {
        if (user) {
            currentUid = user.uid;
            loadProfileUI(user, profile);
            await loadProfileAnalytics(user.uid);
        }
    }
});

function loadProfileUI(user, profile) {
    const name = profile.name || user.displayName || "Student";
    const email = user.email || "";

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const collegeInput = document.getElementById("college");
    const branchInput = document.getElementById("branch");
    const yearInput = document.getElementById("year");
    const cgpaInput = document.getElementById("cgpa");
    const companyInput = document.getElementById("company");
    const roleInput = document.getElementById("role");
    const skillsInput = document.getElementById("skills");

    if (nameInput) nameInput.value = name;
    if (emailInput) emailInput.value = email;
    if (collegeInput) collegeInput.value = profile.college || "";
    if (branchInput) branchInput.value = profile.branch || "";
    if (yearInput) yearInput.value = profile.year || "";
    if (cgpaInput) cgpaInput.value = profile.cgpa || "";
    if (companyInput) companyInput.value = profile.company || "";
    if (roleInput) roleInput.value = profile.role || "";
    if (skillsInput) skillsInput.value = profile.skills || "";

    const nameDisplay = document.getElementById("userNameDisplay");
    const emailDisplay = document.getElementById("userEmailDisplay");
    const targetGoalPill = document.getElementById("targetGoalPill");

    if (nameDisplay) nameDisplay.textContent = name;
    if (emailDisplay) emailDisplay.textContent = email;
    if (targetGoalPill) {
        const goalText = profile.role ? `Aspiring ${profile.role} at ${profile.company || "Dream Company"}` : "Aspiring Software Engineer";
        targetGoalPill.innerHTML = `<i class="fa-solid fa-bullseye"></i> ${goalText}`;
    }
}

async function saveProfile() {
    if (!currentUid) return;

    const saveBtn = document.getElementById("saveProfileBtn");
    if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Saving...`;
    }

    const updatedData = {
        name: document.getElementById("name").value.trim(),
        college: document.getElementById("college").value.trim(),
        branch: document.getElementById("branch").value.trim(),
        year: document.getElementById("year").value.trim(),
        cgpa: document.getElementById("cgpa").value.trim(),
        company: document.getElementById("company").value.trim(),
        role: document.getElementById("role").value.trim(),
        skills: document.getElementById("skills").value.trim()
    };

    try {
        await updateUserProfile(currentUid, updatedData);
        showToast("Profile details updated successfully!", "success");

        const nameDisplay = document.getElementById("userNameDisplay");
        if (nameDisplay) nameDisplay.textContent = updatedData.name || "Student";

        const usernameHeader = document.getElementById("username");
        if (usernameHeader) usernameHeader.textContent = updatedData.name || "Student";

        const targetGoalPill = document.getElementById("targetGoalPill");
        if (targetGoalPill) {
            const goalText = updatedData.role ? `Aspiring ${updatedData.role} at ${updatedData.company || "Dream Company"}` : "Aspiring Software Engineer";
            targetGoalPill.innerHTML = `<i class="fa-solid fa-bullseye"></i> ${goalText}`;
        }
    } catch (e) {
        console.error("Save profile error:", e);
        showToast("Failed to save profile. Please check connection.", "error");
    } finally {
        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Save Profile Details`;
        }
    }
}

async function loadProfileAnalytics(uid) {
    // 1. Total Coding Solved
    let totalSolved = 0;
    try {
        const prog = await getUserProgress(uid, "coding");
        if (prog) {
            Object.keys(prog).forEach((topic) => {
                if (Array.isArray(prog[topic])) {
                    totalSolved += prog[topic].length;
                }
            });
        }
    } catch (e) {
        console.warn("Could not calculate solved coding problems:", e);
    }
    const statCoding = document.getElementById("statCodingSolved");
    if (statCoding) statCoding.textContent = `${totalSolved} Solved`;

    // 2. Quizzes Attempted & Average Score
    const quizResults = await getQuizResults(uid);
    const statQuizzes = document.getElementById("statQuizzesAttempted");
    const statAvg = document.getElementById("statAvgScore");
    if (statQuizzes) statQuizzes.textContent = `${quizResults.length} Tests`;

    if (quizResults.length > 0) {
        const totalPct = quizResults.reduce((acc, q) => acc + (q.percentage || 0), 0);
        const avg = Math.round(totalPct / quizResults.length);
        if (statAvg) statAvg.textContent = `Avg Score: ${avg}%`;
    } else {
        if (statAvg) statAvg.textContent = `Avg Score: N/A`;
    }

    // 3. Favorites
    const favorites = await getUserFavorites(uid);
    const statFav = document.getElementById("statFavoritesCount");
    const favCountBadge = document.getElementById("favListCount");
    if (statFav) statFav.textContent = `${favorites.length} Items`;
    if (favCountBadge) favCountBadge.textContent = `${favorites.length} Items`;
    renderFavorites(favorites);

    // 4. Notes
    const notesMap = await getUserNotes(uid);
    const noteKeys = Object.keys(notesMap);
    const statNotes = document.getElementById("statNotesCount");
    const notesCountBadge = document.getElementById("notesListCount");
    if (statNotes) statNotes.textContent = `${noteKeys.length} Notes`;
    if (notesCountBadge) notesCountBadge.textContent = `${noteKeys.length} Notes`;
    renderNotes(notesMap);

    // 5. Quiz History
    renderQuizHistory(quizResults);
}

function renderFavorites(favorites) {
    const list = document.getElementById("favoritesList");
    if (!list) return;

    if (!favorites || favorites.length === 0) {
        list.innerHTML = `<p class="empty-hint">No favorite problems bookmarked yet. Star problems in the Coding section!</p>`;
        return;
    }

    list.innerHTML = "";
    favorites.forEach((fav) => {
        const div = document.createElement("div");
        div.className = "notebook-item";
        div.innerHTML = `
            <div class="item-info">
                <span class="badge ${fav.difficulty ? fav.difficulty.toLowerCase() : "medium"}">${fav.difficulty || "Coding"}</span>
                <h4>${fav.title}</h4>
                <p class="item-meta">${fav.category || "DSA"} • ${fav.topic || ""}</p>
            </div>
            <div class="item-action">
                <button class="btn-item-link" onclick="openProblemFromProfile('${fav.leetcode || "coding.html"}')">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Solve
                </button>
            </div>
        `;
        list.appendChild(div);
    });
}

function renderNotes(notesMap) {
    const list = document.getElementById("notesList");
    if (!list) return;

    const keys = Object.keys(notesMap);
    if (keys.length === 0) {
        list.innerHTML = `<p class="empty-hint">No notes saved yet. Add notes to coding problems or topics!</p>`;
        return;
    }

    list.innerHTML = "";
    keys.forEach((key) => {
        const note = notesMap[key];
        const div = document.createElement("div");
        div.className = "notebook-item note-card-item";
        div.innerHTML = `
            <div class="item-info">
                <h4><i class="fa-solid fa-pen-nib" style="color: #2563eb;"></i> ${note.problem || key}</h4>
                <p class="note-text">${escapeHtml(note.content || "")}</p>
                <span class="item-meta">${note.topic || "General"}</span>
            </div>
            <div class="item-action">
                <button class="btn-delete-note" title="Delete Note" data-id="${key}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        div.querySelector(".btn-delete-note").onclick = async () => {
            if (confirm(`Delete note for ${note.problem || key}?`)) {
                await deleteUserNote(currentUid, key);
                delete notesMap[key];
                renderNotes(notesMap);
                const statNotes = document.getElementById("statNotesCount");
                const notesCountBadge = document.getElementById("notesListCount");
                const count = Object.keys(notesMap).length;
                if (statNotes) statNotes.textContent = `${count} Notes`;
                if (notesCountBadge) notesCountBadge.textContent = `${count} Notes`;
                showToast("Note deleted.", "info");
            }
        };

        list.appendChild(div);
    });
}

function renderQuizHistory(history) {
    const list = document.getElementById("quizHistoryList");
    if (!list) return;

    if (!history || history.length === 0) {
        list.innerHTML = `<p class="empty-hint">No quizzes attempted yet. Take a quiz to test your preparation!</p>`;
        return;
    }

    list.innerHTML = "";
    history.slice(0, 10).forEach((h) => {
        const div = document.createElement("div");
        div.className = "notebook-item";
        div.innerHTML = `
            <div class="item-info">
                <h4>${h.topic}</h4>
                <p class="item-meta">Score: <strong>${h.score}/${h.totalQuestions}</strong> (${h.percentage}%) • ${h.date || "Recent"}</p>
            </div>
            <div class="item-action">
                <span class="badge ${h.percentage >= 70 ? "easy" : h.percentage >= 40 ? "medium" : "hard"}">
                    ${h.percentage}%
                </span>
            </div>
        `;
        list.appendChild(div);
    });
}

window.openProblemFromProfile = function (url) {
    if (url && url.startsWith("http")) {
        window.open(url, "_blank");
    } else {
        window.location.href = "coding.html";
    }
};

const saveProfileBtn = document.getElementById("saveProfileBtn");
if (saveProfileBtn) {
    saveProfileBtn.onclick = saveProfile;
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