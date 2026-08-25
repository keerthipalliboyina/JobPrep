// ===============================
// CHECK LOGIN
// ===============================

if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
}

// ===============================
// USER DETAILS
// ===============================

const user = JSON.parse(localStorage.getItem("user"));

if (user) {
    document.getElementById("welcome").innerText = user.name;
    document.getElementById("username").innerText = user.name;
}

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

let currentQuote = 0;

function showQuote() {

    document.getElementById("quote").innerText = quotes[currentQuote];

    currentQuote++;

    if (currentQuote >= quotes.length) {

        currentQuote = 0;

    }

}

showQuote();

setInterval(showQuote, 8000);

// ===============================
// PROFILE DROPDOWN
// ===============================

const profileBtn = document.getElementById("profileBtn");

const dropdown = document.getElementById("dropdown");

profileBtn.addEventListener("click", function (e) {

    e.stopPropagation();

    dropdown.style.display =
        dropdown.style.display === "block"
            ? "none"
            : "block";

});

document.addEventListener("click", function () {

    dropdown.style.display = "none";

});

// ===============================
// LOGOUT
// ===============================

function logout() {

    if (confirm("Do you want to logout?")) {

        localStorage.removeItem("isLoggedIn");

        window.location.href = "login.html";

    }

}

// ===============================
// PRACTICE TEST BUTTONS
// ===============================

// IMPORTANT:
// Give IDs to ONLY the Practice Test buttons in home.html

/*
<button id="aptitudeBtn">Aptitude Test</button>
<button id="codingBtn">Coding Test</button>
<button id="quizBtn">Technical Quiz</button>
*/

const aptitudeBtn = document.getElementById("aptitudeBtn");

if (aptitudeBtn) {

    aptitudeBtn.onclick = function () {

        alert("Aptitude Test will be available soon!");

    };

}

const codingBtn = document.getElementById("codingBtn");

if (codingBtn) {

    codingBtn.onclick = function () {

        alert("Coding Test will be available soon!");

    };

}

const quizBtn = document.getElementById("quizBtn");

if (quizBtn) {

    quizBtn.onclick = function () {

        alert("Technical Quiz will be available soon!");

    };

}

// ===============================
// DATE & DAY
// ===============================

const today = new Date();

document.getElementById("todayDate").innerText =
    today.toLocaleDateString("en-IN");

const days = [

    "Sunday",

    "Monday",

    "Tuesday",

    "Wednesday",

    "Thursday",

    "Friday",

    "Saturday"

];

document.getElementById("todayDay").innerText =
    days[today.getDay()];

// ===============================
// GOALS
// ===============================

let goals = JSON.parse(localStorage.getItem("goals")) || [];

displayGoals();

function addGoal() {

    const input = document.getElementById("goalInput");

    const text = input.value.trim();

    if (text === "") {

        return;

    }

    goals.push({

        task: text,

        completed: false

    });

    localStorage.setItem("goals", JSON.stringify(goals));

    input.value = "";

    displayGoals();

}

function displayGoals() {

    const list = document.getElementById("goalList");

    list.innerHTML = "";

    goals.forEach((goal, index) => {

        const li = document.createElement("li");

        li.className = "goal-item";

        li.innerHTML = `

        <span class="${goal.completed ? "completed" : ""}"

        onclick="toggleGoal(${index})">

        ${goal.completed ? "✅" : "⬜"}

        ${goal.task}

        </span>

        <button class="delete-btn"

        onclick="deleteGoal(${index})">

        🗑

        </button>

        `;

        list.appendChild(li);

    });

}

function toggleGoal(index) {

    goals[index].completed = !goals[index].completed;

    localStorage.setItem("goals", JSON.stringify(goals));

    displayGoals();

}

function deleteGoal(index) {

    goals.splice(index, 1);

    localStorage.setItem("goals", JSON.stringify(goals));

    displayGoals();

}