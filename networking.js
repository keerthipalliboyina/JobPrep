// =====================================
// Current Topic
// =====================================

let currentTopic = "Introduction to Computer Networks";

// =====================================
// Load Default Topic
// =====================================

window.onload = function () {

    loadTopic();

};

// =====================================
// Load Topic
// =====================================

function loadTopic() {

    currentTopic =
        document.getElementById("topicSelect").value;

    const topics = networkingData[currentTopic];

    const container =
        document.getElementById("topicContainer");

    container.innerHTML = "";

    if (!topics || topics.length === 0) {

        container.innerHTML =
            "<h2>No Data Available</h2>";

        updateProgress();

        return;

    }

    const completed =
        JSON.parse(localStorage.getItem("networkingCompleted"))
        || [];

    topics.forEach((topic) => {

        const isCompleted =
            completed.includes(topic.title);

        container.innerHTML += `

        <div class="topic-card">

            <h2>${topic.title}</h2>

            <div class="note-box">

                <h3>📖 Important Notes</h3>

                <ul>

                    ${topic.notes.map(note =>
                        `<li>${note}</li>`).join("")}

                </ul>

            </div>

            <div class="interview-box">

                <h3>❓ Interview Questions</h3>

                <ul>

                    ${topic.interview.map(question =>
                        `<li>${question}</li>`).join("")}

                </ul>

            </div>

            <div class="button-group">

                <button
                    class="youtube"
                    onclick="watchVideo('${topic.youtube}')">

                    🎥 Watch Tutorial

                </button>

                <button
                    class="notes"
                    onclick="downloadNotes('${topic.title}')">

                    📄 Notes

                </button>

                <button
                    class="mcq"
                    onclick="startQuiz('${topic.title}')">

                    📝 MCQs

                </button>

            </div>

        </div>

        `;

    });

    updateProgress();

}

// =====================================
// Search
// =====================================

function searchTopic() {

    const keyword =
        document.getElementById("searchTopic")
        .value
        .toLowerCase();

    document
        .querySelectorAll(".topic-card")
        .forEach(card => {

            const title =
                card.querySelector("h2")
                .innerText
                .toLowerCase();

            card.style.display =
                title.includes(keyword)
                    ? "block"
                    : "none";

        });

}

// =====================================
// Watch Tutorial
// =====================================

function watchVideo(video) {

    const query =
        encodeURIComponent(video);

    window.open(

        "https://www.youtube.com/results?search_query=" + query,

        "_blank"

    );

}

// =====================================
// Download Notes
// =====================================

function downloadNotes(topic) {

    alert(topic + " Notes Coming Soon!");

}

// =====================================
// MCQ
// =====================================

function startQuiz(topic) {

    localStorage.setItem(
        "networkTopic",
        topic
    );

    alert("Networking Quiz Coming Soon!");

}

// =====================================
// Interview
// =====================================

function showInterview(topic) {

    alert(
        "Interview Questions are already shown above."
    );

}

// =====================================
// Mark Complete
// =====================================

function markCompleted(topic) {

    let completed =
        JSON.parse(localStorage.getItem("networkingCompleted"))
        || [];

    if (!completed.includes(topic)) {

        completed.push(topic);

        localStorage.setItem(

            "networkingCompleted",

            JSON.stringify(completed)

        );

    }

    loadTopic();

}

// =====================================
// Progress
// =====================================

function updateProgress() {

    const total =
        Object.keys(networkingData).length;

    

    const percent =
        (completed.length / total) * 100;

    document.getElementById("progressBar")
        .style.width =
        percent + "%";

    document.getElementById("progressText")
        .innerText =
        completed.length +
        " / " +
        total +
        " Completed";

}