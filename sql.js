// =====================================
// Default Topic
// =====================================

window.onload = function () {

    loadTopic();

};

// =====================================
// Load Topic
// =====================================

function loadTopic() {

    const topic =
        document.getElementById("topicSelect").value;

    const data =
        sqlData[topic];

    const container =
        document.getElementById("topicContainer");

    container.innerHTML = "";

    if (!data) {

        container.innerHTML =
        "<h2>No Data Available</h2>";

        return;

    }

    data.forEach(item => {

        const practiceButtons =
            item.practice.map(link =>

            `<li>${link}</li>`

            ).join("");

        const interviewQuestions =
            item.interview.map(question =>

            `<li>${question}</li>`

            ).join("");

        container.innerHTML += `

        <div class="topic-card">

            <h2>📘 ${item.title}</h2>

            <div class="note-box">

                <h3>📖 Notes</h3>

                <ul>

                    ${item.notes.map(note =>

                        `<li>${note}</li>`

                    ).join("")}

                </ul>

            </div>

            <div class="syntax-box">

                <h3>💻 Syntax</h3>

                <pre>${item.syntax}</pre>

            </div>

            <div class="example-box">

                <h3>📝 Example</h3>

                <pre>${item.example}</pre>

            </div>

            <div class="interview-box">

                <h3>❓ Interview Questions</h3>

                <ul>

                    ${interviewQuestions}

                </ul>

            </div>

            <div class="practice-box">

                <h3>🧪 Practice Resources</h3>

                <ul>

                    ${practiceButtons}

                </ul>

            </div>

            <div class="button-group">

                <button
                class="youtube"

                onclick="watchVideo('${item.youtube}')">

                🎥 Tutorial

                </button>

                <button
                class="practice"

                onclick="practiceSQL()">

                💻 Practice

                </button>

                <button
                class="cheatsheet"

                onclick="downloadNotes('${item.title}')">

                📄 Notes

                </button>

                <button
                class="quiz"

                onclick="quiz('${item.title}')">

                🧪 Quiz

                </button>

            </div>

        </div>

        `;

    });

}

// =====================================
// Search
// =====================================

function searchTopic() {

    const keyword =
    document
    .getElementById("searchTopic")
    .value
    .toLowerCase();

    document
    .querySelectorAll(".topic-card")
    .forEach(card=>{

        const title =
        card
        .querySelector("h2")
        .innerText
        .toLowerCase();

        card.style.display =
        title.includes(keyword)
        ? "block"
        : "none";

    });

}

// =====================================
// YouTube
// =====================================

function watchVideo(video){

    window.open(

    "https://www.youtube.com/results?search_query="

    + encodeURIComponent(video),

    "_blank"

    );

}

// =====================================
// Practice
// =====================================

function practiceSQL(){

    window.open(

    "https://www.hackerrank.com/domains/sql",

    "_blank"

    );

}

// =====================================
// Notes
// =====================================

function downloadNotes(topic){

    alert(topic + " Notes Coming Soon!");

}

// =====================================
// Quiz
// =====================================

function quiz(topic){

    alert(topic + " Quiz Coming Soon!");

}