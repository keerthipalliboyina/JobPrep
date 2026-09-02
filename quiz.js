import { initAuthGuard, saveQuizResult, showToast } from "./auth-guard.js";

let currentUid = null;
let currentCategory = "Quantitative Aptitude";
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = "";
let answered = false;
let timerInterval = null;
let timeLeft = 45;

// Initialize Auth Guard
initAuthGuard({
    requireAuth: true,
    redirectIfAuth: false,
    onUserReady: (user) => {
        if (user) {
            currentUid = user.uid;
        }
    }
});

window.onload = function () {
    const passedCategory = localStorage.getItem("selectedCategory");
    const passedTopic = localStorage.getItem("selectedTopic");

    const select = document.getElementById("quizTopicSelect");
    if (select) {
        if (passedCategory && quizData[passedCategory]) {
            currentCategory = passedCategory;
            select.value = passedCategory;
        } else if (passedTopic && quizData[passedTopic]) {
            currentCategory = passedTopic;
            select.value = passedTopic;
        } else {
            currentCategory = select.value;
        }

        select.addEventListener("change", () => {
            currentCategory = select.value;
        });
    }

    const startBtn = document.getElementById("startQuizBtn");
    if (startBtn) {
        startBtn.onclick = startQuiz;
    }

    const submitBtn = document.getElementById("submitAnswerBtn");
    if (submitBtn) {
        submitBtn.onclick = checkAnswer;
    }

    const nextBtn = document.getElementById("nextBtn");
    if (nextBtn) {
        nextBtn.onclick = nextQuestion;
    }

    startQuiz();
};

function startQuiz() {
    clearInterval(timerInterval);
    const select = document.getElementById("quizTopicSelect");
    if (select) currentCategory = select.value;

    questions = (typeof quizData !== "undefined" && quizData[currentCategory]) ? quizData[currentCategory] : [];

    if (questions.length === 0) {
        // Fallback to first available category
        const firstKey = Object.keys(quizData)[0];
        currentCategory = firstKey;
        questions = quizData[firstKey] || [];
    }

    currentQuestionIndex = 0;
    score = 0;
    selectedOption = "";
    answered = false;

    const quizCard = document.getElementById("quizCard");
    if (quizCard) {
        quizCard.innerHTML = `
            <div class="quiz-card-header">
                <h3 id="quizTitle">${currentCategory} Quiz</h3>
                <div class="quiz-badge-row">
                    <span class="timer-badge" id="timerBadge"><i class="fa-regular fa-clock"></i> <span id="timeRemaining">00:45</span></span>
                    <span class="progress-badge">Question <span id="currentQuestion">1</span> / <span id="totalQuestions">${questions.length}</span></span>
                </div>
            </div>

            <div class="quiz-progress-bar-bg">
                <div id="quizProgressBar" class="quiz-progress-bar-fill"></div>
            </div>

            <div class="question-container">
                <h2 id="question"></h2>
                <div id="options" class="options-grid"></div>
            </div>

            <div id="explanationBox" class="explanation-box" style="display: none;">
                <h4><i class="fa-solid fa-circle-info"></i> Explanation</h4>
                <p id="explanationText"></p>
            </div>

            <div class="quiz-card-footer">
                <button id="submitAnswerBtn" class="quiz-btn submit-btn"><i class="fa-solid fa-check"></i> Check Answer</button>
                <button id="nextBtn" class="quiz-btn next-btn" style="display: none;">Next Question <i class="fa-solid fa-arrow-right"></i></button>
            </div>
        `;

        document.getElementById("submitAnswerBtn").onclick = checkAnswer;
        document.getElementById("nextBtn").onclick = nextQuestion;
    }

    loadQuestion();
}

function loadQuestion() {
    answered = false;
    selectedOption = "";

    const q = questions[currentQuestionIndex];
    if (!q) {
        showResult();
        return;
    }

    document.getElementById("currentQuestion").textContent = currentQuestionIndex + 1;
    document.getElementById("totalQuestions").textContent = questions.length;
    document.getElementById("question").textContent = q.question;

    const percent = Math.round(((currentQuestionIndex) / questions.length) * 100);
    const bar = document.getElementById("quizProgressBar");
    if (bar) bar.style.width = `${percent}%`;

    const optionsContainer = document.getElementById("options");
    optionsContainer.innerHTML = "";

    q.options.forEach((opt, idx) => {
        const div = document.createElement("div");
        div.className = "option-card";
        div.innerHTML = `
            <span class="option-label">${String.fromCharCode(65 + idx)}</span>
            <span class="option-text">${opt}</span>
        `;

        div.onclick = function () {
            if (answered) return;
            document.querySelectorAll(".option-card").forEach((o) => o.classList.remove("selected"));
            div.classList.add("selected");
            selectedOption = opt;
        };

        optionsContainer.appendChild(div);
    });

    const expBox = document.getElementById("explanationBox");
    if (expBox) expBox.style.display = "none";

    const submitBtn = document.getElementById("submitAnswerBtn");
    const nextBtn = document.getElementById("nextBtn");
    if (submitBtn) submitBtn.style.display = "inline-flex";
    if (nextBtn) nextBtn.style.display = "none";

    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 45;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (!answered) {
                checkAnswer(true);
            }
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timeEl = document.getElementById("timeRemaining");
    if (timeEl) {
        const secs = timeLeft < 10 ? `0${timeLeft}` : `${timeLeft}`;
        timeEl.textContent = `00:${secs}`;
        const badge = document.getElementById("timerBadge");
        if (badge) {
            if (timeLeft <= 10) {
                badge.style.background = "#fee2e2";
                badge.style.color = "#b91c1c";
            } else {
                badge.style.background = "#eff6ff";
                badge.style.color = "#1e40af";
            }
        }
    }
}

function checkAnswer(isTimeout = false) {
    if (!isTimeout && selectedOption === "") {
        alert("Please choose an answer before checking!");
        return;
    }

    clearInterval(timerInterval);
    answered = true;

    const q = questions[currentQuestionIndex];
    const isCorrect = selectedOption === q.answer;

    if (isCorrect) {
        score++;
    }

    document.querySelectorAll(".option-card").forEach((card) => {
        const text = card.querySelector(".option-text").textContent.trim();
        if (text === q.answer) {
            card.classList.add("correct");
        } else if (text === selectedOption && !isCorrect) {
            card.classList.add("incorrect");
        }
    });

    const expBox = document.getElementById("explanationBox");
    const expText = document.getElementById("explanationText");
    if (expBox && expText) {
        expText.innerHTML = (q.explanation || "Correct answer: " + q.answer) + (isTimeout ? "<br><strong>Time Expired!</strong>" : "");
        expBox.style.display = "block";
    }

    const submitBtn = document.getElementById("submitAnswerBtn");
    const nextBtn = document.getElementById("nextBtn");
    if (submitBtn) submitBtn.style.display = "none";
    if (nextBtn) {
        nextBtn.style.display = "inline-flex";
        if (currentQuestionIndex === questions.length - 1) {
            nextBtn.innerHTML = `Finish Quiz <i class="fa-solid fa-flag-checkered"></i>`;
        }
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

async function showResult() {
    clearInterval(timerInterval);
    const percentage = Math.round((score / questions.length) * 100);

    // Save quiz result to Firestore
    if (currentUid) {
        await saveQuizResult(currentUid, {
            topic: currentCategory,
            score: score,
            totalQuestions: questions.length,
            percentage: percentage,
            date: new Date().toLocaleDateString("en-IN")
        });
    }

    const quizCard = document.getElementById("quizCard");
    let resultEmoji = "🎉";
    let message = "Excellent work! You are well-prepared for this topic.";
    if (percentage < 50) {
        resultEmoji = "💡";
        message = "Keep practicing! Review the notes and try again to improve your score.";
    } else if (percentage < 80) {
        resultEmoji = "👍";
        message = "Good effort! A little more revision will make you placement-ready.";
    }

    quizCard.innerHTML = `
        <div class="result-view">
            <div class="result-icon">${resultEmoji}</div>
            <h1>Quiz Completed!</h1>
            <p class="result-topic">${currentCategory}</p>

            <div class="result-score-box">
                <span class="score-number">${score} / ${questions.length}</span>
                <span class="score-percent">${percentage}% Score</span>
            </div>

            <p class="result-message">${message}</p>

            <div class="result-actions">
                <button class="btn btn-retry" onclick="location.reload()">
                    <i class="fa-solid fa-rotate-right"></i> Retry Quiz
                </button>
                <button class="btn btn-home" onclick="window.location.href='home.html'">
                    <i class="fa-solid fa-house"></i> Home Dashboard
                </button>
                <button class="btn btn-profile" onclick="window.location.href='profile.html'">
                    <i class="fa-solid fa-user"></i> View Profile Analytics
                </button>
            </div>
        </div>
    `;

    showToast("Quiz result saved to profile!", "success");
}