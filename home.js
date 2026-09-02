import { initAuthGuard, showToast } from "./auth-guard.js";
import { db, doc, getDoc, setDoc, serverTimestamp } from "./firebase.js";

let currentUid = null;
let goals = [];

// Initialize Auth Guard
initAuthGuard({
    requireAuth: true,
    redirectIfAuth: false,
    onUserReady: async (user, profile) => {
        if (user) {
            currentUid = user.uid;
            await loadUserGoals(user.uid);
        }
    }
});

// ===============================
// DAILY QUOTES
// ===============================

const quotes = [
    "Success is the sum of small efforts, repeated every day.",
    "Dream big. Start small. Act now.",
    "Practice today, achieve tomorrow.",
    "Consistency beats talent when talent doesn't work hard.",
    "Believe in yourself and keep moving forward.",
    "Every expert was once a beginner.",
    "Small progress each day adds up to big success.",
    "Stay focused and never stop learning.",
    "Practice makes progress, not perfection.",
    "Every day is another opportunity to improve."
];

let currentQuoteIndex = 0;

function showQuote() {
    const quoteEl = document.getElementById("quote");
    if (quoteEl) {
        quoteEl.innerText = `"${quotes[currentQuoteIndex]}"`;
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
    }
}

showQuote();
setInterval(showQuote, 8000);

// ===============================
// DATE & DAY
// ===============================

const today = new Date();
const dateEl = document.getElementById("todayDate");
if (dateEl) {
    dateEl.innerText = today.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const dayEl = document.getElementById("todayDay");
if (dayEl) {
    dayEl.innerText = days[today.getDay()];
}

// ===============================
// PRACTICE TEST BUTTONS
// ===============================

const aptitudeBtn = document.getElementById("aptitudeBtn");
if (aptitudeBtn) {
    aptitudeBtn.onclick = () => window.location.href = "aptitude.html";
}

const codingBtn = document.getElementById("codingBtn");
if (codingBtn) {
    codingBtn.onclick = () => window.location.href = "coding.html";
}

const quizBtn = document.getElementById("quizBtn");
if (quizBtn) {
    quizBtn.onclick = () => window.location.href = "quiz.html";
}

// ===============================
// GOALS (FIRESTORE + LOCAL CACHE)
// ===============================

async function loadUserGoals(uid) {
    try {
        const goalDocRef = doc(db, "users", uid, "data", "goals");
        const snap = await getDoc(goalDocRef);
        if (snap.exists() && snap.data().items) {
            goals = snap.data().items;
        } else {
            goals = JSON.parse(localStorage.getItem(`goals_${uid}`)) || [
                { task: "Solve 2 DSA problems on LeetCode", completed: false },
                { task: "Revise SQL Joins & Subqueries", completed: false },
                { task: "Review OOPS Polymorphism concepts", completed: false }
            ];
        }
    } catch (e) {
        console.warn("Using local goals fallback:", e);
        goals = JSON.parse(localStorage.getItem(`goals_${uid}`)) || [];
    }
    displayGoals();
}

async function saveGoals() {
    if (currentUid) {
        localStorage.setItem(`goals_${currentUid}`, JSON.stringify(goals));
        try {
            const goalDocRef = doc(db, "users", currentUid, "data", "goals");
            await setDoc(goalDocRef, {
                items: goals,
                updatedAt: serverTimestamp()
            }, { merge: true });
        } catch (e) {
            console.warn("Could not sync goals to Firestore:", e);
        }
    }
}

function displayGoals() {
    const list = document.getElementById("goalList");
    if (!list) return;

    list.innerHTML = "";

    if (goals.length === 0) {
        list.innerHTML = `<li style="color: #94a3b8; font-size: 13px; text-align: center; padding: 10px;">No goals added yet. Add one above!</li>`;
        return;
    }

    goals.forEach((goal, index) => {
        const li = document.createElement("li");
        li.className = "goal-item";

        li.innerHTML = `
            <span class="goal-text ${goal.completed ? "completed" : ""}" data-index="${index}">
                ${goal.completed ? "✅" : "⬜"} ${goal.task}
            </span>
            <button class="delete-btn" data-index="${index}" title="Delete goal">
                🗑
            </button>
        `;

        li.querySelector(".goal-text").onclick = () => toggleGoal(index);
        li.querySelector(".delete-btn").onclick = () => deleteGoal(index);

        list.appendChild(li);
    });
}

function addGoal() {
    const input = document.getElementById("goalInput");
    const text = input.value.trim();

    if (text === "") return;

    goals.push({
        task: text,
        completed: false
    });

    input.value = "";
    displayGoals();
    saveGoals();
    showToast("Goal added!", "success");
}

function toggleGoal(index) {
    if (goals[index]) {
        goals[index].completed = !goals[index].completed;
        displayGoals();
        saveGoals();
    }
}

function deleteGoal(index) {
    if (goals[index]) {
        goals.splice(index, 1);
        displayGoals();
        saveGoals();
        showToast("Goal deleted.", "info");
    }
}

const addGoalBtn = document.getElementById("addGoalBtn");
if (addGoalBtn) {
    addGoalBtn.onclick = addGoal;
}

const goalInput = document.getElementById("goalInput");
if (goalInput) {
    goalInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            addGoal();
        }
    });
}